import { updateImageUrl } from '../../../utils/image_url';
import { Coupon } from '../coupon/coupon.model';

const exclusiveDeals = async () => {
  const coupons = await Coupon.find({});
  const updatedResult = coupons.map((coupon: any) => {
    return {
      ...coupon.toObject(),
      image: updateImageUrl(coupon.image).replace(/\\/g, '/'),
    };
  });

  return updatedResult;
};

export const ExclusiveDealsService = { exclusiveDeals };
