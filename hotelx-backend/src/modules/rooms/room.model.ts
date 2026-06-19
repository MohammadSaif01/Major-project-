import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
  roomTypeId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoomType', required: true }, // Ye kamra kis type ka hai
  roomNumber: { type: String, required: true }, // Kamra number jaise '101'
  floor: { type: String }, // Kaunsi manzil par hai
  housekeepingStatus: { 
    type: String, 
    enum: ['CLEAN', 'DIRTY', 'OUT_OF_ORDER'], 
    default: 'CLEAN' 
  }
}, { timestamps: true });

export const Room = mongoose.model('Room', roomSchema);