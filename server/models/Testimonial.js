module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Testimonial', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    quote: { type: DataTypes.TEXT, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    location: { type: DataTypes.STRING },
    rating: { type: DataTypes.INTEGER, defaultValue: 5, validate: { min: 1, max: 5 } },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true, field: 'is_active' },
  }, { tableName: 'testimonials', underscored: true, timestamps: true });
};
