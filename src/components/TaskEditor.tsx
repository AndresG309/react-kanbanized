import type { TaskType } from '../helpers/types'

type PropsTypes = {
  editorData: TaskType
  handleEditorChanges: (e: any) => void
  handleEditorSubmit: (e: any) => void
}

export function TaskEditor({
  editorData,
  handleEditorChanges,
  handleEditorSubmit,
}: PropsTypes) {
  return (
    <div className="absolute top-0 left-0 w-full h-full bg-gray-700/70 backdrop-blur-xs z-5">
      <div className="mx-auto mt-20 w-80 h-80 p-3 bg-red-400">
        <textarea
          name="text"
          className="w-full outline-0 resize-none font-bold"
          autoFocus
          rows={2}
          value={editorData.text}
          onChange={handleEditorChanges}
        />
        <hr />
        <textarea
          className="w-full outline-0 resize-none"
          rows={8}
          name="description"
          value={editorData.description}
          onChange={handleEditorChanges}
        />
        <button onClick={handleEditorSubmit}>Save</button>
      </div>
    </div>
  )
}
