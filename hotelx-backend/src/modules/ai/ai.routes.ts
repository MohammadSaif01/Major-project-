import { Router, Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = Router();

router.post('/generate-campaign', async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ success: false, message: 'AI Key Missing!' });
    }

    // Initialize Gemini AI
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    // Custom prompt to make it act like a Hotel Marketing Expert
    const aiPrompt = `You are an expert Hotel Marketing AI for a 5-star luxury hotel named HotelX. 
    Write a highly professional, high-converting promotional email based on this request: "${prompt}". 
    Keep it concise, elegant, and ready to send to VIP guests. Avoid placeholders where possible.`;
    
    const result = await model.generateContent(aiPrompt);
    const text = result.response.text();

    return res.status(200).json({ success: true, text });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'AI Generation failed.' });
  }
});

export default router;