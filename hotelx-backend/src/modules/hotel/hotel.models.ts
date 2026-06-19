import mongoose, { Schema, Document } from 'mongoose';

// 🛏️ 1. Room Schema
export interface IRoom extends Document {
  roomNumber: string;
  type: 'Deluxe' | 'Suite' | 'Standard';
  pricePerNight: number;
  status: 'Available' | 'Occupied' | 'Maintenance';
}

const RoomSchema: Schema = new Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, enum: ['Deluxe', 'Suite', 'Standard'], required: true },
  pricePerNight: { type: Number, required: true },
  status: { type: String, enum: ['Available', 'Occupied', 'Maintenance'], default: 'Available' }
});

// 📅 2. Booking Schema
export interface IBooking extends Document {
  guestId: mongoose.Types.ObjectId;
  roomNumber: string;
  checkInDate: Date;
  checkOutDate: Date;
  totalAmount: number;
  status: 'Booked' | 'CheckedIn' | 'CheckedOut' | 'Cancelled';
}

const BookingSchema: Schema = new Schema({
  guestId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  roomNumber: { type: String, required: true },
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Booked', 'CheckedIn', 'CheckedOut', 'Cancelled'], default: 'Booked' }
});

export const Room = mongoose.model<IRoom>('Room', RoomSchema);
export const Booking = mongoose.model<IBooking>('Booking', BookingSchema);