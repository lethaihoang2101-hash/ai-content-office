import { Router, Request, Response } from 'express';
import { Server as SocketServer } from 'socket.io';
import { createTask, getTask, getAllTasks } from '../services/taskService.js';
import { runWorkflow } from '../services/workflowOrchestrator.js';

export function createTaskRouter(io: SocketServer): Router {
  const router = Router();

  // POST /api/tasks — create and start a new task
  router.post('/', (req: Request, res: Response) => {
    const { title } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'Task title is required' });
    }

    const task = createTask(title.trim());

    // Emit task created event
    io.emit('task_created', task);

    // Start workflow asynchronously (non-blocking)
    runWorkflow(io, task.id, task.title).catch(console.error);

    return res.status(201).json(task);
  });

  // GET /api/tasks/:id — get task details
  router.get('/:id', (req: Request, res: Response) => {
    const task = getTask(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    return res.json(task);
  });

  // GET /api/tasks — list all tasks
  router.get('/', (_req: Request, res: Response) => {
    return res.json(getAllTasks());
  });

  return router;
}
