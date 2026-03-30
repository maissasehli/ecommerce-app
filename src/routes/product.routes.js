const express            = require('express');
const router             = express.Router();
const productCtrl        = require('../controllers/productCtrl');
const { protect, restrictTo } = require('../middlewares/auth');

router.get('/',     productCtrl.getAllProducts);
router.get('/:id',  productCtrl.getProductById);

// Routes protégées — admin seulement
router.post('/',       protect, restrictTo('admin'), productCtrl.createProduct);
router.put('/:id',     protect, restrictTo('admin'), productCtrl.updateProduct);
router.delete('/:id',  protect, restrictTo('admin'), productCtrl.deleteProduct);

module.exports = router;