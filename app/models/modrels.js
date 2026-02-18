import User from './user.js';
import sequelize from '../database/database.js'
import Staff from './staff.js';
import Slot from './slot.js';
import Booking from './booking.js';
import Consultation from './consultation.js';

const db = {};
db.sequelize = sequelize;
db.User = User;
db.Staff = Staff;
db.Slot = Slot;
db.Booking = Booking;
db.Consultation = Consultation;

// await sequelize.sync({ alter: true })

// 1. User - Staff (1:1 kapcsolat)
// Egy User lehet Staff (ha orvos/admin), de egy Staff rekordhoz pontosan egy User tartozik.
db.User.hasOne(db.Staff, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Staff.belongsTo(db.User, { foreignKey: 'userId' });

// 2. Staff - Slot (1:N kapcsolat)
db.Staff.hasMany(db.Slot, { foreignKey: 'staffId', onDelete: 'CASCADE' });
db.Slot.belongsTo(db.Staff, { foreignKey: 'staffId' });

// 3. Booking kapcsolatok (M:N jellegű, direktben kezelve)
// egy pácienshez/User ÉS egy orvoshoz kötődik.
db.User.hasMany(db.Booking, { foreignKey: 'patientId', as: 'appointments' });
db.Booking.belongsTo(db.User, { foreignKey: 'patientId', as: 'patient' });

db.Staff.hasMany(db.Booking, { foreignKey: 'staffId' });
db.Booking.belongsTo(db.Staff, { foreignKey: 'staffId' });

// 4. Slot - Booking (Opcionális, ha a foglalás fix slotot foglal el)
db.Slot.hasOne(db.Booking, { foreignKey: 'slotId' });
db.Booking.belongsTo(db.Slot, { foreignKey: 'slotId' });

//5. STAFF - CONSULTATION (M:N kapcsolat) egy orvos milyen típusú konzultációkat tart, egy szolg több orvos is tarthat
db.Staff.belongsToMany(db.Consultation, { through: 'staff_consultation', foreignKey: 'staffId' });
db.Consultation.belongsToMany(db.Staff, { through: 'staff_consultation', foreignKey: 'consultationId' });

export default db;
