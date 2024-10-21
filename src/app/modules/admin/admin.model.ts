import { Schema, model } from 'mongoose';
import bcrypt from 'bcrypt';

import config from '../../../config';
import { AdminModel, IAdmin } from './admin.interface';

const AdminSchema = new Schema<IAdmin, AdminModel>(
  {
    id: {
      type: String,
      required: true,
    },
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
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [8, 'Password must be eight character'],
      select: 0,
    },
    account_id: {
      type: Number,
    },
    image: {
      type: String,
    },
    nid: {
      type: Number,
    },
    marital_status: {
      type: String,
    },
    balance: {
      type: Number,
      default: 0,
    },
    address: {
      type: String,
    },
    age: {
      type: Number,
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
// Check if Admin exists
AdminSchema.statics.isAdminExist = async function (
  email: string,
): Promise<Pick<IAdmin, 'id' | 'password' | 'phone' | 'name'> | null> {
  return await Admin.findOne(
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
AdminSchema.statics.isPasswordMatched = async function (
  givenPassword: string,
  savedPassword: string,
): Promise<boolean> {
  return await bcrypt.compare(givenPassword, savedPassword);
};

// Hash the password
AdminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  this.password = await bcrypt.hash(
    this.password,
    Number(config.bcrypt_salt_rounds),
  );
  next();
});

// Statics
const Admin = model<IAdmin, AdminModel>('Admin', AdminSchema);

export default Admin;
