const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const bc = require('../controllers/bookingController');
const v = [
  body('parentName').trim().notEmpty().withMessage('Parent name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
];
router.post('/', v, bc.createBooking);
router.get('/', bc.getBookings);
router.get('/:id', bc.getBooking);
router.patch('/:id/status', bc.updateBookingStatus);
module.exports = router;
