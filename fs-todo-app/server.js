let notes = [

];

const express = require('express');

const app = express();

const path = require('path');

const PORT = 3000;

app.use(express.static(path.join(__dirname, 'src')));

app.get('/', (req, res) => {
	console.log(`${req.method}`);

	res.sendFile('./src/index.html')
})

app.use((req, res, next) => {
	console.log(`${req.method} ${req.url}`);
	next();
})

app.get('/notes', (req, res) => {
	console.log(notes);

	res.send( notes );
})

app.use(express.json());


app.post('/notes', (req, res) => {
	const { text } = req.body;

	if (!text)
		return res.status(400).json({error: "Missing 'text' field."})

	const newID = notes.length > 0 ? notes.length + 1 : 1;

	const newNote = {
		id: newID,
		text: text,
	}

	notes.push(newNote);

	console.log(notes);

	res.status(201).json(newNote);
})

app.delete('/notes/:id', (req, res) => {
	const { id } = req.params;

	const initLength = notes.length;
	notes = notes.filter( (item) => {
		return item.id != id;
	} )

	console.log(notes);

	if (notes.length === initLength)
		return res.status(404).json({error: "Note not found"})

	res.status(204).send();
})

app.listen(PORT, () => {
	console.log(`Server is listening on port: ${PORT}`);
})
