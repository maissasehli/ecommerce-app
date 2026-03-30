const express    = require('express');
const router     = express.Router();
const authCtrl   = require('../controllers/auth.controller');
const { protect } = require('../middlewares/auth');

router.post('/register', authCtrl.register);
router.post('/login',    authCtrl.login);
router.get('/me',        protect, authCtrl.getMe);

module.exports = router;