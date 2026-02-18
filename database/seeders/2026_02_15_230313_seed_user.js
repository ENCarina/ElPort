import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  const hashedPassword = await bcrypt.hash('password123', 10);

  if(db.User) {
    await db.User.bulkCreate([
      { "id": 1, "name": "Dr. Sarah Jenkins", "email": "sarah.jenkins@klinika.hu", "password": "hashedPassword", "role":"doctor","createdAt": new Date(), "updatedAt": new Date()  },
      { "id": 2, "name": "Dr. Mark Thompson", "email": "mark.thompson@klinika.hu", "password": "hashedPassword", "role":"doctor", "createdAt": new Date(), "updatedAt": new Date()  },
      { "id": 3, "name": "Dr. Emily Davis", "email": "emily.davis@klinika.hu", "password": "hashedPassword", "role":"doctor", "createdAt": new Date(), "updatedAt": new Date() },
      { "id": 4, "name": "Molnár Bea", "email": "beatrix.molnar@klinika.hu", "password": "hashedPassword", "role": "admin", "createdAt": new Date(), "updatedAt": new Date() },
      { "id": 5, "name": 'John Doe', "email": 'john.doe@example.com', "password": hashedPassword, "createdAt": new Date(), "updatedAt": new Date() }   
    ]);
  }else {
    await QueryInterface.bulkInsert('users', users);
  }
}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('users', null, {});
}

export { up, down }
