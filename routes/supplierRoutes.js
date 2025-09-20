const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

router.get('/', supplierController.getAll);
router.get('/new', supplierController.getNew);
router.post('/', supplierController.create);
router.get('/:id/edit', supplierController.getEdit);
router.post('/:id/edit', supplierController.update);
router.post('/:id/delete', supplierController.delete);

module.exports = router;