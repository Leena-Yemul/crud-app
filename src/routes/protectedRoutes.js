const express = require('express');
const router = express.Router();

const verifyToken = require('../middleware/auth');
const protectedController = require('../controller/protectedController');


// Protected route
router.get('/dashboard',verifyToken,protectedController.getProtectedData);

module.exports = router;
