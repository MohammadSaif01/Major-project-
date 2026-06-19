import express from 'express';
import cors from 'cors';
import { connectDB } from './config/database'; // 🔌 1. Connection logic import kiya
import authRoutes from './modules/auth/auth.routes';
import dashboardRoutes from './modules/properties/dashboard.routes'; 
import aiRoutes from './modules/ai/ai.routes';
import staffRoutes from './modules/staff/staff.routes';

// 💳 NAYE ROUTES IMPORT KIYE (Email & Payment)
import emailRoutes from './modules/email/email.routes';
import paymentRoutes from './modules/payment/payment.routes';

const app = express();

// 🔌 2. Database connection function ko call kiya
connectDB();

app.use(cors({
  origin: 'http://localhost:5173', // explicitly client port allow kiya
  credentials: true
}));
app.use(express.json());

// 📡 Registered Micro-Services API Routes Gateways
app.use('/api/staff', staffRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes); 

// 💳 NAYE ROUTES KO APP SE JODA
app.use('/api/email', emailRoutes);     
app.use('/api/payment', paymentRoutes); 

export default app;