import { Response } from 'express';
import { AuthRequest } from '../../core/middleware/auth.middleware';
import { Reservation } from './reservation.model';
import { Room } from '../rooms/room.model';

// 1. Nayi Booking Banana
export const createReservation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId, roomId, guestName, guestEmail, guestPhone, checkInDate, checkOutDate, totalAmount } = req.body;

    // Check karte hain ki kya ye kamra in dates ke beech pehle se book toh nahi hai?
    const overlappingReservation = await Reservation.findOne({
      roomId,
      status: { $in: ['RESERVED', 'CHECKED_IN'] }, // Sirf active bookings check karo
      $or: [
        { checkInDate: { $lt: checkOutDate }, checkOutDate: { $gt: checkInDate } }
      ]
    });

    if (overlappingReservation) {
      res.status(400).json({ message: 'Bhai, ye kamra in dates par pehle se book hai!' });
      return;
    }

    // Agar khaali hai toh nayi booking save kar do
    const newReservation = await Reservation.create({
      propertyId, roomId, guestName, guestEmail, guestPhone, checkInDate, checkOutDate, totalAmount
    });

    res.status(201).json(newReservation);
  } catch (error) {
    res.status(500).json({ message: 'Booking banane mein error aayi hai' });
  }
};

// 2. Hotel ki saari bookings dekhna
export const getReservations = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { propertyId } = req.params;
    
    // Bookings dhundho aur sath mein kamre ka number (roomNumber) bhi nikal lo
    const reservations = await Reservation.find({ propertyId }).populate('roomId', 'roomNumber');
    
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Bookings fetch karne mein error aayi hai' });
  }
};