import { Schema, model } from 'mongoose';
import { ILocation } from './location.interface';

const LocationSchema = new Schema<ILocation>(
  {
    id: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      required: true,
    },
    parent: {
      type: String,
    },
    parent_id: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

const Location = model('Location', LocationSchema);

export default Location;
