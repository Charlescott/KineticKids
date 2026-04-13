const { Sequelize } = require('sequelize');
const config = require('../config/database.js');
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];
const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
  host: dbConfig.host, port: dbConfig.port, dialect: dbConfig.dialect, logging: dbConfig.logging,
  pool: dbConfig.pool || { max: 5, min: 0, acquire: 30000, idle: 10000 },
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.Booking = require('./Booking')(sequelize, Sequelize);
db.Contact = require('./Contact')(sequelize, Sequelize);
db.Service = require('./Service')(sequelize, Sequelize);
db.Testimonial = require('./Testimonial')(sequelize, Sequelize);
module.exports = db;
