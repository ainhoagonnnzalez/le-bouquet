import { useEffect, useState } from 'react'
import './Navbar.css'

const ENLACES = [
  { id: 'ocasiones', texto: 'Ocasiones' },
  { id: 'disena', texto: 'Diseña tu ramo' },
  { id: 'nosotras', texto: 'Nosotras' },
  { id: 'contacto', texto: 'Contacto' },
]

function Navbar() {
  const [conFondo, setConFondo] = useState(false)
  const [abierto, setAbierto] = useState(false) // menú en móvil

  useEffect(() => {
    function alHacerScroll() {
      setConFondo(window.scrollY > 50)
    }
    window.addEventListener('scroll', alHacerScroll)
    return () => window.removeEventListener('scroll', alHacerScroll)
  }, [])

  return (
    <header className={`navbar ${conFondo ? 'navbar--fondo' : ''}`}>
      <a href="#inicio" className="navbar__logo">
        <em>Le</em> Bouquet
      </a>

      <button
        className="navbar__hamburguesa"
        onClick={() => setAbierto(!abierto)}
        aria-label="Abrir menú"
      >
        {abierto ? 'Cerrar' : 'Menú'}
      </button>

      <nav className={`navbar__enlaces ${abierto ? 'navbar__enlaces--abierto' : ''}`}>
        {ENLACES.map((enlace, i) => (
          <a key={enlace.id} href={`#${enlace.id}`} onClick={() => setAbierto(false)}>
            <span className="navbar__numero">0{i + 1}</span>
            {enlace.texto}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
