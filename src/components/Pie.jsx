import { Link } from 'react-router'
import './Pie.css'

function Pie() {
  return (
    <footer className="pie">
      <p className="pie__marca">
        <em>Le</em> Bouquet
      </p>

      <div className="pie__columnas">
        <nav>
          <Link to="/ocasiones">Ocasiones</Link>
          <Link to="/disena">Diseña tu ramo</Link>
          <Link to="/nosotras">Nosotras</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
        <p>
          Calle de las Camelias, 12 · Madrid
          <br />
          Martes a sábado, 10:00 – 19:00
        </p>
        <p>
          <a href="mailto:hola@lebouquet.es">hola@lebouquet.es</a>
        </p>
      </div>

      <div className="pie__legal">
        <p>© {new Date().getFullYear()} Le Bouquet. Floristería ficticia, proyecto de portfolio.</p>
        {/* Añade aquí la fuente de las fotos de flores y de la portada si te la piden */}
        <p>Lazo: Freepik</p>
      </div>
    </footer>
  )
}

export default Pie
