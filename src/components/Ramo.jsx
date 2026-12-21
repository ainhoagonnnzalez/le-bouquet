import flores from '../data/flores'
import './Ramo.css'

// Número "aleatorio" pero siempre igual para la misma posición,
// así el ramo no cambia cada vez que React vuelve a pintar.
function azar(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x) // entre 0 y 1
}

// colorLazo: si no se pasa, burdeos (Ocasiones). Si es null, el ramo va sin lazo.
function Ramo({ listaFlores, colorLazo = 'var(--burdeos)' }) {
  const total = listaFlores.length
  // Cuantas más flores, más se abre el abanico (con un máximo)
  const apertura = Math.min(14 + total * 7, 70)

  const piezas = []

  // Flores repartidas en abanico. Las del centro más altas y rectas.
  listaFlores.forEach((id, i) => {
    const t = total > 1 ? i / (total - 1) - 0.5 : 0 // de -0.5 a 0.5
    const giro = t * apertura + (azar(i) - 0.5) * 6
    const lejania = Math.abs(t) * 2 // 0 en el centro, 1 en los bordes
    const alto = flores[id].alto * (1 - lejania * 0.12) * (0.96 + azar(i + 7) * 0.08)
    piezas.push({ id, giro, alto, capa: 100 - Math.round(lejania * 10) })
  })

  return (
    <div className="ramo">
      {piezas.map((pieza, i) => {
        const flor = flores[pieza.id]
        return (
          <img
            key={`${pieza.id}-${i}`}
            className="ramo__flor"
            src={flor.imagen}
            alt={flor.nombre}
            draggable="false"
            style={{
              '--giro': `${pieza.giro}deg`,
              '--alto': pieza.alto,
              zIndex: pieza.capa,
              animationDelay: `${i * 0.08}s`,
            }}
          />
        )
      })}

      {/* Lazo: una cinta que abraza los tallos, con dos puntas que caen */}
      {piezas.length > 0 && colorLazo && (
        <svg className="ramo__lazo" viewBox="0 0 100 70" style={{ color: colorLazo }}>
          <path d="M45 14 L30 66 L38 60 L42 68 L50 16 Z" fill="currentColor" opacity="0.85" />
          <path d="M55 14 L70 64 L62 58 L59 67 L50 16 Z" fill="currentColor" />
          <path d="M37 4 Q50 9 63 4 L63 18 Q50 23 37 18 Z" fill="currentColor" />
          <path d="M37 4 Q50 9 63 4" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" fill="none" />
        </svg>
      )}
    </div>
  )
}

export default Ramo
