# MERN Task Tracker

A full-stack task management app built with **MongoDB, Express, React, and Node.js (MERN)**.
Users can create, view, update, and delete tasks, set priority/status/due dates, and filter tasks by status.

---

## Features

- Create, read, update, and delete tasks (full CRUD)
- Server-side validation (Mongoose schema) + client-side form validation
- Filter tasks by status (pending / in-progress / completed)
- Quick status update directly from a task card
- Responsive UI (works on mobile, tablet, and desktop)
- Clean REST API with proper HTTP status codes and error handling

---

## Tech Stack

| Layer      | Technology              |
|------------|--------------------------|
| Frontend   | React (Create React App), Axios |
| Backend    | Node.js, Express         |
| Database   | MongoDB (Mongoose ODM)   |
| Styling    | Plain CSS (Flexbox/Grid) |

---

## Project Structure

```
mern-task-tracker/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── taskController.js   # CRUD logic
│   ├── middleware/
│   │   └── errorHandler.js     # Central error handler
│   ├── models/
│   │   └── Task.js             # Mongoose schema
│   ├── routes/
│   │   └── taskRoutes.js       # API routes
│   ├── .env.example
│   ├── package.json
│   └── server.js                # App entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskItem.js
│   │   │   └── TaskList.js
│   │   ├── services/
│   │   │   └── api.js           # Axios calls to backend
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Getting Started (Local Setup)

### Prerequisites
- Node.js (v16+)
- npm
- MongoDB installed locally, **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Clone / Download the project
```bash
cd mern-task-tracker
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI if using Atlas
npm run dev
```
The API will run on `http://localhost:5000` by default.

### 3. Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
cp .env.example .env
# Make sure REACT_APP_API_URL points to your backend
npm start
```
The app will open on `http://localhost:3000`.

---

## Environment Variables

**backend/.env**
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_tracker
CLIENT_URL=http://localhost:3000
```

**frontend/.env**
```
REACT_APP_API_URL=http://localhost:5000/api/tasks
```

---

## API Endpoints

Base URL: `/api/tasks`

| Method | Endpoint        | Description              |
|--------|-----------------|---------------------------|
| GET    | `/`             | Get all tasks (optional `?status=` filter) |
| GET    | `/:id`          | Get a single task by id  |
| POST   | `/`             | Create a new task        |
| PUT    | `/:id`          | Update an existing task   |
| DELETE | `/:id`          | Delete a task             |

### Task Object Shape
```json
{
  "title": "Finish DBMS assignment",
  "description": "Complete ER diagram and normalization steps",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-07-10"
}
```

### Example: Create Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Finish DBMS assignment", "priority": "high"}'
```

---

## Validation Rules

- `title`: required, 3–100 characters
- `description`: optional, max 500 characters
- `status`: one of `pending`, `in-progress`, `completed`
- `priority`: one of `low`, `medium`, `high`
- Invalid input returns a `400` response with a descriptive message
- Requesting/updating/deleting a task with a bad or missing id returns a `404`/`400`

---

## Deployment

### Option A: Render (backend) + Vercel/Netlify (frontend)

**Backend on Render:**
1. Push the project to GitHub.
2. Create a new **Web Service** on [Render](https://render.com), pointing to the `backend` folder.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables (`MONGO_URI`, `PORT`, `CLIENT_URL`) in Render's dashboard.
6. Use a MongoDB Atlas connection string for `MONGO_URI` (local MongoDB won't work in the cloud).

**Frontend on Vercel:**
1. Import the `frontend` folder as a new Vercel project.
2. Set the environment variable `REACT_APP_API_URL` to your deployed backend URL (e.g. `https://your-backend.onrender.com/api/tasks`).
3. Deploy — Vercel auto-detects Create React App settings.

### Option B: Single VPS (e.g. an EC2/DigitalOcean droplet)
1. Install Node.js and MongoDB on the server (or use Atlas).
2. `npm run build` inside `frontend`, then serve the `build` folder using a static server or Nginx.
3. Run the backend with a process manager like `pm2`:
   ```bash
   pm2 start server.js --name task-tracker-api
   ```
4. Configure Nginx as a reverse proxy from port 80 to the backend's port, and to serve the frontend's static build.

---

## Possible Improvements

- User authentication (JWT) so each user only sees their own tasks
- Pagination for large task lists
- Drag-and-drop status board (Kanban view)
- Unit tests with Jest/Supertest

---

## License

This project is open-source and free to use for learning purposes.
