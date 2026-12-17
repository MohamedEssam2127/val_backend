# Memories and Todos API

Standalone Express and MongoDB REST API following an MVC structure. Memories store a title, tag, and Cloudinary image; todos store a title and one of the allowed categories.

## Setup

1. Install Node.js `20.19.0` or newer.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env`.
4. Set `MONGODB_URI` and your Cloudinary cloud name, API key, and API secret in `.env`.
5. Run `npm run dev` for development or `npm start` to start the API.

On startup, the API checks Cloudinary and connects to MongoDB, logging each successful connection. The API listens on port `3000` by default. CORS allows requests from any origin; credentials are not enabled.

The memory and todo routes connect to MongoDB when requested, which also supports Vercel's serverless Express entrypoint. Set `MONGODB_URI` in the deployment environment.

## Models

- **Memory**: `title`, `tag`, `image.url`, `image.publicId`, timestamps.
- **Todo**: `title`, `category`, timestamps. Categories are `cooking`, `outing`, `cinema`, and `try restaurant`.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Deployment check |
| GET | `/api/health` | Health check |
| GET | `/api/memories` | List memories |
| GET | `/api/memories/:id` | Get a memory |
| POST | `/api/memories` | Create memory (`multipart/form-data`: `title`, `tag`, `image`) |
| PATCH | `/api/memories/:id` | Update title/tag and optionally replace `image` |
| DELETE | `/api/memories/:id` | Delete memory and its Cloudinary image |
| GET | `/api/todos` | List todos |
| GET | `/api/todos/:id` | Get a todo |
| POST | `/api/todos` | Create todo (JSON: `title`, `category`) |
| PATCH | `/api/todos/:id` | Update todo fields |
| DELETE | `/api/todos/:id` | Delete todo |
