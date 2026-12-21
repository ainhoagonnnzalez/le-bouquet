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
const MIN_FLORES_LAZO = 3 // el lazo solo se puede poner a partir de 3 flores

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
  const [lazo, setLazo] = useState(null) // null = sin lazo
  // Color elegido en cada flor con grupo (por ahora solo el tulipán)
  const [colores, setColores] = useState({ tulipan: 'tulipan-rosa' })

  const totalFlores = Object.values(cantidades).reduce((suma, n) => suma + n, 0)
  const puedeLlevarLazo = totalFlores >= MIN_FLORES_LAZO
  // Si quitas flores y bajas de 3, el lazo desaparece del ramo
  const lazoVisible = puedeLlevarLazo ? lazo : null

  function cambiar(id, cambio) {
    const actual = cantidades[id] || 0
    const nueva = actual + cambio
    if (nueva < 0 || (cambio > 0 && totalFlores >= MAX_FLORES)) return
    setCantidades({ ...cantidades, [id]: nueva })
  }

  // { rosa: 2, lirio: 1 } -> ['rosa', 'rosa', 'lirio']
  const listaPlana = Object.entries(cantidades).flatMap(([id, n]) => Array(n).fill(id))

  // Filas de la lista: una por flor, pero los tulipanes juntos en una sola fila
  const filas = []
  Object.entries(flores).forEach(([id, flor]) => {
    if (!flor.grupo) {
      filas.push({ id, nombre: flor.nombre, precio: flor.precio })
    } else if (!filas.some((fila) => fila.grupo === flor.grupo)) {
      filas.push({ grupo: flor.grupo, nombre: flor.nombre, precio: flor.precio })
    }
  })

  // Variantes de color de un grupo: ['tulipan-rosa', 'tulipan-crema', ...]
  function variantes(grupo) {
    return Object.keys(flores).filter((id) => flores[id].grupo === grupo)
  }

  const lista = ordenarDesdeElCentro(listaPlana)

  const precio = Object.entries(cantidades).reduce(
    (suma, [id, n]) => suma + flores[id].precio * n,
    0
  )

  return (
    <section className="disena" id="disena">
      <header className="cabecera">
        <span className="cabecera__numero">(02)</span>
        <h2>Diseña tu ramo</h2>
      </header>

      <div className="disena__contenido">
        <div className="disena__vista">
          {totalFlores === 0 ? (
            <p className="disena__vacio">Añade flores para empezar tu ramo</p>
          ) : (
            <Ramo listaFlores={lista} colorLazo={lazoVisible ? lazoVisible.color : null} />
          )}
        </div>

        <div className="disena__panel">
          <h3>Flores</h3>
          <ul className="disena__flores">
            {filas.map((fila) => {
              // En una fila con colores, el contador es del color elegido
              const id = fila.grupo ? colores[fila.grupo] : fila.id
              return (
                <li key={fila.grupo || fila.id}>
                  <div>
                    <span>
                      {fila.nombre} <small>{fila.precio} €</small>
                    </span>
                    {fila.grupo && (
                      <div className="disena__colores">
                        {variantes(fila.grupo).map((variante) => (
                          <button
                            key={variante}
                            className={`color ${id === variante ? 'color--activo' : ''}`}
                            style={{ background: flores[variante].muestra }}
                            onClick={() => setColores({ ...colores, [fila.grupo]: variante })}
                            aria-label={flores[variante].color}
                            title={`${flores[variante].color} (${cantidades[variante] || 0})`}
                          />
                        ))}
                        <small>{flores[id].color}</small>
                      </div>
                    )}
                  </div>
                  <div className="contador">
                    <button onClick={() => cambiar(id, -1)}>−</button>
                    <span>{cantidades[id] || 0}</span>
                    <button onClick={() => cambiar(id, 1)}>+</button>
                  </div>
                </li>
              )
            })}
          </ul>

          <h3>Lazo</h3>
          {puedeLlevarLazo ? (
            <div className="disena__lazos">
              {LAZOS.map((opcion) => (
                <button
                  key={opcion.nombre}
                  className={`muestra ${lazo?.nombre === opcion.nombre ? 'muestra--activa' : ''}`}
                  style={{ backgroundColor: opcion.color }}
                  // Si pulsas el lazo que ya está elegido, se quita
                  onClick={() => setLazo(lazo?.nombre === opcion.nombre ? null : opcion)}
                  aria-label={opcion.nombre}
                  title={opcion.nombre}
                />
              ))}
            </div>
          ) : (
            <p className="disena__aviso">Añade al menos {MIN_FLORES_LAZO} flores para elegir lazo.</p>
          )}

          <div className="disena__total">
            <p>
              {totalFlores} / {MAX_FLORES} flores
            </p>
            <p className="disena__precio">{precio} €</p>
          </div>

          <button className="boton" disabled={totalFlores === 0}>
            Encargar ramo
          </button>
          <button className="disena__vaciar" onClick={() => {
            setCantidades({})
            setLazo(null)
          }}>
            Empezar de nuevo
          </button>
        </div>
      </div>
    </section>
  )
}

export default Disena