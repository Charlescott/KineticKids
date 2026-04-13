const { Service } = require('../models');
exports.getServices = async (req, res) => {
  try { const services = await Service.findAll({ where: { isActive: true }, order: [['sortOrder', 'ASC']] }); res.json({ success: true, data: services }); }
  catch (error) { console.error('Error fetching services:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};
exports.getServiceBySlug = async (req, res) => {
  try { const service = await Service.findOne({ where: { slug: req.params.slug, isActive: true } }); if (!service) return res.status(404).json({ success: false, message: 'Service not found' }); res.json({ success: true, data: service }); }
  catch (error) { console.error('Error fetching service:', error); res.status(500).json({ success: false, message: 'Server error' }); }
};
