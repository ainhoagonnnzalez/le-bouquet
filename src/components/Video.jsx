import { useRef, useState } from 'react'
import './Video.css'

// Vídeo del taller en la portada, debajo del hero.
// muted + playsInline son obligatorios para que el navegador deje reproducirlo solo.
function Video() {
  const video = useRef(null)
  const [enPausa, setEnPausa] = useState(false)

  function alternar() {
    if (video.current.paused) {
      video.current.play()
      setEnPausa(false)
    } else {
      video.current.pause()
      setEnPausa(true)
    }
  }

  return (
    <section className="video">
      <div className="video__texto">
        <p className="video__frase">Cada ramo se ata a mano, el mismo día que sale del taller.</p>
        <button className="video__control" onClick={alternar}>
          {enPausa ? 'Reproducir' : 'Pausar'}
        </button>
      </div>

      <video
        ref={video}
        className="video__clip"
        src="/videos/intro-web.mp4"
        poster="/videos/intro-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Una florista envuelve un ramo de tulipanes en papel"
      />
    </section>
  )
}

export default Video
