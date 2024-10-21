import { Schema, model } from 'mongoose';
import { IPromotion } from './promotion.interface';

const AdminPromotionSchema = new Schema<IPromotion>({
  hotel_id: {
    type: Schema.Types.ObjectId,
    ref: 'Hotel',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  side: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  created_for: {
    type: String,
    default: 'admin',
  },
  status: {
    type: Boolean,
    default: true,
  },
  // created_by: {
  //   type: Schema.Types.ObjectId,
  //   ref: 'Author',
  //   required: true,
  // },
});
const PartnerPromotionSchema = new Schema<IPromotion>(
  {
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    side: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
    // created_by: {
    //   type: Schema.Types.ObjectId,
    //   ref: 'Admin',
    //   required: true,
    // },
    created_for: {
      type: String,
      default: 'partner',
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const AdminPromotion = model<IPromotion>(
  'AdminPromotion',
  AdminPromotionSchema,
);
export const PartnerPromotion = model<IPromotion>(
  'PartnerPromotion',
  PartnerPromotionSchema,
);
