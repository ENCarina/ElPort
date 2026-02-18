import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Booking = sequelize.define('bookings', {
    name: { type: DataTypes.STRING,  allowNull: false  },
    staffId: { type: DataTypes.INTEGER,  allowNull: false  },
    consultationId: { type: DataTypes.INTEGER,  allowNull: false  },
    startTime: { type: DataTypes.DATE, allowNull: false },
    endTime: { type: DataTypes.DATE, allowNull: true }, // A foglalás vége, lehet null, amíg a foglalás aktív   
    status: { type: DataTypes.ENUM('Pending', 'Confirmed', 'Cancelled', 'Completed'), 
    allowNull: false, defaultValue: 'Pending'},
    isPublic: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    notes: {type: DataTypes.TEXT},
}, {
    timestamps: true,
    freezeTableName: true
})

export default Booking
