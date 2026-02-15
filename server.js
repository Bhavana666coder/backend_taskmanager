import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid'; // UUID ES module import

const app = express();
app.use(cors());
app.use(express.json());

let tasks = []; // in-memory task storage

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Add a task
app.post('/tasks', (req, res) => {
  const { title, due } = req.body;
  const task = { id: uuidv4(), title, due, completed: false };
  tasks.push(task);
  res.json(task);
});

// Toggle completed
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if(task){
    task.completed = !task.completed;
    res.json(task);
  } else {
    res.status(404).json({error:'Task not found'});
  }
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id !== req.params.id);
  res.json({ message: 'Deleted' });
});

// Start server
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});


