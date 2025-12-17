import { Hono } from 'hono'

const app = new Hono()

import { createTask, deleteTask, fulfillTask, listTasks } from "./db/queries"

app.get("/api/tasks", (c) => c.json(listTasks()))

app.post("/api/tasks", async (c) => {
  const body = await c.req.json().catch(() => null)
  const item = (body?.item ?? "").toString().trim()
  if (!item) return c.json({ error: "item is required" }, 400)

  return c.json(createTask(item), 201)
})

app.patch("/api/tasks/:id/fulfill", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  const res = fulfillTask(id)
  if (res.id === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
})

app.delete("/api/tasks/:id", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)
  return c.text("WIP")
})

    /*
  const res = deleteTask(id)
  if (res.id === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
})
*/

const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}