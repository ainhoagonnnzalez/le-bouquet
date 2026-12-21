import { useState } from 'react'
import flores from '../data/flores'
import Ramo from './Ramo'
import './Disena.css'

const LAZOS = [
  { nombre: 'Burdeos', color: '#640017' },
  { nombre: 'Oliva', color: '#5a5e27' },
  { nombre: 'Crema', color: '#efefc9' },
]
const MAX_FLORES = 15

// Coloca las flores desde el centro hacia fuera: centro, izquierda, derecha...
function ordenarDesdeElCentro(lista) {
  const resultado = []
  lista.forEach((flor, i) => {
    if (i % 2 === 0) resultado.push(flor)
    else resultado.unshift(flor)
  })
  return resultado
}

function Disena() {
  const [cantidades, setCantidades] = useState({})
  const [lazo, setLazo] = useState(LAZOS[0])

  const totalFlores = Object.values(cantidades).reduce((suma, n) => suma + n, 0)

  function cambiar(id, cambio) {
    const actual = cantidades[id] || 0
    const nueva = actual + cambio
    if (nueva < 0 || (cambio > 0 && totalFlores >= MAX_FLORES)) return
    setCantidades({ ...cantidades, [id]: nueva })
  }

  // { rosa: 2, eucalipto: 1 } -> ['rosa', 'rosa', 'eucalipto']
  // El eucalipto va el último para que acabe en los lados
  const listaPlana = Object.entries(cantidades)
    .sort(([a], [b]) => (a === 'eucalipto') - (b === 'eucalipto'))
    .flatMap(([id, n]) => Array(n).fill(id))

  const lista = ordenarDesdeElCentro(listaPlana)

  const precio = Object.entries(cantidades).reduce(
    (suma, [id, n]) => suma + flores[id].precio * n,
    0
  )

  return (
    <section className="disena" id="disena">
      <p className="seccion__antetitulo">Hecho a tu manera</p>
      <h2 className="seccion__titulo">Diseña tu ramo</h2>

      <div className="disena__contenido">
        <div className="disena__vista">
          {totalFlores === 0 ? (
            <p className="disena__vacio">Añade flores para empezar tu ramo</p>
          ) : (
            <Ramo listaFlores={lista} colorLazo={lazo.color} />
          )}
        </div>

        <div className="disena__panel">
          <h3>Flores</h3>
          <ul className="disena__flores">
            {Object.entries(flores).map(([id, flor]) => (
              <li key={id}>
                <span>
                  {flor.nombre} <small>{flor.precio} €</small>
                </span>
                <div className="contador">
                  <button onClick={() => cambiar(id, -1)}>−</button>
                  <span>{cantidades[id] || 0}</span>
                  <button onClick={() => cambiar(id, 1)}>+</button>
                </div>
              </li>
            ))}
          </ul>

          <h3>Lazo</h3>
          <div className="disena__lazos">
            {LAZOS.map((opcion) => (
              <button
                key={opcion.nombre}
                className={`muestra ${lazo.nombre === opcion.nombre ? 'muestra--activa' : ''}`}
                style={{ backgroundColor: opcion.color }}
                onClick={() => setLazo(opcion)}
                aria-label={opcion.nombre}
              />
            ))}
          </div>

          <div className="disena__total">
            <p>
              {totalFlores} / {MAX_FLORES} flores
            </p>
            <p className="disena__precio">{precio} €</p>
          </div>

          <button className="boton" disabled={totalFlores === 0}>
            Encargar ramo
          </button>
          <button className="disena__vaciar" onClick={() => setCantidades({})}>
            Empezar de nuevo
          </button>
        </div>
      </div>
    </section>
  )
}

export default Disena