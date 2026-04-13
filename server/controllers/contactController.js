const { Contact } = require('../models');
const { validationResult } = require('express-validator');

exports.createContact = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const contact = await Contact.create({ name: req.body.name, email: req.body.email, phone: req.body.phone, subject: req.body.subject, message: req.body.message });
    res.status(201).json({ success: true, message: "Message sent successfully! We'll get back to you soon.", data: contact });
  } catch (error) { console.error('Error creating contact:', error); res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' }); }
};

exports.getContacts = async (req, res) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const where = {}; if (isRead !== undefined) where.isRead = isRead === 'true';
    const { count, rows: contacts } = await Contact.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: parseInt(limit), offset: parseInt(offset) });
    res.json({ success: true, data: contacts, pagination: { total: count, page: parseInt(page), pages: Math.ceil(count / limit) } });
  } catch (error) { console.error('Error fetching contacts:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};

exports.markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' });
    contact.isRead = true; await contact.save();
    res.json({ success: true, data: contact });
  } catch (error) { console.error('Error updating contact:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};
