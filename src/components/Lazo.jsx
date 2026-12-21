// Lazo de raso a partir de una foto real (public/lazos).
// Hay una imagen ya teñida por cada color: lazo-burdeos, lazo-oliva, lazo-crema.
function Lazo({ imagen }) {
  return <img className="ramo__lazo" src={imagen} alt="" draggable="false" />
}

export default Lazo
