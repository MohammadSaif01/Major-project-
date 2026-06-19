import mongoose from 'mongoose';

const roomTypeSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true }, // Kis hotel ka ye room type hai
  code: { type: String, required: true }, // Short code jaise 'DLX'
  name: { type: String, required: true }, // Jaise 'Deluxe Ocean View'
  basePrice: { type: Number, required: true }, // Ek raat ki keemat
  maxOccupancy: { type: Number, required: true, default: 2 } // Kitne log ruk sakte hain
}, { timestamps: true });

export const RoomType = mongoose.model('RoomType', roomTypeSchema);