import { Link } from 'react-router'
import './Indice.css'

// Índice de la portada, como el sumario de una revista
const PAGINAS = [
  { ruta: '/ocasiones', titulo: 'Ramos según la ocasión', texto: 'Cumpleaños, bodas, aniversarios… o porque sí.' },
  { ruta: '/disena', titulo: 'Diseña tu ramo', texto: 'Elige flor a flor, el lazo y míralo crecer.' },
  { ruta: '/nosotras', titulo: 'Nosotras', texto: 'Un pequeño taller de flores de temporada.' },
  { ruta: '/contacto', titulo: 'Contacto', texto: 'Cuéntanos para quién es y para cuándo.' },
]

function Indice() {
  return (
    <section className="indice">
      <p className="indice__titulo">En esta casa</p>
      <ol>
        {PAGINAS.map((pagina, i) => (
          <li key={pagina.ruta}>
            <Link to={pagina.ruta} className="indice__enlace">
              <span className="indice__numero">0{i + 1}</span>
              <span className="indice__nombre">{pagina.titulo}</span>
              <span className="indice__texto">{pagina.texto}</span>
              <span className="indice__flecha" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Indice
