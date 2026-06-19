import { Response } from 'express';
import { AuthRequest } from '../../core/middleware/auth.middleware';
import { RoomType } from './roomType.model';
import { Room } from './room.model';

// 1. Naya Room Type (Category) banana
export const createRoomType = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId, code, name, basePrice, maxOccupancy } = req.body;
    
    const roomType = await RoomType.create({
      propertyId, code, name, basePrice, maxOccupancy
    });

    res.status(201).json(roomType);
  } catch (error) {
    res.status(500).json({ message: 'Error creating room type' });
  }
};

// 2. Naya Room (Kamra) banana
export const createRoom = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId, roomTypeId, roomNumber, floor } = req.body;

    const room = await Room.create({
      propertyId, roomTypeId, roomNumber, floor
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: 'Error creating room' });
  }
};

// 3. Kisi ek hotel ke saare kamre dekhna
export const getRoomsByProperty = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params; // URL se hotel ki ID nikalenge
    
    // Kamre dhundenge aur sath mein uski category (roomType) ka data bhi fetch karenge
    const rooms = await Room.find({ propertyId }).populate('roomTypeId');
    
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching rooms' });
  }
};