const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const cc = require('../controllers/contactController');
const v = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
];
router.post('/', v, cc.createContact);
router.get('/', cc.getContacts);
router.patch('/:id/read', cc.markAsRead);
module.exports = router;
