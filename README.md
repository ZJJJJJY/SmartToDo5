# SmartToDo5

SmartTodo full-stack experiment project.

## Structure

- `smarttodo-server`: Express + Sequelize + MySQL + JWT backend API.
- `smarttodo-front`: Static HTML/CSS/JavaScript frontend.

## Backend

```bash
cd smarttodo-server
npm install
copy .env.example .env
npm run dev
```

Update `.env` with your local MySQL password before starting the backend.

## Frontend

Open `smarttodo-front/index.html` with VS Code Live Server.

The frontend API base URL is configured in `smarttodo-front/js/api.js`:

```js
const BASE_URL = "http://localhost:3000/api";
```
