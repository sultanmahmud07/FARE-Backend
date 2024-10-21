import { Schema, model } from 'mongoose';
import { IService } from './extra-service.interface';

const serviceSchema = new Schema<IService>(
  {
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const ExtraService = model('ExtraService', serviceSchema);
