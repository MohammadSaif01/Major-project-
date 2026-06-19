import express from 'express';
import { postTransaction, getFolio } from './folio.controller';
import { protect } from '../../core/middleware/auth.middleware';

const router = express.Router();

router.post('/transaction', protect, postTransaction); // Paise add karne ke liye
router.get('/:reservationId', protect, getFolio); // Pura bill dekhne ke liye

export default router;