const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let todos = [];

class Todo {
    constructor(id, title, status = "pending") {
        this.id = id;
        this.title = title;
        this.status = status;
    }
}

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }

    const newTodo = new Todo(Date.now(), title);
    todos.push(newTodo);

    res.status(201).json(newTodo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = todos.findIndex(todo => todo.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    const deletedTodo = todos.splice(index, 1);

    res.json(deletedTodo[0]);
});

app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { title, status } = req.body;

    const todo = todos.find(todo => todo.id === id);

    if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    if (title !== undefined) {
        todo.title = title;
    }

    if (status !== undefined) {
        todo.status = status;
    }

    res.json(todo);
});

app.listen(port, () => {
    console.log(`Todo app listening at http://localhost:${port}`);
});