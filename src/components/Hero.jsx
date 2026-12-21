import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import './Hero.css'

function Hero() {
  // Posición del ratón: -1 a 1 en cada eje
  const [raton, setRaton] = useState({ x: 0, y: 0 })

  useEffect(() => {
    function alMover(e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setRaton({ x, y })
    }
    window.addEventListener('mousemove', alMover)
    return () => window.removeEventListener('mousemove', alMover)
  }, [])

  // La foto se desplaza al contrario que el ratón (efecto parallax)
  const movimiento = {
    transform: `scale(1.1) translate(${-raton.x * 15}px, ${-raton.y * 15}px)`,
  }

  return (
    <section className="hero" id="inicio">
      <div className="hero__fondo" style={movimiento}></div>
      <div className="hero__capa"></div>

      <div className="hero__texto">
        <h1>
          <em>Le</em> Bouquet
        </h1>

        <div className="hero__pie">
          <p className="hero__lema">Flores de temporada que hablan por ti.</p>
          <Link to="/disena" className="boton boton--claro">
            Diseña tu ramo
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
