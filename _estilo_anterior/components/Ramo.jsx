import flores from '../data/flores'
import './Ramo.css'

function Ramo({ listaFlores, colorLazo = 'var(--burdeos)' }) {
  const total = listaFlores.length
  const apertura = 50

  return (
    <div className="ramo">
      {listaFlores.map((id, i) => {
        const flor = flores[id]
        const giro = total > 1 ? -apertura / 2 + (apertura / (total - 1)) * i : 0
        const distanciaAlCentro = Math.abs(giro) / (apertura / 2)
        const escala = 1 - distanciaAlCentro * 0.2

        return (
          <div
            key={`${id}-${i}`}
            className="ramo__flor"
            title={flor.nombre}
            style={{
              backgroundImage: `url(${flor.imagen})`,
              '--giro': `${giro}deg`,
              '--escala': escala,
              zIndex: 100 - Math.round(distanciaAlCentro * 10),
              animationDelay: `${i * 0.12}s`,
            }}
          />
        )
      })}
      {total > 0 && <div className="ramo__lazo" style={{ backgroundColor: colorLazo }} />}
    </div>
  )
}

export default Ramo