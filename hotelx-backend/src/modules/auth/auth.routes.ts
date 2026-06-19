import { Router, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from './user.model';

const router = Router();

// HARDCODED TESTING PAIRS FOR SYSTEM DEMO
const DEMO_CREDENTIALS: any = {
  "admin@hotelx.ai": { password: "saif@2026", role: "admin", name: "Mohammad Saif", token: "HX-ADMIN-SAIF-2026-X" },
  "manager@hotelx.ai": { password: "staff@2026", role: "manager", name: "Operations Manager", token: "HX-MANAGER-CLEARANCE-O" },
  "user@hotelx.ai": { password: "user@2026", role: "user", name: "Premium Guest", token: "HX-GUEST-SESSION-TOKEN" }
};

// 🔓 SIGN-IN ENDPOINT
router.post('/login', async (req: any, res: any) => {
  const { email, password, role } = req.body;

  try {
    // Demo account matching logic for high-fidelity presentation
    const account = DEMO_CREDENTIALS[email];
    
    if (!account || account.password !== password || account.role !== role) {
      return res.status(400).json({ success: false, message: "Invalid configuration tokens or credentials." });
    }

    // Generate JWT Web Token signed with our secret
    const sessionToken = jwt.sign(
      { id: email, role: account.role, email: email },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    );

    return res.json({
      success: true,
      message: `Authentication approved for context: ${account.name}`,
      token: sessionToken,
      clearanceToken: account.token,
      role: account.role,
      user: { name: account.name, email: email }
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server telemetry mesh fault." });
  }
});

export default router;