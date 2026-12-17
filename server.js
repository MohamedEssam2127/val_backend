import 'dotenv/config';
import app from './src/app.js';
import connectDatabase from './src/config/database.js';
import { connectCloudinary } from './src/config/cloudinary.js';

const port = process.env.PORT || 3000;

try {
  await connectCloudinary();
  await connectDatabase();
  app.listen(port, () => {
    console.log(`API server listening on port ${port}`);
  });
} catch (error) {
  console.error('Unable to start API server:', error.message);
  process.exitCode = 1;
}
