const todosModel = require('../models/todos.model');

// app.get('/api/todos') handler
function getAll(req, res) {
	const userId = req.authenticatedUser.id;

	todosModel.getAllTodos(userId, (err, rows) => {
		console.log('getAllTodosModel Called! Will run a SQL query...');
		if (err)
			return res.status(500).json({ error: err.message });
		console.log(`SQL: ${rows.length}`);
		res.json(rows);
	});
}

function getOne(req, res) {
	const id = parseInt(req.params.id);
	todosModel.getTodoById(id, (err, row) => {
		console.log('getTodoByIdModel Called! Will run a SQL query...');
		if (err)
			return res.status(500).json({ error: err.message });
		if (!row)
			return res.status(404).json({ error: "Not Found"})
		console.log(`SQL: ${row.id}`);
		res.json(row);
	});
}

function createOne(req, res) {
	const userId = req.authenticatedUser.id;
	let { title } = req.body;

	if (title === null || title === undefined)
		return res.json({ error: "Missing title attribute!" });
	
	title = title.trim();
	if (title === "")
		return res.json({ error: "Title attribute is empty!" });

	todosModel.insertTodo(userId, title, (err, todo) => {
		if (err)
			return res.status(500).json({ error: err.message });
		console.log(todo);
		if (!todo)
			return res.status(500).json({ error: "Something went wrong!"});
		res.json(todo);
	});
}

function updateOne(req, res) {
	const userId = req.authenticatedUser.id;
	const id = parseInt(req.params.id);
	const { completed } = req.body;
	todosModel.updateTodo(userId, id, completed ? 1 : 0, (err, todo) => {
		if (err)
			return res.status(500).json({ error: err.message });
		console.log(todo);
		if (!todo)
			return res.status(404).json({ error: "Not Found"});
		res.json(todo);
	});
}

function removeOne(req, res) {
	const userId = req.authenticatedUser.id;
	const id = parseInt(req.params.id);
	todosModel.deleteTodo(userId, id, (err, todo) => {
		if (err)
			return res.status(500).json({ error: err.message});
		console.log(todo);
		if (!todo)
			return res.status(404).json({ error: "Not Found"});
		res.json(todo);
		// res.status(204).send();
	});
}

module.exports = {
	getAll,
	getOne,
	createOne,
	updateOne,
	removeOne,
}
