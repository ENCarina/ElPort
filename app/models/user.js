import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const User = sequelize.define('user', {
    id: {type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING,  allowNull: false  },
    email: { type: DataTypes.STRING,  allowNull: true , unique: true, validate: { isEmail: true } },
    password: { type: DataTypes.STRING , allowNull: false },
    role:{type: DataTypes.ENUM('admin', 'doctor', 'patient'), allowNull: false, defaultValue:'patient'},
}, {
    //timestamp, hogy lássuk mikor regisztráltak
    timestamps: true
})
export default User
