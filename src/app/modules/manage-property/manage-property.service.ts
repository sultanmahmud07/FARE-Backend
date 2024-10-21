import ApiError from '../../../errors/ApiError';
import { GenerateAuthorId } from '../../../utils/generateId';
import { IAuthor } from '../author/author.interface';
import { Author } from '../author/author.model';
import { Blog } from '../bloog/blog.model';
import { Booking } from '../bookings/bookings.model';
import { Coupon } from '../coupon/coupon.model';
import { Hotel } from '../hotel/hotel.model';
import { AdminPromotion, PartnerPromotion } from '../promotion/promotion.model';
import { Room } from '../room/room.model';
//!
const getHotelBySlag = async (slag: string) => {
  const isExists = await Hotel.findOne({ slag });
  if (!isExists) {
    throw new ApiError(404, 'Hotel not found');
  }
  return isExists;
};
//!
const getRoomByHotelId = async (id: string) => {
  const isExist = await Room.find({ hotel_id: id });
  return isExist;
};
//!
const getAuthorByHotelId = async (id: string) => {
  const isExist = await Author.find({ hotel_id: id });
  if (!isExist) {
    throw new ApiError(404, 'Author not found');
  }
  return isExist;
};
//!
const bookingsOnThisHotel = async (id: string) => {
  const isExist = await Booking.find({ hotel_id: id });
  return isExist;
};
//!
const guestsOnThisHotel = async (id: string) => {
  const isExist = await Booking.find({ hotel_id: id }).populate('user');
  const guests = isExist?.map(user => user?.user);
  return guests;
};
//!
const adminAdvertisements = async (id: string) => {
  const isExist = await AdminPromotion.find({ hotel_id: id });
  return isExist;
};
//!
const partnerAdvertisements = async (id: string) => {
  const isExist = await PartnerPromotion.find({ hotel_id: id });
  return isExist;
};
//!
const coupons = async (id: string) => {
  const isExist = await Coupon.find({ hotel_id: id });
  return isExist;
};
//!
const blogs = async (id: string) => {
  const isExist = await Blog.find({ hotel_id: id });
  return isExist;
};
//!
const addAuthor = async (payload: IAuthor) => {
  const isExists = await Author.findOne({ email: payload.email });
  if (isExists) {
    throw new ApiError(400, 'Author or email already exist');
  }
  const authorId = GenerateAuthorId();
  const result = (await Author.create({ ...payload, id: authorId })).populate(
    'hotel_id',
  );
  return result;
};
export const ManagePropertyService = {
  getHotelBySlag,
  getRoomByHotelId,
  getAuthorByHotelId,
  bookingsOnThisHotel,
  guestsOnThisHotel,
  adminAdvertisements,
  partnerAdvertisements,
  coupons,
  blogs,
  addAuthor,
};
