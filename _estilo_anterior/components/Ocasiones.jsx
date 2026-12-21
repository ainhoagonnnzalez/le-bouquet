import ocasiones from '../data/ocasiones'
import Ramo from './Ramo'
import './Ocasiones.css'

function Ocasiones() {
  return (
    <section className="ocasiones" id="ocasiones">
      <p className="seccion__antetitulo">Para cada momento</p>
      <h2 className="seccion__titulo">Ramos según la ocasión</h2>

      <div className="ocasiones__rejilla">
        {ocasiones.map((ocasion) => (
          <article key={ocasion.id} className="tarjeta">
            <div className="tarjeta__ramo">
              <Ramo listaFlores={ocasion.flores} />
            </div>

            <div className="tarjeta__contenido">
              <p className="tarjeta__ocasion">{ocasion.nombre}</p>
              <h3>{ocasion.ramo}</h3>
              <p className="tarjeta__descripcion">{ocasion.descripcion}</p>
              <p className="tarjeta__precio">desde {ocasion.precio} €</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Ocasiones