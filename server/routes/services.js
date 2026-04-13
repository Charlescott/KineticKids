const express = require('express');
const router = express.Router();
const sc = require('../controllers/serviceController');
router.get('/', sc.getServices);
router.get('/:slug', sc.getServiceBySlug);
module.exports = router;
