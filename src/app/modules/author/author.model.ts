import { Schema, model } from 'mongoose';
import { AuthorModel, IAuthor } from './author.interface';
import bcrypt from 'bcrypt';

import config from '../../../config';
const AuthorSchema = new Schema<IAuthor>(
  {
    id: {
      type: String,
      required: true,
    },
    // role: {
    //   type: String,
    //   default: 'author',
    // },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [8, 'Password must be eight character'],
      select: 0,
    },
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    // hotelId:{
    // type:String
    // },
    gender: {
      type: String,
    },
    address: {
      type: String,
    },
    image: {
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

// Check if User exists
AuthorSchema.statics.isAuthorExist = async function (
  email: string,
): Promise<Pick<
  IAuthor,
  'id' | 'password' | 'phone' | 'name' | 'hotel_id'
> | null> {
  return await Author.findOne(
    { email },
    {
      id: 1,
      email: 1,
      password: 1,
      name: 1,
      phone: 1,
      hotel_id: 1,
      hotelId: 1,
    },
  );
};

// Check password match
AuthorSchema.statics.isPasswordMatched = async function (
  givenPassword: string,
  savedPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(givenPassword, savedPassword);
};

// Hash the password
AuthorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  this.password = await bcrypt.hash(
    this.password,
    Number(config.bcrypt_salt_rounds),
  );
  next();
});
export const Author = model<IAuthor, AuthorModel>('Author', AuthorSchema);
