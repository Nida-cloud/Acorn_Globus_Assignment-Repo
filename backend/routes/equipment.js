const express = require('express');
const router = express.Router();

const equipmentController = require('../controllers/equipmentController');

router.get('/', equipmentController.getAllEquipment);

router.post('/admin',
    equipmentController.createEquipment
);

router.put('/admin/:id',
    equipmentController.updateEquipment
);

router.delete('/admin/:id',
    equipmentController.deleteEquipment
);

module.exports = router;
