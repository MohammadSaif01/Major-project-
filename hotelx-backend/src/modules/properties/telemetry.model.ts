import { Schema, model, Document } from 'mongoose';

interface ILogStream {
  timestamp: Date;
  logType: string; // Like: 'NODE-REDEPLOY' | 'YIELD-ENGINE'
  message: string;
}

export interface ITelemetry extends Document {
  hotelId: string;
  propertyName: string;
  bookedRooms: number;
  totalRooms: number;
  efficiencyRatio: number;
  apiLatency: string;
  liveLogs: ILogStream[];
}

const telemetrySchema = new Schema<ITelemetry>({
  hotelId: { type: String, required: true, unique: true },
  propertyName: { type: String, required: true },
  bookedRooms: { type: Number, required: true, default: 0 },
  totalRooms: { type: Number, required: true, default: 100 },
  efficiencyRatio: { type: Number, required: true, default: 95.0 },
  apiLatency: { type: String, default: "12.4 ms" },
  liveLogs: [
    {
      timestamp: { type: Date, default: Date.now },
      logType: { type: String, required: true },
      message: { type: String, required: true }
    }
  ]
});

export const Telemetry = model<ITelemetry>('Telemetry', telemetrySchema);