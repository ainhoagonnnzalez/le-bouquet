import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import './Navbar.css'

const ENLACES = [
  { ruta: '/ocasiones', texto: 'Ocasiones' },
  { ruta: '/disena', texto: 'Diseña tu ramo' },
  { ruta: '/nosotras', texto: 'Nosotras' },
  { ruta: '/contacto', texto: 'Contacto' },
]

function Navbar() {
  const [conFondo, setConFondo] = useState(false)
  const [abierto, setAbierto] = useState(false) // menú en móvil
  // En la portada el menú es transparente sobre la foto; en el resto, siempre con fondo
  const enPortada = useLocation().pathname === '/'

  useEffect(() => {
    function alHacerScroll() {
      setConFondo(window.scrollY > 50)
    }
    window.addEventListener('scroll', alHacerScroll)
    return () => window.removeEventListener('scroll', alHacerScroll)
  }, [])

  return (
    <header className={`navbar ${conFondo || !enPortada ? 'navbar--fondo' : ''}`}>
      <Link to="/" className="navbar__logo" onClick={() => setAbierto(false)}>
        <em>Le</em> Bouquet
      </Link>

      <button
        className="navbar__hamburguesa"
        onClick={() => setAbierto(!abierto)}
        aria-label="Abrir menú"
      >
        {abierto ? 'Cerrar' : 'Menú'}
      </button>

      <nav className={`navbar__enlaces ${abierto ? 'navbar__enlaces--abierto' : ''}`}>
        {ENLACES.map((enlace, i) => (
          // NavLink añade la clase "active" al enlace de la página en la que estás
          <NavLink key={enlace.ruta} to={enlace.ruta} onClick={() => setAbierto(false)}>
            <span className="navbar__numero">0{i + 1}</span>
            {enlace.texto}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
