import Memory from '../models/Memory.js';
import { deleteImage, uploadImage as uploadToCloudinary } from '../config/cloudinary.js';

export async function listMemories(_req, res, next) {
  try {
    const memories = await Memory.find().sort({ createdAt: -1 });
    res.json(memories);
  } catch (error) {
    next(error);
  }
}

export async function getMemory(req, res, next) {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) {
      return res.status(404).json({ message: 'Memory not found' });
    }
    return res.json(memory);
  } catch (error) {
    return next(error);
  }
}

export async function createMemory(req, res, next) {
  try {
    const { title, tag } = req.body;
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof tag !== 'string' ||
      !tag.trim() ||
      !req.file
    ) {
      return res.status(400).json({ message: 'title, tag, and image are required' });
    }

    const uploaded = await uploadToCloudinary(req.file.buffer);
    const memory = await Memory.create({
      title,
      tag,
      image: { url: uploaded.secure_url, publicId: uploaded.public_id }
    });

    return res.status(201).json(memory);
  } catch (error) {
    return next(error);
  }
}

export async function updateMemory(req, res, next) {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) {
      return res.status(404).json({ message: 'Memory not found' });
    }

    if (req.body.title !== undefined) {
      if (typeof req.body.title !== 'string' || !req.body.title.trim()) {
        return res.status(400).json({ message: 'title must be a non-empty string' });
      }
      memory.title = req.body.title;
    }

    if (req.body.tag !== undefined) {
      if (typeof req.body.tag !== 'string' || !req.body.tag.trim()) {
        return res.status(400).json({ message: 'tag must be a non-empty string' });
      }
      memory.tag = req.body.tag;
    }

    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer);
      const oldPublicId = memory.image.publicId;
      memory.image = { url: uploaded.secure_url, publicId: uploaded.public_id };
      await memory.save();
      await deleteImage(oldPublicId);
      return res.json(memory);
    }

    await memory.save();
    return res.json(memory);
  } catch (error) {
    return next(error);
  }
}

export async function removeMemory(req, res, next) {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) {
      return res.status(404).json({ message: 'Memory not found' });
    }

    await deleteImage(memory.image.publicId);
    await memory.deleteOne();
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
}
