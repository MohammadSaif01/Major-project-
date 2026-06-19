import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true }, // Kaunsa kamra book hua
  
  // Guest ki details
  guestName: { type: String, required: true },
  guestEmail: { type: String },
  guestPhone: { type: String, required: true },
  
  // Dates
  checkInDate: { type: Date, required: true },
  checkOutDate: { type: Date, required: true },
  
  // Booking ka status
  status: { 
    type: String, 
    enum: ['RESERVED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED'], 
    default: 'RESERVED' 
  },
  
  totalAmount: { type: Number, required: true } // Total kitne paise hue
}, { timestamps: true });

export const Reservation = mongoose.model('Reservation', reservationSchema);