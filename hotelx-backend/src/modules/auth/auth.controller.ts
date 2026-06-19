import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from './user.model';

// Generate JWT Token function (Safer version)
const generateToken = (id: string, role: string) => {
  // Agar .env file load nahi hui, toh system crash nahi hoga
  const secret = process.env.JWT_SECRET || 'fallback_secret_key_2026';
  return jwt.sign({ id, role }, secret, { expiresIn: '1d' });
};

export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check karte hain user pehle se hai ya nahi
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400).json({ message: 'User pehle se exist karta hai!' });
      return;
    }

    // Naya user banate hain
    const user = await User.create({ name, email, password, role });
    
    res.status(201).json({
      _id: user.id, 
      name: user.name, 
      email: user.email, 
      role: user.role,
      token: generateToken(user.id, user.role)
    });
  } catch (error: any) {
    // Yahan Asli Error Terminal aur Thunder Client dono mein print hoga
    console.error("🔴 ASLI ERROR YAHAN HAI --->", error); 
    res.status(500).json({ 
      message: 'Server error during registration', 
      errorDetails: error.message // Ye Thunder client mein asli wajah batayega!
    });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    // @ts-ignore - Ignore TS error for matchPassword method for now
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user.id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        token: generateToken(user.id, user.role)
      });
    } else {
      res.status(401).json({ message: 'Email ya Password galat hai' });
    }
  } catch (error: any) {
    console.error("🔴 LOGIN ERROR --->", error);
    res.status(500).json({ 
      message: 'Server error during login',
      errorDetails: error.message
    });
  }
};