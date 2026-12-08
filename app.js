const express = require('express');
const validateTask = require('./lib/validateTask');
const { version } = require('./package.json');

const app = express();
app.use(express.json());

// In-memory store for this practical (the extension task replaces it with MongoDB)
const tasks = [];
let nextId = 1;

app.get('/', (req, res) => {
  res.send(`<h1>TaskApp v${version}</h1><p>Version 1.1.0 released through the CI/CD pipeline by Nathan Celestine.</p>`);
});

// Health check used by the pipeline, PM2 users and uptime monitors
app.get('/health', (req, res) => {
  res.json({ status: 'up', version, uptime: Math.round(process.uptime()) });
});

app.get('/api/tasks', (req, res) => res.json(tasks));

app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

app.post('/api/tasks', (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length) return res.status(400).json({ errors });
  const task = { id: nextId++, title: req.body.title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

// 404 for anything else
app.use((req, res) => res.status(404).json({ error: 'Not found' }));

// Central error handler: details to the log, generic message to the user
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Something went wrong' });
});

module.exports = app;
