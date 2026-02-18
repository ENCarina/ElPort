import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  const slots= [
    // Dr. Sarah Jenkins (staffId: 1)
    { staffId: 1, startTime: '08:00', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 1, startTime: '08:30', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 1, startTime: '09:00', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 1, startTime: '09:30', is_active: true, createdAt: new Date(), updatedAt: new Date() },

    // Dr. Mark Thompson (staffId: 2)
    { staffId: 2, startTime: '10:00', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 2, startTime: '10:30', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 2, startTime: '11:00', is_active: true, createdAt: new Date(), updatedAt: new Date() },

    // Dr. Emily Davis (staffId: 3)
    { staffId: 3, startTime: '13:00', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 3, startTime: '13:30', is_active: true, createdAt: new Date(), updatedAt: new Date() },
    { staffId: 3, startTime: '14:00', is_active: true, createdAt: new Date(), updatedAt: new Date() }
  ];

  if(db.Slot) {
    await db.Slot.bulkCreate(slots); 
  }else {
    await QueryInterface.bulkInsert('slots', slots);
  }
}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('slots', null, {} );
}

export { up, down }
