export function PostitBlock() {
  return (
    <div
      className="w-full cursor-grab"
      draggable
      onDragStart={(e) => {
        const img = new Image()
        img.src = "src\\assets\\vecteezy_sticky-note-paper-transparent_22299312.png"
        e.dataTransfer.setDragImage(img, 50, 50)
        localStorage.setItem('PostitId', 'creating')
      }}
    >
      <img
        className="-scale-x-100"
        src="src\assets\vecteezy_cube-stack-of-rainbow-pastel-sticky-notes-isolated-on_67247154.png"
        alt="Postit Block Icon"
      />
    </div>
  )
}
