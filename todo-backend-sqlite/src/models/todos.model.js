const db = require('../db/database');

// db.all gets all the rows
// callbackFunc will be called with (err, rows) when the query is resolved
function getAllTodos(user_id, callbackFunc) {
	db.all('SELECT * FROM todos WHERE user_id = ?', [user_id], callbackFunc);
}

// const getAllTodos = (callback) => {
// 	db.all('SELECT * FROM todos', [], callback);
// }

// db.all gets a single row
// callbackFunc will be called with (err, row) when the query is resolved
function getTodoById(id, callbackFunc) {
	db.get('SELECT * FROM todos WHERE id = ?', [id], callbackFunc);
}

// db.run runs a sql query
// callbackFunc will be called with (err)
// function (err) {
//     callback(err, { id: this.lastID, title, completed: 0 });
// };
function insertTodo(user_id, title, callbackFunc) {
	db.run('INSERT INTO todos (user_id, title) VALUES (?, ?)', [user_id, title], function (err) {
		callbackFunc(err, { id: this.lastID, title, completed: 0, user_id} );
	});
}

// db.run runs a sql query
// callbackFunc will be called with (err)
// function (err) {
//     callback(err, { id, completed });
// };
function updateTodo(user_id, id, completed, callbackFunc) {
	db.run('UPDATE todos SET completed = ? WHERE id = ? AND user_id = ?', [completed, id, user_id], function (err) {
		if (this.changes === 0)
			return callbackFunc(null, null);
		callbackFunc(err, { id, completed, user_id })
	});
}

// db.run runs a sql query
// callbackFunc will be called with (err)
// function (err) {
// 	callback(err);
// };
function deleteTodo(user_id, id, callbackFunc) {
	db.run('DELETE FROM todos WHERE id = ? AND user_id = ?', [id, user_id], function (err) {
		if (this.changes === 0)
			return callbackFunc(null, null);
		callbackFunc(err, { id: id , user_id});
	});
}

// | Function     | Purpose                              | Returns             |
// | ------------ | ------------------------------------ | ------------------- |
// | `db.all()`   | Run a SELECT query, get **all** rows | `(err, rows)`       |
// | `db.get()`   | Run a SELECT query, get **one** row  | `(err, row)`        |
// | `db.run()`   | Run INSERT/UPDATE/DELETE             | No rows, use `this` |
// | `.prepare()` | Create reusable query statements     | Statement object    |

module.exports = {
	getAllTodos,
	getTodoById,
	insertTodo,
	updateTodo,
	deleteTodo,
}
