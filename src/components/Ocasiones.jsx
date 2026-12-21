import { useNavigate } from 'react-router'
import ocasiones from '../data/ocasiones'
import Ramo from './Ramo'
import './Ocasiones.css'

function Ocasiones() {
  const navigate = useNavigate()

  // Al pulsar una tarjeta, vamos a "Diseña tu ramo" llevando sus flores
  function elegir(ocasion) {
    navigate('/disena', { state: { flores: ocasion.flores } })
  }

  return (
    <section className="ocasiones" id="ocasiones">
      <header className="cabecera">
        <span className="cabecera__numero">(01)</span>
        <h2>Ramos según la ocasión</h2>
      </header>

      <div className="ocasiones__rejilla">
        {ocasiones.map((ocasion, i) => (
          <article
            key={ocasion.id}
            className="tarjeta"
            onClick={() => elegir(ocasion)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && elegir(ocasion)}
          >
            <div className="tarjeta__imagen">
              <div className="tarjeta__ramo">
                <Ramo listaFlores={ocasion.flores} />
              </div>
            </div>

            <div className="tarjeta__pie">
              <p className="tarjeta__ocasion">
                <span>{String(i + 1).padStart(2, '0')}</span>
                {ocasion.nombre}
              </p>
              <p>desde {ocasion.precio} €</p>
            </div>

            <h3>{ocasion.ramo}</h3>
            <p className="tarjeta__descripcion">{ocasion.descripcion}</p>
            <span className="tarjeta__enlace">Personalizar este ramo</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Ocasiones
