import express from 'express';
import { createRoomType, createRoom, getRoomsByProperty } from './room.controller';
import { protect } from '../../core/middleware/auth.middleware';

const router = express.Router();

// Sabhi rasto (routes) par 'protect' middleware laga diya
router.post('/types', protect, createRoomType); // Category banane ke liye
router.post('/', protect, createRoom); // Kamra banane ke liye
router.get('/:propertyId', protect, getRoomsByProperty); // Hotel ke saare kamre dekhne ke liye

export default router;