const express            = require('express');
const router             = express.Router();
const orderCtrl          = require('../controllers/orderCtrl');
const { protect, restrictTo } = require('../middlewares/auth');

router.use(protect); // Toutes les routes commandes nécessitent une authentification

router.post('/',        orderCtrl.createOrder);
router.get('/myorders', orderCtrl.getMyOrders);
router.get('/:id',      orderCtrl.getOrderById);

// Admin : toutes les commandes
router.get('/', restrictTo('admin'), orderCtrl.getAllOrders);
router.put('/:id/status', restrictTo('admin'), orderCtrl.updateOrderStatus);

module.exports = router;