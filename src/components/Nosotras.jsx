import './Nosotras.css'

const VALORES = [
  {
    titulo: 'De temporada',
    texto: 'Trabajamos con lo que da cada estación. Si no es su momento, no está en el ramo.',
  },
  {
    titulo: 'De cerca',
    texto: 'Compramos a productores pequeños y montamos cada ramo a mano el mismo día.',
  },
  {
    titulo: 'Sin prisa',
    texto: 'Cada encargo empieza con una conversación: para quién es y qué quieres decir.',
  },
]

function Nosotras() {
  return (
    <section className="nosotras" id="nosotras">
      <header className="cabecera">
        <span className="cabecera__numero">(03)</span>
        <h2>Nosotras</h2>
      </header>

      {/* Foto vertical a la izquierda, todo el texto en la columna derecha */}
      <div className="nosotras__contenido">
        <figure className="nosotras__foto">
          <img src="/nosotras-vertical.jpg" alt="Florista preparando un ramo de rosas rojas sobre la mesa de trabajo" />
        </figure>

        <div className="nosotras__columna">
          <p className="nosotras__cita">
            “Un ramo no se elige, se escribe. Cada flor es una palabra.”
          </p>

          <div className="nosotras__parrafos">
            <p>
              Le Bouquet es un pequeño taller de flores. Empezamos con un puesto de fin de semana
              y una idea sencilla: que regalar flores vuelva a ser algo pensado, no un trámite.
            </p>
            <p>
              Hoy seguimos igual de pequeñas. Escuchamos, elegimos cada tallo y lo atamos a mano,
              con cinta de raso y una nota si la quieres.
            </p>
          </div>

          <ol className="nosotras__valores">
            {VALORES.map((valor, i) => (
              <li key={valor.titulo}>
                <span className="nosotras__numero">0{i + 1}</span>
                <h3>{valor.titulo}</h3>
                <p>{valor.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Nosotras
