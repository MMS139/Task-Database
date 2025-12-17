import { db } from "./index"
import { todo } from "./schema"
import { eq, desc } from "drizzle-orm"

export function listTasks() {
  return db.select().from(todo).orderBy(desc(todo.id)).all()
}

export function createTask(task: string) {
  const createdAt = Math.floor(Date.now() / 1000)

  const res = db.insert(todo).values({
    task,
    fulfilled: 0,
    createdAt,
  }).returning({ id: todo.id }).get()

  return { id: res.id }
}

export function fulfillTask(id: number) {
  const res = db.update(todo)
    .set({ fulfilled: 1 })
    .where(eq(todo.id, id))
    .returning({ id: todo.id })
    .get()

  return { id: res.id }
}

export async function deleteTask(id: number) {
  const res = await db.delete(todo)
    .where(eq(todo.id, id))
    .returning({ id: todo.id })
    .get()

  if (!res) {
    return { error: "Task not found or delete failed" }
  }

  return { id: res.id }
}
