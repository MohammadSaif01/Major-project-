import express from 'express';
import { createReservation, getReservations } from './reservation.controller';
import { protect } from '../../core/middleware/auth.middleware';

const router = express.Router();

router.post('/', protect, createReservation); // Nayi booking banane ke liye
router.get('/:propertyId', protect, getReservations); // List dekhne ke liye

export default router;