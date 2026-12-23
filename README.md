# Task Management System - Client

The frontend of a task management app for teams. Managers create and assign tasks, employees work on them, and admins manage the users.

The backend is in a separate repo: [task-management-system-server](https://github.com/Khalil-Akasheh05/task-management-system-server).

## Roles

- **Admin**: adds, edits and deletes users.
- **Manager**: creates, assigns, edits and deletes tasks, gives feedback, and sees progress and reports.
- **Employee**: sees their assigned tasks, updates the status, reads feedback, and edits their profile.

Managers and employees also get notifications when a task is assigned or completed.

## AI assistant

Managers have an **Ask AI** button on their pages. It opens a chat sidebar where they can ask about their own tasks, for example "Which tasks are overdue?".

The question goes to the backend, which uses the Claude API and gives it the manager's tasks when it needs them. The assistant only reads data, and each question is separate, so it does not remember earlier messages. The [backend README](https://github.com/Khalil-Akasheh05/task-management-system-server#the-ai-assistant) explains how it works.

## Technologies

- React 19 and React Router
- Vite
- Bootstrap and React Bootstrap
- Axios

## Setup

You need Node.js 20.19 or newer.

1. Set up and start the [backend](https://github.com/Khalil-Akasheh05/task-management-system-server#setup) on port 5000.

2. Clone this repo and install the packages:

   ```
   git clone https://github.com/Khalil-Akasheh05/task-management-system-client.git
   cd task-management-system-client
   npm install
   ```

3. Start the app:

   ```
   npm run dev
   ```

4. Open http://localhost:5173 and log in with a user from your database.

The backend address is set in `src/api/axios.js`. Change it there if your backend runs somewhere else.
