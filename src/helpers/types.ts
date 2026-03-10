// ----------------- Tasks
export type TaskType = {
  id: string
  text: string
  description: string
  board: string
}
export type TaskId = TaskType['id']
export type TaskTitle = TaskType['text']
export type TaskDescription = TaskType['description']
export type TaskRelatedBoard = TaskType['board']

export type TasksList = TaskType[]

// ----------------- Boards
export type BoardType = {
  id: string
  title: string
  color: string
}
export type BoardChanges = Partial<BoardType>
export type BoardId = BoardType['id']
export type BoardTitle = BoardType['title']
export type BoardColor = BoardType['color']

export type BoardsList = BoardType[]