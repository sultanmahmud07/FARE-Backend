import ApiError from '../../../errors/ApiError';

export const applyDiscount = (
  totalPrice: number,
  discount: number,
  discountValue: string,
): number => {
  if (discountValue === 'percent') {
    const discountAmount = (discount / 100) * totalPrice;
    return totalPrice - discountAmount;
  } else if (discountValue === 'fixed') {
    return Math.max(0, totalPrice - discount);
  } else {
    throw new ApiError(400, 'Invalid discount value');
  }
};
export function calculateAlternativeRoomPrice(roomDetail: any): number {
  return Number(roomDetail.roomPrice) || 0;
}
