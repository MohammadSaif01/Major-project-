import mongoose from 'mongoose';

const folioSchema = new mongoose.Schema({
  reservationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Reservation', required: true, unique: true }, // Kis booking ka bill hai
  status: { type: String, enum: ['OPEN', 'CLOSED'], default: 'OPEN' }, // Bill open hai ya close ho gaya (check-out)
  balance: { type: Number, default: 0 } // Bacha hua amount (Agar 0 hai tabhi check-out allow karenge)
}, { timestamps: true });

export const Folio = mongoose.model('Folio', folioSchema);