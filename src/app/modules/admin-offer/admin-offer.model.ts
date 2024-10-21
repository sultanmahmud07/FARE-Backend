import { Schema, model } from 'mongoose';
import { IAdminOffer } from './admin-offer.interface';

const AdminOfferSchema = new Schema<IAdminOffer>(
  {
    id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    link: {
      type: String,
    },
    description: {
      type: String,
      required: true,
    },
    side: {
      type: String,
    },
    order: {
      type: String,
    },
    status: {
      type: Boolean,
      default: false,
    },
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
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

const AdminOfferModel = model<IAdminOffer>('AdminOffer', AdminOfferSchema);

export default AdminOfferModel;
