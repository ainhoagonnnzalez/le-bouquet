import flores from '../data/flores'
import Lazo from './Lazo'
import './Ramo.css'

// Número "aleatorio" pero siempre igual para la misma posición,
// así el ramo no cambia cada vez que React vuelve a pintar.
function azar(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453
  return x - Math.floor(x) // entre 0 y 1
}

// lazo: imagen del lazo. Si no se pasa, burdeos (Ocasiones). Si es null, el ramo va sin lazo.
function Ramo({ listaFlores, lazo = '/lazos/lazo-burdeos.webp' }) {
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

      {/* Lazo: solo si hay flores y un color elegido */}
      {piezas.length > 0 && lazo && (
        <Lazo imagen={lazo} />
      )}
    </div>
  )
}

export default Ramo
