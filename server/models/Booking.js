module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    parentName: { type: DataTypes.STRING, allowNull: false, field: 'parent_name' },
    email: { type: DataTypes.STRING, allowNull: false, validate: { isEmail: true } },
    phone: { type: DataTypes.STRING, allowNull: false },
    childName: { type: DataTypes.STRING, field: 'child_name' },
    childAge: { type: DataTypes.STRING, field: 'child_age' },
    sessionType: { type: DataTypes.ENUM('first-visit','regulation','ready-to-learn','calm-communicate','small-group','open-studio','bundle-speech','bundle-ot'), defaultValue: 'first-visit', field: 'session_type' },
    concerns: { type: DataTypes.TEXT },
    message: { type: DataTypes.TEXT },
    status: { type: DataTypes.ENUM('pending','confirmed','completed','cancelled'), defaultValue: 'pending' },
  }, { tableName: 'bookings', underscored: true, timestamps: true });
};
