# Pepetornillos — Tienda en línea

Sitio completo: catálogo, carrito, pagos (Nequi/PSE/Efecty/Tarjeta vía Wompi), rastreo de
envíos, notificaciones por correo, y panel de administración.

Sigue esta guía **en orden**. Todo es gratis y sin tarjeta de crédito, excepto el dominio
propio (opcional, lo dejamos para el final).

---

## 1. Crear la base de datos (MongoDB Atlas — gratis para siempre)

1. Entra a https://www.mongodb.com/cloud/atlas/register y crea una cuenta gratis.
2. Crea un proyecto y luego un clúster **M0 (Free)**.
3. En "Database Access" crea un usuario y contraseña (guárdalos).
4. En "Network Access" agrega `0.0.0.0/0` (permitir acceso desde cualquier IP) — es lo que
   permite que Vercel se conecte.
5. Click en "Connect" → "Drivers" → copia el connection string, se ve así:
   `mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/pepetornillos?retryWrites=true&w=majority`
   Reemplaza `<password>` por la contraseña real y agrega `/pepetornillos` antes del `?`
   como nombre de la base de datos. Guarda esta URL, es tu `MONGODB_URI`.

## 2. Subir el código a GitHub

1. Crea una cuenta gratis en https://github.com si no tienes.
2. Crea un repositorio nuevo (puede ser privado), por ejemplo `pepetornillos-web`.
3. Descomprime este proyecto y sube el contenido:
   ```bash
   cd pepetornillos
   git init
   git add .
   git commit -m "Sitio Pepetornillos"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/pepetornillos-web.git
   git push -u origin main
   ```

## 3. Correo transaccional (Resend — gratis, 100 correos/día)

1. Crea cuenta en https://resend.com (gratis, sin tarjeta).
2. En "API Keys" crea una llave y guárdala como `RESEND_API_KEY`.
3. Por ahora puedes usar el remitente de pruebas `onboarding@resend.dev` (ya viene
   configurado). Cuando tengan dominio propio, se puede verificar para enviar desde
   `pedidos@pepetornillos.com`.

## 4. Desplegar en Vercel (gratis, subdominio incluido)

1. Entra a https://vercel.com y crea cuenta con tu GitHub.
2. Click "Add New Project" → selecciona el repositorio `pepetornillos-web`.
3. En "Environment Variables" agrega estas (una por una):

   | Variable | Valor |
   |---|---|
   | `MONGODB_URI` | la URL que copiaste en el paso 1 |
   | `NEXTAUTH_SECRET` | genera una en https://generate-secret.vercel.app/32 |
   | `ADMIN_USERNAME` | `admin` (o el que prefieras) |
   | `ADMIN_PASSWORD_HASH` | ver abajo ⬇️ |
   | `RESEND_API_KEY` | la llave del paso 3 |
   | `MAIL_FROM` | `Pepetornillos <onboarding@resend.dev>` |
   | `WOMPI_PUBLIC_KEY` | la dejas vacía por ahora, la agregamos en el paso 5 |
   | `WOMPI_INTEGRITY_SECRET` | vacía por ahora |
   | `WOMPI_EVENTS_SECRET` | vacía por ahora |

   **Contraseña inicial del panel admin ya generada para ti:**
   - Usuario: `admin`
   - Contraseña: `Pepetornillos2026*`
   - Hash (pega esto en `ADMIN_PASSWORD_HASH`):
     ```
     $2a$10$FdL89TDQIVXF20ERh1sseOyvRJ8.GORUwG/3OYcoEJAoPtiFotwcW
     ```
   - **Cámbiala apenas puedas entrar**: corre `node scripts/hash-password.js "TuNuevaClave"`
     en tu computador (con Node.js instalado) y reemplaza el valor en Vercel → Settings →
     Environment Variables.

4. Click "Deploy". En 2-3 minutos tendrás tu sitio en
   `https://pepetornillos-web.vercel.app` (o el nombre que Vercel le asigne).

## 5. Activar pagos reales con Wompi (Nequi, PSE, Efecty, Tarjeta)

1. Tu papá crea la cuenta comercial en https://comercios.wompi.co/registro con su
   cédula/NIT y una cuenta bancaria a su nombre (para que le lleguen los pagos).
2. Una vez aprobada, en el panel de Wompi ve a "Desarrolladores" → copia:
   - **Llave pública** → variable `WOMPI_PUBLIC_KEY`
   - **Secreto de integridad** → variable `WOMPI_INTEGRITY_SECRET`
   - **Secreto de eventos** → variable `WOMPI_EVENTS_SECRET`
3. En Vercel → Settings → Environment Variables, pega esos 3 valores y vuelve a
   desplegar (Deployments → botón "Redeploy").
4. En el panel de Wompi, en "Webhooks" o "Eventos", agrega esta URL:
   `https://tu-dominio.vercel.app/api/wompi/webhook`
   (esto es lo que confirma automáticamente cuando un cliente paga).
5. Wompi arranca en modo **sandbox** (pruebas). Cuando confirmen que todo funciona,
   activan el modo producción desde su panel para recibir pagos reales.

## 6. Cargar productos

Entra a `https://tu-dominio.vercel.app/admin/login`, inicia sesión, y usa
"+ Nuevo producto" para cargar el catálogo (nombre, SKU, precio, stock, fotos por URL,
categoría). No necesitas tocar código nunca más para esto.

> **Fotos de productos:** por ahora se agregan pegando una URL de imagen (puedes subir
> las fotos a https://imgur.com gratis y copiar el link). Si más adelante quieren subir
> fotos directo desde el panel, se puede agregar con otro servicio gratuito (Cloudinary).

## 7. (Opcional) Dominio propio

Ahora mismo el sitio vive en un subdominio gratuito `.vercel.app`, que es 100% funcional
y no cuesta nada. Si en el futuro quieren algo como `pepetornillos.com` (~$12 USD/año en
Namecheap o similar), en Vercel → Settings → Domains simplemente lo agregan y siguen las
instrucciones — toma 5 minutos.

---

## ¿Qué hace cada método de pago?

- **PSE**: débito directo desde cualquier banco colombiano.
- **Nequi**: pago con notificación push al celular del cliente.
- **Efecty**: Wompi genera un código de pago en efectivo, válido en puntos Efecty.
- **Tarjeta**: crédito/débito Visa/Mastercard.

Todos pasan por la pasarela segura de Wompi — el sitio nunca almacena datos de tarjetas.

## Estructura del proyecto

```
app/                 páginas y rutas de API (Next.js App Router)
components/           componentes de interfaz
context/CartContext.js  carrito de compras (persistido en el navegador)
lib/                  conexión a base de datos y envío de correos
models/               esquemas de MongoDB (Product, Order)
scripts/hash-password.js  genera contraseñas para el panel admin
```

## Soporte

Si algo no funciona en el despliegue, revisa primero "Deployments" → el build fallido
en Vercel, ahí se ve el error exacto. Los errores más comunes son variables de entorno
mal copiadas o faltantes.
