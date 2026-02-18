import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {

  if(db.Consultation) {
    await db.Consultation.bulkCreate([
      { name: 'Általános konzultáció', duration: 30, price: 15000, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Kis műtét konzultáció', duration: 45, price: 25000, createdAt: new Date(), updatedAt: new Date() },    
      { name: 'Speciális konzultáció', duration: 60, price: 35000, createdAt: new Date(), updatedAt: new Date()}
    ]);
  }else {
    await QueryInterface.bulkInsert('consultations', null, {});
  }
}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('consultations', null, {} );
}

export { up, down }
