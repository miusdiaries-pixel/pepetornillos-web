# Pepe Autornillos — Galería de repuestos

Sitio de galería fotográfica: cada foto que suben desde el panel de administración
(directo desde el celular, sin URLs) aparece en la página pública, y al hacer clic
redirige automáticamente a WhatsApp con un mensaje pidiendo cotización.

No tiene carrito, precios, ni pasarela de pagos — el objetivo es que todo el contacto
pase por WhatsApp.

---

## Ya tienes listo (de la configuración anterior)

- MongoDB Atlas
- Repositorio de GitHub (privado)
- Cuenta de Vercel conectada

Ya **no necesitas** Resend ni Wompi — este sitio no envía correos ni cobra pagos.
Lo único nuevo que falta configurar es **Cloudinary**, para que las fotos se puedan
subir directo desde el celular sin necesidad de URLs externas.

## 1. Cloudinary (subida de fotos — gratis, sin tarjeta)

1. Entra a https://cloudinary.com/users/register/free y crea una cuenta gratis.
2. En el Dashboard verás tu **"Cloud name"** (nombre de la nube) arriba — cópialo,
   es tu `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`.
3. Ve a **Settings** (icono de engranaje) -> pestaña **"Upload"** -> sección
   **"Upload presets"** -> **"Add upload preset"**.
4. Configura:
   - **Signing Mode**: cambialo a **"Unsigned"** (muy importante, asi el celular
     puede subir la foto directo sin pasar por un servidor con contrasena).
   - Dale un nombre simple, ej. `pepe_autornillos`.
   - Guarda ("Save").
5. Ese nombre que le pusiste al preset es tu `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`.

Con el plan gratis tienen 25 GB de almacenamiento y 25 GB de trafico al mes — de sobra
para cientos de fotos de productos.

## 2. Actualizar las variables de entorno en Vercel

Ve a tu proyecto en Vercel -> **Settings -> Environment Variables** y:

- **Elimina** (si las tenias) las de Wompi y Resend — ya no se usan.
- **Agrega** estas dos nuevas:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | el cloud name del paso 1 |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | el nombre del preset del paso 1 |

- Deja las que ya tenias: `MONGODB_URI`, `NEXTAUTH_SECRET`, `ADMIN_USERNAME`,
  `ADMIN_PASSWORD_HASH`.

Despues de guardar las variables, ve a **Deployments** -> los tres puntos del ultimo
deploy -> **"Redeploy"**, para que las tome en cuenta.

## 3. Subir el codigo actualizado

Desde tu carpeta del proyecto en VS Code (reemplaza el contenido con este ZIP nuevo):

```bash
git add .
git commit -m "Rediseno: galeria de fotos con contacto por WhatsApp"
git push
```

Vercel vuelve a desplegar automaticamente en 2-3 minutos.

## 4. Cambiar el nombre del proyecto y el subdominio a "Autornillos"

1. En Vercel, entra a tu proyecto -> **Settings -> General**.
2. En **"Project Name"**, cambialo a algo como `autornillos` o `pepe-autornillos`.
3. Baja hasta **Domains** -> el subdominio `.vercel.app` cambia automaticamente al
   nuevo nombre del proyecto (ej. `pepe-autornillos.vercel.app`). Si quieres elegir
   el nombre exacto del subdominio, hay un boton para editarlo ahi mismo — recuerda
   que debe estar disponible (no lo puede estar usando otra persona).
4. Si mas adelante quieren un dominio propio como `pepeautornillos.com`, se agrega
   en esa misma seccion "Domains" (paso opcional, tiene un costo anual de dominio).

## 5. Cargar fotos desde el celular

1. Entra a `tu-dominio.vercel.app/admin/login` (usuario y contrasena que ya tienes).
2. **"+ Subir foto"**.
3. Toca el recuadro de "Tomar foto o elegir de la galeria" — en el celular esto abre
   directamente la camara o el album de fotos, sin pedir ninguna URL.
4. Escribe el nombre (ej. "Correa de distribucion Chevrolet Spark") y la categoria
   (ej. "Correas") — la descripcion es opcional.
5. Guarda. La foto aparece de inmediato en la galeria publica, y al tocarla cualquier
   visitante es enviado a WhatsApp con un mensaje ya armado preguntando por ese producto.

## 6. Foto y nombre en la seccion "Nosotros"

En el panel admin -> **"Configuracion"** -> sube la foto de Luis y confirma el nombre
que se muestra en la pagina de inicio, en el bloque de presentacion.

---

## Que hace cada parte del sitio

- **Inicio**: mosaico con las fotos mas recientes, categorias generales (Frenos,
  Correas, Motor, etc.), vista previa de la galeria, presentacion de Luis Varon,
  ubicacion con mapa, y un banner final con boton de WhatsApp.
- **Galeria** (`/galeria`): todas las fotos publicadas, con filtro por categoria.
- **Panel admin** (`/admin`): subir/editar/eliminar fotos, marcar cuales se destacan
  en el inicio, y cambiar la foto/nombre de la seccion "Nosotros".

## Estructura del proyecto

```
app/                  paginas y rutas de API (Next.js App Router)
components/           componentes de interfaz (Header, GalleryCard, AboutBlock...)
components/admin/     formulario de fotos y subida de imagenes (Cloudinary)
lib/                  conexion a base de datos y autenticacion
models/               esquemas de MongoDB (Product, Settings)
scripts/hash-password.js  genera contrasenas para el panel admin
```
