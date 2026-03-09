import postitImgURL from '../assets/vecteezy_sticky-note-paper-transparent_22299312.png'
import postitBlockImgURL from '../assets/vecteezy_cube-stack-of-rainbow-pastel-sticky-notes-isolated-on_67247154.png'

const img = new Image()
img.src = postitImgURL

export function PostitBlock() {
  return (
    <div
      className="w-full cursor-grab"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setDragImage(img, 50, 50)
      }}
    >
      <img
        className="-scale-x-100"
        src={postitBlockImgURL}
        alt="Task Block Icon"
      />
    </div>
  )
}
