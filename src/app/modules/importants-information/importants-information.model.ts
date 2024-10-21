import { Schema, model } from 'mongoose';
import {
  IInformation,
  IInformationItem,
} from './importants-information.interface';

const InformationSchema = new Schema<IInformation>(
  {
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    information_title: {
      type: String,
      required: true,
    },
    information_items: [
      {
        title: {
          type: String,
        },
      },
    ],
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

const InformationItemSchema = new Schema<IInformationItem>(
  {
    information_id: {
      type: Schema.Types.ObjectId,
      ref: 'Information',
    },
    title: {
      type: String,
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
export const Information = model<IInformation>(
  'Information',
  InformationSchema,
);
export const InformationItem = model<IInformationItem>(
  'InformationItem',
  InformationItemSchema,
);
