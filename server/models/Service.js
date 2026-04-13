module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Service', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    shortDescription: { type: DataTypes.STRING, field: 'short_description' },
    description: { type: DataTypes.TEXT },
    duration: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2) },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true, field: 'is_active' },
    sortOrder: { type: DataTypes.INTEGER, defaultValue: 0, field: 'sort_order' },
  }, { tableName: 'services', underscored: true, timestamps: true });
};
