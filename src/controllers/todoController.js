import Todo, { TODO_CATEGORIES } from '../models/Todo.js';

export async function listTodos(_req, res, next) {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    next(error);
  }
}

export async function getTodo(req, res, next) {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    return res.json(todo);
  } catch (error) {
    return next(error);
  }
}

export async function createTodo(req, res, next) {
  try {
    const { title, category } = req.body;
    if (typeof title !== 'string' || !title.trim() || typeof category !== 'string') {
      return res.status(400).json({ message: 'title and category are required' });
    }
    if (!TODO_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: `category must be one of: ${TODO_CATEGORIES.join(', ')}`
      });
    }

    const todo = await Todo.create({ title, category });
    return res.status(201).json(todo);
  } catch (error) {
    return next(error);
  }
}

export async function updateTodo(req, res, next) {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    if (req.body.title !== undefined) {
      if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
        return res.status(400).json({ message: 'title must be a non-empty string' });
      }
      todo.title = req.body.title;
    }

    if (req.body.category !== undefined) {
      if (
        typeof req.body.category !== 'string' ||
        !TODO_CATEGORIES.includes(req.body.category)
      ) {
        return res.status(400).json({
          message: `category must be one of: ${TODO_CATEGORIES.join(', ')}`
        });
      }
      todo.category = req.body.category;
    }

    await todo.save();
    return res.json(todo);
  } catch (error) {
    return next(error);
  }
}

export async function removeTodo(req, res, next) {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}
