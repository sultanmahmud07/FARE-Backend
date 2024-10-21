import { IAdminOffer } from './admin-offer.interface';

const insertIntoDB = async (payload: IAdminOffer): Promise<IAdminOffer> => {
  return payload;
};
export const AdminOfferService = {
  insertIntoDB,
};
