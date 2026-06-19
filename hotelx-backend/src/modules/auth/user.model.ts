import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  fullName?: string;
  email: string;
  password?: string;
  role: 'admin' | 'manager' | 'user';
  clearanceToken?: string;
  createdAt: Date;
}

const userSchema = new Schema<IUser>({
  fullName: { type: String, default: 'New Operator' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'manager', 'user'], 
    default: 'user' 
  },
  clearanceToken: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

export const User = model<IUser>('User', userSchema);