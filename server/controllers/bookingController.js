const { Booking } = require('../models');
const { validationResult } = require('express-validator');

exports.createBooking = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const booking = await Booking.create({ parentName: req.body.parentName, email: req.body.email, phone: req.body.phone, childName: req.body.childName, childAge: req.body.childAge, sessionType: req.body.sessionType, concerns: req.body.concerns, message: req.body.message });
    res.status(201).json({ success: true, message: "Booking request submitted successfully! We'll be in touch within 24 hours.", data: booking });
  } catch (error) { console.error('Error creating booking:', error); res.status(500).json({ success: false, message: 'Something went wrong. Please try again or call us directly.' }); }
};

exports.getBookings = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    const where = {}; if (status) where.status = status;
    const { count, rows: bookings } = await Booking.findAndCountAll({ where, order: [['createdAt', 'DESC']], limit: parseInt(limit), offset: parseInt(offset) });
    res.json({ success: true, data: bookings, pagination: { total: count, page: parseInt(page), pages: Math.ceil(count / limit) } });
  } catch (error) { console.error('Error fetching bookings:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};

exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (error) { console.error('Error fetching booking:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    booking.status = req.body.status; await booking.save();
    res.json({ success: true, message: 'Booking status updated', data: booking });
  } catch (error) { console.error('Error updating booking:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};
