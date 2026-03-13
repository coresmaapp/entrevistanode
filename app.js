const express = require('express')
const app = express()
const port = 3000

// Middleware para parsear el cuerpo JSON de las peticiones
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

var tasks = [
    { id: 1, title: 'Task 1', priority: 'low', status: 'pending' },
    { id: 2, title: 'Task 2', priority: 'medium', status: 'pending' },
    { id: 3, title: 'Task 3', priority: 'high', status: 'pending' },
]

app.get('/tasks', (req, res) => {
    res.json(tasks)
})

app.post('/tasks', (req, res) => {

    if(req.body.title == "" || req.body.priority == "" || req.body.status == "") {
        res.status(400).json({ error: 'Missing required fields' })
        return
    }

    console.log(req.body)
    const task = { id: req.body.id, title: req.body.title, priority: req.body.priority, status: req.body.status }
    console.log(task)
    tasks.push(task)

    res.json({})
})

app.put('/tasks/:id/status', (req, res) => {
    const id = req.params.id
    console.log(id)

    const taskreq = tasks.find(task => task.id == id)
    if (taskreq) {
        const statusreq = req.body.status
        console.log("Status: response" + statusreq)
        const taskresponse = tasks.find(task => task.id == id)
        console.log("Task: response" + taskresponse)
        taskresponse.status = statusreq
        res.json(taskresponse)
    } else {
        res.status(404).json({ error: 'Task not found' })
        return
    }

    
})

app.delete('/tasks/:id', (req, res) => {
    const id = req.params.id
    console.log(id)
    const taskreq = tasks.find(task => task.id == id)
    if (taskreq) {
        tasks.splice(tasks.indexOf(taskreq), 1)
        res.json({})
    }
    else {
        res.status(404).json({ error: 'Task not found' })
        return
    }
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
