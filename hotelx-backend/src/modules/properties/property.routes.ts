import express from 'express';
import { createProperty, getMyProperties } from './property.controller';
import { protect } from '../../core/middleware/auth.middleware';

const router = express.Router();

// 'protect' lagane ka matlab hai ki sirf login kiye hue users hi in links ko use kar sakte hain
router.route('/')
  .post(protect, createProperty)
  .get(protect, getMyProperties);

export default router;