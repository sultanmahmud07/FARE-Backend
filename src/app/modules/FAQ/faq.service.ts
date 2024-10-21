/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */

import ApiError from '../../../errors/ApiError';

import { IFaq } from './faq.interface';
import { Faq } from './faq.model';
//!DONE
const insertIntoDB = async (payload: IFaq) => {
  return await Faq.create(payload);
};

//!
const faqs = async (id: any) => {
  const result = await Faq.find({ hotel: id });

  return result;
};
//!
const updateFaq = async (
  id: string,
  payload: Partial<IFaq>,
): Promise<IFaq | null> => {
  const isExists = await Faq.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Faq Not FOund');
  }
  const { ...faqData } = payload;

  const result = await Faq.findOneAndUpdate({ _id: id }, faqData, {
    new: true,
  });
  return result;
};
//!
const deleteFaq = async (id: string) => {
  const isExists = await Faq.findById(id);
  if (!isExists) {
    throw new ApiError(404, 'Faq Not FOund');
  }
  const result = await Faq.findByIdAndDelete(id);
  return result;
};

export const FaqService = {
  insertIntoDB,
  faqs,
  updateFaq,
  deleteFaq,
};
