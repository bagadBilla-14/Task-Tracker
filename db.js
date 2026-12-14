import Databse from "better-sqlite3";

const db = new Databse("tasks.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        task TEXT NOT NULL,
        description TEXT,
        completed INTEGER DEFAULT 0
    )
`);

export default db;

