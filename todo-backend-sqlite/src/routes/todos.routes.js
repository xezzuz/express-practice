const express = require('express');
const router = express.Router();
const todosController = require('../controllers/todos.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.use(authMiddleware.verifyJWTToken);

router.get('/', todosController.getAll);
router.get('/:id', todosController.getOne);
router.post('/', todosController.createOne);
router.put('/:id', todosController.updateOne);
router.delete('/:id', todosController.removeOne);

module.exports = router;