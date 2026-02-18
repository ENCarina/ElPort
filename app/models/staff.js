import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Staff = sequelize.define('staff', {
    userId: { type: DataTypes.INTEGER, allowNull: false, unique: true, references: { model: 'users', key: 'id' } },
    specialty: { type: DataTypes.STRING,  allowNull: true },
    bio:{type: DataTypes.TEXT},
    isAvailable:{type: DataTypes.BOOLEAN,allowNull: false, defaultValue: true},
    image:{type: DataTypes.STRING, allowNull: true},
}, {
    timestamps: true,
    freezeTableName: true
})

export default Staff
