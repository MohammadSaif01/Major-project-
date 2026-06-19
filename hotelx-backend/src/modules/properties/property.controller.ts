import { Response } from 'express';
import { AuthRequest } from '../../core/middleware/auth.middleware';
import { Property } from './property.model';

// 1. Naya Hotel Create Karna
export const createProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, currency, timezone, address } = req.body;

    const property = await Property.create({
      name,
      currency,
      timezone,
      address,
      ownerId: req.user._id // Login kiye hue user ki ID yaha automatic save ho jayegi
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: 'Error creating property' });
  }
};

// 2. Apne saare Hotels dekhna
export const getMyProperties = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const properties = await Property.find({ ownerId: req.user._id });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching properties' });
  }
};