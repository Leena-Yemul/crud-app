const express = require('express');  // Imports Express.
const router = express.Router();//Creates a router object to define routes separately.
const regController = require('../controller/regController');


router.post('/add',regController.addReg);
router.get('/get-data/:id',regController.getReg);
router.put('/update-reg/:id',regController.updateReg);
router.delete('/delete/:id',regController.deleteReg);

module.exports = router;