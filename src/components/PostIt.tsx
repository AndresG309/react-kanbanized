type PropsTypes = {
  id: number
  text: string
}

export function PostIt({id, text }: PropsTypes) {
  return (
    <div
      className="w-full bg-amber-500 shadow rounded-b-md p-1.5"
      draggable
    >
      <p>{text}</p>
    </div>
  )
}
