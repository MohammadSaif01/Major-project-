import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';

const router = Router();

// 1. Staff Mongoose Schema & Model
const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String, required: true },
  status: { type: String, default: 'Active' }
});

// Avoid model overwrite errors in development
const Staff = mongoose.models.Staff || mongoose.model('Staff', staffSchema);

// 2. GET API: Saare staff members ko fetch karna
router.get('/all', async (req: Request, res: Response) => {
  try {
    const staff = await Staff.find().sort({ _id: -1 });
    res.status(200).json({ success: true, staff });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// 3. POST API: Naya staff member add karna
router.post('/add', async (req: Request, res: Response) => {
  try {
    const { name, role, location } = req.body;
    const newStaff = new Staff({ name, role, location, status: 'Active' });
    await newStaff.save();
    res.status(201).json({ success: true, message: 'Staff added successfully', staff: newStaff });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to add staff' });
  }
});

// 4. DELETE API: Staff member ko remove (Fire) karna
router.delete('/remove/:id', async (req: Request, res: Response) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Staff access revoked' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to remove staff' });
  }
});

export default router;