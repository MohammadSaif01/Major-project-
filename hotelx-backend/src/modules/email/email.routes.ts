import { Router, Request, Response } from 'express';
import nodemailer from 'nodemailer';

const router = Router();

router.post('/send-invoice', async (req: Request, res: Response) => {
  try {
    const { guestEmail, guestName, roomNumber, totalAmount } = req.body;

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return res.status(500).json({ success: false, message: 'Email credentials missing in .env' });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"HotelX AI Console" <${process.env.EMAIL_USER}>`,
      to: guestEmail,
      subject: `Your Stay Folio & E-Receipt - HotelX`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #090d16; color: #ffffff; padding: 30px; border-radius: 12px; border: 1px solid #374151;">
          <h2 style="color: #fbbf24; text-align: center;">HotelX Luxury OS</h2>
          <p>Dear <strong>${guestName}</strong>,</p>
          <p>Thank you for choosing HotelX. We hope you enjoyed your stay in <strong>${roomNumber}</strong>.</p>
          <div style="background: #1f2937; padding: 20px; border-radius: 8px; margin: 25px 0; border-left: 4px solid #10b981;">
            <h3 style="margin-top: 0; color: #10b981;">Payment Verified</h3>
            <p style="margin: 0;">Total Amount Settled: <strong>${totalAmount}</strong></p>
          </div>
          <p>Your digital folio has been securely closed.</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Invoice emailed successfully!' });
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
});

export default router;