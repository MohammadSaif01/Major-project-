import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  name: { type: String, required: true },
  currency: { type: String, required: true, default: 'USD' },
  timezone: { type: String, required: true, default: 'UTC' },
  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String }
  },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true } // Kis user ne ye hotel banaya
}, { timestamps: true });

export const Property = mongoose.model('Property', propertySchema);