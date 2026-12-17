import mongoose from 'mongoose';

const memorySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    tag: {
      type: String,
      required: true,
      trim: true
    },
    image: {
      url: {
        type: String,
        required: true
      },
      publicId: {
        type: String,
        required: true
      }
    }
  },
  { timestamps: true }
);

export default mongoose.model('Memory', memorySchema);
