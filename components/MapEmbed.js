export default function MapEmbed({ address = 'Kr 24 #4-26, Bogotá, Colombia', height = 320 }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`
  return (
    <div className="w-full overflow-hidden rounded-lg border border-steel-200" style={{ height }}>
      <iframe
        title="Ubicación de Pepetornillos"
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
