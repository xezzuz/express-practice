const express	= require('express');
const path 		= require('path');
const dotenv	= require('dotenv');
const todosRouter = require('./routes/todos.routes');
const authRouter = require('./routes/auth.routes');

// loads .env file into process.env variable
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// use the built-in express json body parser
app.use(express.json());

// use /public dir to server static files
app.use(express.static(path.join(__dirname, '../public')));

// handles get request to /
// app.get('/', (req, res) => {
// 	console.log(`${req.method} ${req.url}`);

// 	res.sendFile(path.join(__dirname, 'index.html'));
// })

app.use('/api/todos', todosRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () => {
	console.log(`Server is listening on ${PORT}...`);
})
