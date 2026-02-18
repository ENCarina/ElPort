import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Slot = sequelize.define('slots', {
    name: { type: DataTypes.STRING,  allowNull: false  },
    staffId: { type: DataTypes.INTEGER,  allowNull: false  },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    startTime: { type: DataTypes.DATE, allowNull: false },
    endTime: { type: DataTypes.DATE, allowNull: true },
}, {
    timestamps: true,
    freezeTableName: true
})

export default Slot
