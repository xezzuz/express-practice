const db = require('../db/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usersModel = require('../models/users.model');

function signup(req, res) {
	const { username, password } = req.body;

	if (!username || !password)
		return res.status(400).json({ message: "Username and password are required!" });

	usersModel.getUserByUsername(username, (err, existingUser) => {
		if (err)
			return res.status(500).json({ message: "Something went wrong!", error: err.message });
		if (existingUser)
			return res.status(409).json({ message: "Username already taken!" });

		// HASH PASSWORD AND STORE IN IN DATABASE
		bcrypt.hash(password, 10, (err, hashedPassword) => {
			if (err)
				return res.status(500).json({ message: "Something went wrong!", error: err.message });
			
			usersModel.createUser(username, hashedPassword, (err, newUser) => {
				if (err)
					return res.status(500).json({ message: "Something went wrong!", error: err.message });

				res.status(201).json({ message: "User created successfully!", user: newUser});
			});
		});
	});
}

function login(req, res) {
	const { username, password } = req.body;

	if (!username || !password)
		return res.status(400).json({ message: "Username and password are required!" });

	usersModel.getUserByUsername(username, (err, existingUser) => {
		if (err)
			return res.status(500).json({ message: "Something went wrong!", error: err.message });
		if (!existingUser)
			return res.status(401).json({ message: "Invalid credentials!" });
		
		// HASH PASSWORD AND COMPARE IT WITH PASSWORD IN DATABASE
		bcrypt.compare(password, existingUser.password, (err, isMatch) => {
			if (err)
				return res.status(500).json({ message: "Something went wrong!", error: err.message });
			if (!isMatch)
				return res.status(401).json({ message: "Invalid credentials!" });

			// PASSWORD IS CORRECT GENERATE JWT TOKEN
			const JWT_TOKEN = jwt.sign(
				{ id: existingUser.id,  
				username: existingUser.username},	// PAYLOAD
				process.env.JWT_SECRET_KEY,			// JWT_SECRET_KEY (SIGNATURE)
				{ expiresIn: '1h' }					// EXPIRATION TIME
			);

			res.json({ message: "Login successful!",  token: JWT_TOKEN });
		});
	});
}

module.exports = {
	signup,
	login,
}