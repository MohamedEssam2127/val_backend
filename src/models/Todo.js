import mongoose from 'mongoose';

export const TODO_CATEGORIES = ['cooking', 'outing', 'cinema', 'try restaurant'];

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: TODO_CATEGORIES
    }
  },
  { timestamps: true }
);

export default mongoose.model('Todo', todoSchema);
