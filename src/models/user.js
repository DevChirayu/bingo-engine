import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const User = sequelize.define('user', {
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  password_hash: { type: DataTypes.TEXT, allowNull: false },
  is_bot: { type: DataTypes.BOOLEAN, defaultValue: false },
  skill_level: { type: DataTypes.INTEGER, defaultValue: 1 },
  wallet_balance: { type: DataTypes.DECIMAL(12,2), defaultValue: 0 }
}, {
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});