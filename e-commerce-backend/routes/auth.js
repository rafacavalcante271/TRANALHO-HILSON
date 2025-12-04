const express = require('express');
const authController = require('../controllers/authController');
const { validateUser } = require('../middleware/validation');

const router = express.Router();

router.post('/register', validateUser, authController.register);
router.post('/login', authController.login);

module.exports = router;