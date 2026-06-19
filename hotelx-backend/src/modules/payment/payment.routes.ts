import { Router, Request, Response } from 'express';
import Razorpay from 'razorpay';

const router = Router();

router.post('/create-order', async (req: Request, res: Response) => {
  try {
    const { amount } = req.body;

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(500).json({ success: false, message: 'Razorpay keys missing!' });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const options = {
      amount: amount * 100, 
      currency: 'INR',
      receipt: `receipt_${Math.floor(Math.random() * 10000)}`,
      payment_capture: 1
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Payment Gateway Error:", error);
    res.status(500).json({ success: false, message: 'Failed to create Razorpay order' });
  }
});

export default router;