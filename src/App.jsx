import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Video from './components/Video'
import Indice from './components/Indice'
import Ocasiones from './components/Ocasiones'
import Disena from './components/Disena'
import Nosotras from './components/Nosotras'
import Contacto from './components/Contacto'
import Pie from './components/Pie'

// Al cambiar de página, vuelve arriba del todo
function SubirAlCambiar() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Las páginas pueden recibir datos al navegar (location.state):
// - Diseña: las flores del ramo elegido en Ocasiones
// - Contacto: el resumen del ramo al pulsar "Encargar ramo"
// key={location.key} hace que se vuelva a montar con los datos nuevos.
function PaginaDisena() {
  const location = useLocation()
  return <Disena key={location.key} ramoInicial={location.state?.flores ?? []} />
}

function PaginaContacto() {
  const location = useLocation()
  return <Contacto key={location.key} mensajeInicial={location.state?.mensaje ?? ''} />
}

function Inicio() {
  return (
    <>
      <Hero />
      <Video />
      <Indice />
    </>
  )
}

function App() {
  return (
    <>
      <SubirAlCambiar />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/ocasiones" element={<Ocasiones />} />
          <Route path="/disena" element={<PaginaDisena />} />
          <Route path="/nosotras" element={<Nosotras />} />
          <Route path="/contacto" element={<PaginaContacto />} />
          {/* Cualquier otra dirección vuelve a la portada */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Pie />
    </>
  )
}

export default App
