import { Schema, model, Document } from 'mongoose';

export interface IGuestStay extends Document {
  userId: Schema.Types.ObjectId;
  assignedHotel: string;
  roomNumber: string;
  nfcKeyActive: boolean;
  walletBalance: number;
  loyaltyPoints: number;
  checkoutDate: Date;
}

const guestStaySchema = new Schema<IGuestStay>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  assignedHotel: { type: String, required: true },
  roomNumber: { type: String, required: true },
  nfcKeyActive: { type: Boolean, default: true },
  walletBalance: { type: Number, default: 0 },
  loyaltyPoints: { type: Number, default: 0 },
  checkoutDate: { type: Date, required: true }
});

export const GuestStay = model<IGuestStay>('GuestStay', guestStaySchema);