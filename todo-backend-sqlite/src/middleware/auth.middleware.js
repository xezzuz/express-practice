const jwt = require('jsonwebtoken');

function verifyJWTToken(req, res, next) {
	const authHeader = req.headers['authorization'];

	// console.log(authHeader);
	// console.log(authHeader.split()[0]);
	// console.log(authHeader.split()[1]);

	if (!authHeader)
		return res.status(400).json({ message: "Missing 'Authorization' HTTP Header!" });

	if (!authHeader.split(' ')[0] || authHeader.split(' ')[0] !== 'Bearer')
		return res.status(400).json({ message: "Bad 'Authorization' HTTP Header value!" });
	
	const token = authHeader.split(' ')[1];
	if (!token)
		return res.status(401).json({ message: "Access token required!" });

	jwt.verify(token, process.env.JWT_SECRET_KEY, (err, payload) => {
		if (err)
			return res.status(403).json({ message: "Invalid or expired token!" });
		req.authenticatedUser = payload; // DECODED JWT TOKEN { id: x, username: x }
		next();
	});
}

module.exports = {
	verifyJWTToken
}