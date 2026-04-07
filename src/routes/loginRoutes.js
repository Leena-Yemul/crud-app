const express = require('express');  // Imports Express.
const router = express.Router();//Creates a router object to define routes separately.
const loginController = require('../controller/loginController');


router.post('/',loginController.login);

module.exports = router;