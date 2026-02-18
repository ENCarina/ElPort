import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('bookings', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    slotId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Slots', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
    patientId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' }
      },
    doctorId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Users', key: 'id' }
      },
    type: {
        type: Sequelize.STRING, // e.g., 'kis Műtét', 'konzultáció'
        allowNull: false
      },
      duration: {
        type: Sequelize.INTEGER, // e.g., 60 (minutes)
        allowNull: false
      },
      price: {
        type: Sequelize.DECIMAL(10, 2), // e.g., 300.00
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('confirmed', 'completed', 'cancelled'),
        defaultValue: 'confirmed'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
    await queryInterface.addIndex('Bookings', ['doctorId', 'status']);
  }

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('bookings');
}
export { up, down }
