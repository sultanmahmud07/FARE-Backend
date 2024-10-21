import { Schema, model } from 'mongoose';

const AdditionalRequestSchema = new Schema(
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

export const AdditionalRequest = model(
  'AdditionalRequest',
  AdditionalRequestSchema,
);
