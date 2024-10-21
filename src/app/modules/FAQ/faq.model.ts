import { Schema, model } from 'mongoose';
import { IFaq } from './faq.interface';

const FaqSchema = new Schema<IFaq>(
  {
    answer_1: {
      type: String,
    },
    hotel: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
      required: true,
    },
    answer_2: {
      type: String,
    },
    answer_3: {
      type: String,
    },

    answer_4: {
      type: String,
    },
    answer_5: {
      type: String,
    },
    answer_6: {
      type: String,
    },
    answer_7: {
      type: String,
    },
    answer_8: {
      type: String,
    },
    answer_9: {
      type: String,
    },
    answer_10: {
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
export const Faq = model<IFaq>('Faq', FaqSchema);
