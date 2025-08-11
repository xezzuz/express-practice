const db = require('./database');

// db.run(`DROP TABLE IF EXISTS users`);
// db.run(`DROP TABLE IF EXISTS todos`);

db.all(`PRAGMA table_info(users);`, (err, rows) => {
	if (err) {
		console.error("Error inspecting table:", err.message);
	} else {
		console.log("Users table structure:");
		console.table(rows);
		db.all(`PRAGMA table_info(todos);`, (err, rows) => {
			if (err) {
				console.error("Error inspecting table:", err.message);
			} else {
				console.log("Todos table structure:");
				console.table(rows);
			}
		});
	}
	console.log('Closing connection with database!');
	db.close();
});
