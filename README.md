# Task-Tracker CLI

A lightweight Node.js command-line task tracker backed by SQLite. It lets you create, view, edit, complete, filter, and delete tasks from an interactive terminal menu with persistent local storage.

## Features

- **View tasks in a table**: Displays each task's `ID`, `TASK`, `DESCRIPTION`, and `STATUS` (`Pending` or `Done`), with completed rows dimmed and struck through.
- **Add tasks**: Enter a required task title and an optional description.
- **Update tasks**: Pick any existing task and edit its title or description (press Enter to keep defaults).
- **Mark tasks as done**: Filter pending tasks and mark the selected item completed.
- **Delete tasks**: Remove any task permanently from the database.
- **List all done tasks**: Lists all tasks marked as `Done`.
- **List all pending tasks**: Lists all pending tasks that are yet to be done.

## Packages Used

| Package | Purpose |
| --- | --- |
| [better-sqlite3](https://npmjs.com) | Synchronous SQLite3 driver used to create `tasks.db` and run prepared SQL queries. |
| [inquirer](https://npmjs.com) | Interactive terminal prompts (`select` menus and validated `input` fields). |
| [chalk](https://npmjs.com) | Colored banners, status badges, strikethrough styling, and feedback messages. |
| [cli-table3](https://npmjs.com) | Formatted ASCII table layout with fixed column widths in the terminal. |

## Prerequisites

- **Node.js** (v18+ recommended; uses ES module `import`/`export` syntax)
- **npm** (bundled with Node.js)

## Setup & Installation

1. Open a terminal inside the project folder:

   ```bash
   cd task_tracker
   ```

2. Install the required npm packages:

   ```bash
   npm install better-sqlite3 inquirer chalk cli-table3
   ```

3. Confirm that `"type": "module"` is set in your `package.json`:

   ```json
   {
     "type": "module"
   }
   ```

## How to Run and Use

Start the CLI app:

```bash
node index.js
```

Use the **Up / Down arrow keys** to highlight an option and press **Enter** to select it:

1. **Add a task**: Enter a non-empty task title, then an optional description (or press **Enter** to leave it empty).
2. **Update a task**: Select any task and enter a new title or description (press **Enter** to keep pre-filled defaults).
3. **Mark task as done**: Choose from pending tasks (`completed === 0`) to switch its status to `Done`.
4. **Delete a task**: Select any task to delete it permanently from `tasks.db`.
5. **List all done tasks**: Filter and display only tasks marked as `Done`.
6. **List all pending tasks**: Filter and display only pending tasks that are yet to be done.
7. **Exit**: Prints `SUCCESSFULLY EXITED!` and closes the program.

## Project URL
   ```bash
   https://roadmap.sh/projects/task-tracker
   ```
