import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  folioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folio', required: true }, // Ye kharcha kis bill mein jodna hai
  type: { type: String, enum: ['CHARGE', 'PAYMENT', 'REFUND'], required: true }, // Kharcha hai ya payment
  category: { type: String, enum: ['ROOM_RATE', 'RESTAURANT', 'TAX', 'ADVANCE'], required: true },
  description: { type: String, required: true }, // Jaise: "1 Raat ka rent" ya "2 Coffee"
  amount: { type: Number, required: true }, // Positive amount for Charge, Negative for Payment
  postedAt: { type: Date, default: Date.now }
});

export const Transaction = mongoose.model('Transaction', transactionSchema);