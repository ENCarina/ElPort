import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Staff) {
    await db.Staff.bulkCreate([
      { "id": 1, "name": "Dr. Sarah Jenkins", "email": "sarah.jenkins@klinika.hu", "password": "hashedEmailPassword", "role":"doctor", "specialty": "Cardiology" },
      { "id": 2, "name": "Dr. Mark Thompson", "email": "mark.thompson@klinika.hu", "password": "hashedEmailPassword", "role":"doctor", "specialty": "Neurology" },
      { "id": 3, "name": "Dr. Emily Davis", "email": "emily.davis@klinika.hu", "password": "hashedEmailPassword", "role":"doctor", "specialty": "Dentist" },
      { "id": 4, "name": "Molnár Bea", "email": "beatrix.molnar@klinika.hu", "password": "hashedEmailPassword", "role": "admin" }
    ]); 

  }else {
    await QueryInterface.bulkInsert('staff', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('staff');
}

export { up, down }
