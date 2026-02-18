import Slot from '../models/slot.js'
import db from '../models/modrels.js'

const SlotController = {
    async index(req, res) {
        try {
            await SlotController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const slots = await Slot.findAll()
        res.status(200)
        res.json({
            success: true,
            data: slots
        })
    },
    async show(req, res) {
        try {
            await SlotController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const slot = await Slot.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: slot
        })
    },
    async getAvailableSlots(req, res) {
        try {
            const { id } = req.params;
            const { date } = req.query; // pl.2026-02-15

            if (!date) {
            return res.status(400).json({ success: false, message: 'Dátum megadása kötelező!' });
        }

        // 1. Lekérjük az orvos beosztását
        const allSlots = await db.Slot.findAll({
            where: { staffId: id }
        });
        // 2. Lekérjük az adott napra meglevő foglalásokat, amik nem "cancelled" 
        const bookings = await db.Booking.findAll({
            where: {
                staffId: id,
                startTime: {
                    [db.sequelize.Op.startsWith]: date
                },
                status: { [db.sequelize.Op.ne]: 'cancelled' }
            }
        });

        // 3. csak azokat tartjuk meg, amikhez nincs foglalás
        const availableSlots = allSlots.filter(slot => {
            const slotTaken = bookings.some(booking => {
                return booking.slotId === slot.id;
            });
        });

            // logika - összefésüli a kettőt...
            res.status(200).json({
                success: true,
                data: { slots, bookings }
            });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    },
    async store(req, res) {
        try {
            await SlotController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        const slot = await Slot.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: slot
        })
    },
    async update(req, res) {
        try {
            await SlotController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        const recordNumber = await Slot.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const slot = await Slot.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: slot
        })
    },
    async destroy(req, res) {
        try {
            await SlotController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const slot = await Slot.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: slot
        })
    }
}

export default SlotController
