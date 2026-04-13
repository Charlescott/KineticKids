const express = require('express');
const router = express.Router();
const tc = require('../controllers/testimonialController');
router.get('/', tc.getTestimonials);
module.exports = router;
