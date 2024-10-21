import mongoose, { Schema } from 'mongoose';
import { IPolicy } from './room-policy.interface';

const PolicyItemSchema: Schema = new Schema({
  id: { type: Number, required: true },
  item: { type: String, required: true },
});

const PolicySchema: Schema = new Schema({
  _id: { type: String, required: true },
  policy: { type: [PolicyItemSchema], required: true },
});

export const PolicyModel = mongoose.model<IPolicy>('PolicyModel', PolicySchema);
