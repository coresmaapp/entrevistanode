const express = require('express')
const cors = require('cors')
const { router: tasksRouter } = require('./routes/tasks')

const app = express()
const port = 3000

app.use(cors({ origin: 'http://localhost:5174' }))
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/tasks', tasksRouter)

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
