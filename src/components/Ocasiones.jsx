import ocasiones from '../data/ocasiones'
import Ramo from './Ramo'
import './Ocasiones.css'

function Ocasiones() {
  return (
    <section className="ocasiones" id="ocasiones">
      <header className="cabecera">
        <span className="cabecera__numero">(01)</span>
        <h2>Ramos según la ocasión</h2>
      </header>

      <div className="ocasiones__rejilla">
        {ocasiones.map((ocasion, i) => (
          <article key={ocasion.id} className="tarjeta">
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
          </article>
        ))}
      </div>
    </section>
  )
}

export default Ocasiones
