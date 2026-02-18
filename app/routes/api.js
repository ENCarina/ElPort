import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import StaffController from '../controllers/staffController.js';
import BookingController from '../controllers/bookingController.js';
import SlotController from '../controllers/slotController.js';
import ConsultationController from '../controllers/consultationController.js';
import { isAdmin } from '../middleware/authjwt.js';

// --- AUTH ---
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)

// --- USERS ---
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

// --- CONSULTATIONS ---
router.get('/consultations', ConsultationController.index); 
router.post('/consultations', [verifyToken, isAdmin], ConsultationController.store);
router.get('/consultations/:id', ConsultationController.show);
router.put('/consultations/:id', [verifyToken, isAdmin], ConsultationController.update);
router.delete('/consultations/:id', [verifyToken, isAdmin], ConsultationController.destroy);

// --- STAFF ---
router.get('/staff', StaffController.index);
router.get('/staff/:id', StaffController.show);
router.post('/staff', [verifyToken, isAdmin], StaffController.store); // Csak admin hozhat létre új staff rekordot, mert egy új orvosnak user fiókot is kell létrehozni
router.put('/staff/:id', [verifyToken, isAdmin], StaffController.update);
router.delete('/staff/:id', [verifyToken, isAdmin], StaffController.destroy);

//Card UI HELPER ENDPOINTS ---
router.get('/staff/:id/consultations', StaffController.getDoctorConsultations);
router.get('/staff/:id/slots', SlotController.getAvailableSlots);

// --- BOOKINGS ---
router.get('/bookings', [verifyToken], BookingController.index);
router.get('/bookings/:id', [verifyToken], BookingController.show);
router.post('/bookings', [verifyToken], BookingController.store); // Páciens foglal
router.put('/bookings/:id', [verifyToken], BookingController.update);
router.delete('/bookings/:id', [verifyToken], BookingController.destroy);

// --- SLOTS ---
router.get('/slots', SlotController.index);
router.post('/slots', [verifyToken, isAdmin], SlotController.store);
router.delete('/slots/:id', [verifyToken, isAdmin], SlotController.destroy);


export default router
