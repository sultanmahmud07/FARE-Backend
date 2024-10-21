/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Schema, model } from 'mongoose';
import { IUser, UserModel } from './user.interface';
import bcrypt from 'bcrypt';
import config from '../../../config';

const UserSchema = new Schema<IUser, UserModel>(
  {
    id: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'user',
    },
    name: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
    },
    phone: {
      type: String,
    },
    googleLogin: {
      type: Boolean,
    },
    password: {
      type: String,
      minlength: [8, 'Password must be eight character'],
      select: false,
    },
    account_id: {
      type: Number,
    },
    verification_code: {
      type: String,
    },
    verified_user: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
    },
    present_address: {
      type: String,
    },
    permanent_address: {
      type: String,
    },
    age: {
      type: Number,
    },
    gender: {
      type: String,
    },
    nid: {
      type: Number,
    },
    marital_status: {
      type: String,
    },
    religion: {
      type: String,
    },
    balance: {
      type: Number,
      default: 0,
    },
    status: {
      type: Boolean,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);

// Create a unique index for phoneNumber field

// Check if User exists
UserSchema.statics.isUserExist = async function (
  email: string,
): Promise<Pick<IUser, 'id' | 'password' | 'phone' | 'name' | '_id'> | null> {
  return await User.findOne(
    { email },
    {
      id: 1,
      email: 1,
      password: 1,
      name: 1,
      phone: 1,
    },
  );
};

// Check password match
UserSchema.statics.isPasswordMatched = async function (
  givenPassword: string,
  savedPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(givenPassword, savedPassword);
};

// check verifacation code match

UserSchema.statics.isVerificationCodeMatched = async function (
  givenVerificationCode: string,
  savedVerificationCode: string,
): Promise<boolean> {
  console.log(
    'verification code..........',
    givenVerificationCode,
    savedVerificationCode,
  );
  return await bcrypt.compare(givenVerificationCode, savedVerificationCode);
};

// Hash the password

// UserSchema.pre('save', async function (next) {
// if (!this.isModified('password')) {
// return next();
// }
//
// this.password = await bcrypt.hash(
// this.password,
// Number(config.bcrypt_salt_rounds),
// );
// next();
// });

// Hash the password and verification code
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password') && !this.isModified('verification_code')) {
    return next();
  }

  if (this.isModified('password')) {
    //@ts-ignore
    this.password = await bcrypt.hash(
      //@ts-ignore
      this.password,
      Number(config.bcrypt_salt_rounds),
    );
  }

  if (this.isModified('verification_code')) {
    // @ts-ignore
    this.verification_code = await bcrypt.hash(
      String(this.verification_code),
      Number(config.bcrypt_salt_rounds),
    );
  }
  next();
});

// Statics
const User = model<IUser, UserModel>('User', UserSchema);
export default User;
