import { Router } from 'express';
import {
  createTodo,
  getTodo,
  listTodos,
  removeTodo,
  updateTodo
} from '../controllers/todoController.js';

const router = Router();

router.route('/')
  .get(listTodos)
  .post(createTodo);

router.route('/:id')
  .get(getTodo)
  .patch(updateTodo)
  .delete(removeTodo);

export default router;
