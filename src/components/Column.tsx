import { useState } from 'react'
import { PostIt } from './PostIt.tsx'

type ColumnProps = {
  id: number
  title: string
  color: string
  postIts: {
    id: number
    text: string
    column: number
  }[]
  editColumn: (columnId: number, changes: object) => void
}

export function Column({ id, title, color, postIts, editColumn }: ColumnProps) {
  const filteredPostIts = postIts.filter((postIt) => postIt.column === id)
  const [isEditingTitle, setIsEditingTitle] = useState(true)

  function handleChange(e) {
    const newValue = { [e.target.name]: e.target.value }
    editColumn(id, newValue)
  }

  return (
    <section className="w-58 shrink-0 min-h-96 rounded-lg bg-gray-300 border overflow-hidden p-2">
      <div className="relative flex flex-row justify-center min-h-10">
        {isEditingTitle ? (
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
            onBlur={() => setIsEditingTitle(false)}
            className={`text-center outline-0 ${color}`}
          />
        ) : (
          <h3
            className={`w-full font-semibold content-center text-center ${color}`}
            onClick={() => setIsEditingTitle(true)}
          >
            {title}
          </h3>
        )}
      </div>
      <hr />
      <div className="flex flex-col gap-3 items-center">
        {filteredPostIts.map((postIt) => (
          <PostIt key={postIt.id} id={postIt.id} text={postIt.text}></PostIt>
        ))}
      </div>
      <button>Agregar +</button>
    </section>
  )
}
