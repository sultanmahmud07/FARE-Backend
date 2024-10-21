import { Schema, model } from 'mongoose';
import { IRefundPolicy } from './refund-policy.interface';

const PolicySchema = new Schema<IRefundPolicy>(
  {
    title: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const RefundPolicy = model<IRefundPolicy>('RefundPolicy', PolicySchema);
