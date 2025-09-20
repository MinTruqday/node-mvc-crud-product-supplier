const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getAll);
router.get('/new', productController.getNew);
router.post('/', productController.create);
router.get('/:id/edit', productController.getEdit);
router.post('/:id/edit', productController.update);
router.post('/:id/delete', productController.delete);

module.exports = router;