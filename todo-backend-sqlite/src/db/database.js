const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { Database, OPEN_READWRITE } = require('sqlite3');

const dbPath = path.join(__dirname, 'todos.db');

const db = new sqlite3.Database(dbPath, sqlite3.OPEN_CREATE | sqlite3.OPEN_READWRITE, (err) => {
	if (err)
		console.err('Error connecting to SQLite database!', err);
	else
		console.log('Connected to SQLite database!');
})

db.serialize(() => {
	db.run(`
		CREATE TABLE IF NOT EXISTS todos (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			completed INTEGER DEFAULT 0,
			user_id INTEGER
		);
	`);

	db.run(`
		CREATE TABLE IF NOT EXISTS users (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			username TEXT UNIQUE NOT NULL,
			password TEXT NOT NULL
		);
	`)
})

console.log(db);

module.exports = db;