import { useState } from 'react'
import ocasiones from '../data/ocasiones'
import './Contacto.css'

const VACIO = { nombre: '', email: '', telefono: '', ocasion: '', fecha: '', mensaje: '' }

// Devuelve un objeto con los errores de cada campo (vacío si todo está bien)
function validar(datos) {
  const errores = {}
  if (datos.nombre.trim().length < 2) errores.nombre = 'Dinos cómo te llamas.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) errores.email = 'Revisa el email.'
  if (datos.telefono && !/^[\d\s+()-]{9,}$/.test(datos.telefono))
    errores.telefono = 'Revisa el teléfono.'
  if (datos.mensaje.trim().length < 10) errores.mensaje = 'Cuéntanos un poco más (mínimo 10 letras).'
  return errores
}

// mensajeInicial: si vienes de "Encargar ramo", llega el resumen del ramo
function Contacto({ mensajeInicial = '' }) {
  const [datos, setDatos] = useState({ ...VACIO, mensaje: mensajeInicial })
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  // Un solo manejador para todos los campos: usa el "name" del input
  function cambiar(e) {
    const { name, value } = e.target
    setDatos({ ...datos, [name]: value })
    if (errores[name]) setErrores({ ...errores, [name]: undefined })
  }

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = validar(datos)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return
    // Aquí iría el envío real (por ejemplo, una API con Nodemailer).
    setEnviado(true)
  }

  function otraVez() {
    setDatos(VACIO)
    setEnviado(false)
  }

  const hoy = new Date().toISOString().slice(0, 10)

  return (
    <section className="contacto" id="contacto">
      <header className="cabecera">
        <span className="cabecera__numero">(04)</span>
        <h2>Contacto</h2>
      </header>

      <div className="contacto__contenido">
        <aside className="contacto__info">
          <p className="contacto__intro">
            Cuéntanos para quién es y para cuándo. Te respondemos en menos de 24 horas.
          </p>
          <dl>
            <dt>Taller</dt>
            <dd>Calle de las Camelias, 12<br />Madrid</dd>
            <dt>Horario</dt>
            <dd>Martes a sábado<br />10:00 – 19:00</dd>
            <dt>Escríbenos</dt>
            <dd><a href="mailto:hola@lebouquet.es">hola@lebouquet.es</a></dd>
          </dl>
        </aside>

        {enviado ? (
          <div className="contacto__gracias" role="status">
            <p className="contacto__gracias-titulo">Gracias, {datos.nombre.split(' ')[0]}.</p>
            <p>Hemos recibido tu mensaje. Te escribiremos a {datos.email} muy pronto.</p>
            <button className="boton" onClick={otraVez}>Enviar otro mensaje</button>
          </div>
        ) : (
          <form className="formulario" onSubmit={enviar} noValidate>
            <Campo etiqueta="Nombre" error={errores.nombre}>
              <input name="nombre" value={datos.nombre} onChange={cambiar} autoComplete="name" />
            </Campo>
            <Campo etiqueta="Email" error={errores.email}>
              <input name="email" type="email" value={datos.email} onChange={cambiar} autoComplete="email" />
            </Campo>
            <Campo etiqueta="Teléfono (opcional)" error={errores.telefono}>
              <input name="telefono" type="tel" value={datos.telefono} onChange={cambiar} autoComplete="tel" />
            </Campo>
            <Campo etiqueta="Ocasión">
              <select name="ocasion" value={datos.ocasion} onChange={cambiar}>
                <option value="">Elige una</option>
                {ocasiones.map((o) => (
                  <option key={o.id}>{o.nombre}</option>
                ))}
                <option>Otra</option>
              </select>
            </Campo>
            <Campo etiqueta="Fecha de entrega" ancho>
              <input name="fecha" type="date" min={hoy} value={datos.fecha} onChange={cambiar} />
            </Campo>
            <Campo etiqueta="Mensaje" error={errores.mensaje} ancho>
              <textarea name="mensaje" rows="6" value={datos.mensaje} onChange={cambiar} />
            </Campo>
            <button className="boton formulario__enviar" type="submit">Enviar</button>
          </form>
        )}
      </div>
    </section>
  )
}

// Etiqueta + campo + error, para no repetir lo mismo seis veces
function Campo({ etiqueta, error, ancho, children }) {
  return (
    <label className={`campo ${ancho ? 'campo--ancho' : ''} ${error ? 'campo--error' : ''}`}>
      <span className="campo__etiqueta">{etiqueta}</span>
      {children}
      {error && <span className="campo__error">{error}</span>}
    </label>
  )
}

export default Contacto
