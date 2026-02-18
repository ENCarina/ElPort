import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('staff_consultations', {
    staffId: {
      type: DataTypes.INTEGER,
      reference:{ model: 'staff', key: 'id' },
      onDelete: 'CASCADE'
    },
    consultationId: {
      type: DataTypes.INTEGER,
      reference:{ model: 'consultations', key: 'id' },
      onDelete: 'CASCADE'
    },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }    
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('staff_consultations');
}

export { up, down }
