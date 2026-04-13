require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const db = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/services', require('./routes/services'));
app.use('/api/testimonials', require('./routes/testimonials'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Kinetic Kids API is running', timestamp: new Date().toISOString() }));

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => res.sendFile(path.join(__dirname, '../client/dist/index.html')));
}

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message });
});

async function start() {
  try {
    await db.sequelize.authenticate();
    console.log('PostgreSQL connected successfully.');
    await db.sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('Database models synced.');
  } catch (error) {
    console.log('Starting server without database connection...');
  }
  app.listen(PORT, () => { console.log(`\n  Kinetic Kids API Server\n  Port: ${PORT}\n  API: http://localhost:${PORT}/api\n`); });
}

start();
