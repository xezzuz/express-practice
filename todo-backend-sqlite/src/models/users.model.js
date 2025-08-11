const db = require('../db/database');

function getAllUsers() {

}

function getUserByUsername(username, callback) {
	db.get(`SELECT * FROM users WHERE username = ?`, [username], callback);
}

function createUser(username, hashedPassword, callback) {
	db.run(`INSERT INTO users (username, password) VALUES (?, ?)`,
		[username, hashedPassword],
		function (err) {
			if (err) {
				console.log('here!');
				return callback(err);
			}
			return callback(null, { id: this.lastID, username });
		}
	);
}

module.exports = {
	getUserByUsername,
	createUser,
}