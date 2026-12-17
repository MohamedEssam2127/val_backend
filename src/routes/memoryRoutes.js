import { Router } from 'express';
import {
  createMemory,
  getMemory,
  listMemories,
  removeMemory,
  updateMemory
} from '../controllers/memoryController.js';
import uploadImage from '../middleware/uploadImage.js';

const router = Router();

router.route('/')
  .get(listMemories)
  .post(uploadImage.single('image'), createMemory);

router.route('/:id')
  .get(getMemory)
  .patch(uploadImage.single('image'), updateMemory)
  .delete(removeMemory);

export default router;
