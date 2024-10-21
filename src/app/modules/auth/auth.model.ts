import { Schema, model } from 'mongoose';
import { ISocialAuth } from './auth.interface';

const SocialSchema = new Schema<ISocialAuth>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

const SocialLogin = model<ISocialAuth>('Social', SocialSchema);

export default SocialLogin;
