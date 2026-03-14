const express = require('express')
const router = express.Router()

const VALID_PRIORITIES = ['low', 'medium', 'high']
const VALID_STATUSES = ['pending', 'in_progress', 'done']

const tasks = [
  { id: 1, title: 'Task 1', priority: 'low', status: 'pending' },
  { id: 2, title: 'Task 2', priority: 'medium', status: 'pending' },
  { id: 3, title: 'Task 3', priority: 'high', status: 'pending' },
]

router.get('/', (req, res) => {
  const { title, status, priority } = req.query

  let result = [...tasks]

  if (title) {
    const search = title.toString().toLowerCase().trim()
    result = result.filter(t => t.title.toLowerCase().includes(search))
  }
  if (status) {
    const s = status.toString().toLowerCase().trim()
    result = result.filter(t => t.status.toLowerCase() === s)
  }
  if (priority) {
    const p = priority.toString().toLowerCase().trim()
    result = result.filter(t => t.priority.toLowerCase() === p)
  }

  res.json(result)
})

router.post('/', (req, res) => {
  const { id, title, priority, status } = req.body

  const trimmedTitle = typeof title === 'string' ? title.trim() : ''
  if (!trimmedTitle || !priority || !status) {
    res.status(400).json({ error: 'Missing required fields' })
    return
  }
  if (!VALID_PRIORITIES.includes(priority)) {
    res.status(400).json({ error: 'Invalid priority. Allowed: low, medium, high' })
    return
  }
  if (!VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: 'Invalid status. Allowed: pending, in_progress, done' })
    return
  }

  const task = { id, title: trimmedTitle, priority, status }
  tasks.push(task)
  res.status(201).json(task)
})

router.put('/:id/status', (req, res) => {
  const id = Number(req.params.id)
  const task = tasks.find(t => t.id === id)

  if (!task) {
    res.status(404).json({ error: 'Task not found' })
    return
  }

  const { status } = req.body
  if (!status || !VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: 'Invalid status. Allowed: pending, in_progress, done' })
    return
  }

  task.status = status
  res.json(task)
})

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = tasks.findIndex(t => t.id === id)

  if (index === -1) {
    res.status(404).json({ error: 'Task not found' })
    return
  }

  tasks.splice(index, 1)
  res.status(204).send()
})

module.exports = { router, tasks }
