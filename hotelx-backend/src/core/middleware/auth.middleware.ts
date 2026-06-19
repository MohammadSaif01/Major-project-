import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// Express Request Object ko extend kar rahe hain taaki usme user inject kar sakein
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: 'admin' | 'manager' | 'user';
    email: string;
  };
}

// 🛡️ TOKEN VERIFICATION MIDDLEWARE
export const verifyToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: "Access Denied: Token missing or malformed." });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as any;
    req.user = {
      id: decoded.id,
      role: decoded.role,
      email: decoded.email
    };
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: "Session Expired: Invalid security token." });
  }
};

// 🎛️ ROLE CLEARANCE CHECKER MIDDLEWARE
export const checkClearance = (allowedRoles: ('admin' | 'manager' | 'user')[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden: Mismatch in access clearance level. Required: [${allowedRoles.join(', ')}]` 
      });
    }
    next();
  };
};