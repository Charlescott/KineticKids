const { Testimonial } = require('../models');
exports.getTestimonials = async (req, res) => {
  try { const testimonials = await Testimonial.findAll({ where: { isActive: true }, order: [['createdAt', 'DESC']] }); res.json({ success: true, data: testimonials }); }
  catch (error) { console.error('Error fetching testimonials:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};
