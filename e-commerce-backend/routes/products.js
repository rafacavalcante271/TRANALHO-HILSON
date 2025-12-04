const express = require('express');
const productController = require('../controllers/productController');
const { validateProduct } = require('../middleware/validation');

const router = express.Router();

router.post('/', validateProduct, productController.create);
router.get('/', productController.getAll);
router.get('/:id', productController.getById);

module.exports = router;