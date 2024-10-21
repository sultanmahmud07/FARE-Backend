/* eslint-disable @typescript-eslint/ban-ts-comment */
import {
  generatePeriodDataWithId,
  generatedLast12MonthData,
} from '../../../utils/analytics.generator';
import { asyncForEach } from '../../../utils/asyncForEach';
import { IBookings } from '../bookings/bookings.interface';
import { Booking } from '../bookings/bookings.model';
import { Hotel } from '../hotel/hotel.model';
import { Room, RoomCategory } from '../room/room.model';
import User from '../user/user.model';

const getUsersLast12MonthAnalytics = async () => {
  const users = await generatedLast12MonthData(User);
  return users;
};
const hotelsLast12Month = async () => {
  const service = await generatedLast12MonthData(Hotel);
  return service;
};
const bookingsLast12Month = async () => {
  const bookings = await generatedLast12MonthData(Booking);
  return bookings;
};
const roomsLast12Month = async () => {
  const room = await generatedLast12MonthData(Booking);
  return room;
};
const bookingAndRoomManagement = async (id: string) => {
  const bookings = await Booking.find({ hotel: id }).populate('user');
  //!Change here
  const totalBooking = await Booking.countDocuments({ hotel: id });

  const hotel = await Hotel.findById(id, { createdAt: 1 });
  let totalPrice = 0;

  await asyncForEach(bookings, async (booking: IBookings) => {
    //@ts-ignore
    return (totalPrice += parseFloat(booking.totalPrice));
  });

  // Use a Set to keep track of unique user IDs
  const uniqueUserIds = new Set();

  if (bookings.length > 0) {
    bookings.forEach(booking => {
      uniqueUserIds.add(booking?.user?._id);
    });
  }

  const uniqueUserCount = uniqueUserIds.size;

  const total = await Room.countDocuments({ hotel_id: id });
  // const categories = await RoomCategory.find({ hotel_id: id });
  const category = await RoomCategory.countDocuments({ hotel_id: id });

  return [
    {
      totalBooking,
      totalPrice,
      totalRoom: total,
      totalCategory: category,
      totalGuest: uniqueUserCount,
      hotelCreatedDate: hotel,
    },
  ];
};

const todaysBookings = async (id: string) => {
  const bookings = await generatePeriodDataWithId(Booking, 1, id);
  return bookings;
};
// const totalHotel = async () => {
//   const hotel = await Hotel.find({});
//   const total = await Hotel.countDocuments(hotel);
//   return { totalHotel: total };
// };
const totalUserAndHotel = async () => {
  const user = await User.find({});
  const totalUser = await User.countDocuments(user);
  const hotel = await Hotel.find({});
  const totalHotel = await Hotel.countDocuments(hotel);

  return [{ totalHotel }, { totalUser }];
};
const totalRoomsAndCategory = async () => {
  const rooms = await Room.find({});
  const totalRooms = await Room.countDocuments(rooms);

  const category = await RoomCategory.find({});
  const totalRoomCategory = await RoomCategory.countDocuments(category);

  const bookings = await Booking.find({}).populate('user');

  // Use a Set to keep track of unique user IDs
  const uniqueUserIds = new Set();

  if (bookings.length > 0) {
    bookings.forEach(booking => {
      uniqueUserIds.add(booking?.user?._id);
    });
  }

  const uniqueUserCount = uniqueUserIds.size;

  return {
    categories: totalRoomCategory,
    rooms: totalRooms,
    guests: uniqueUserCount,
  };
};

export const AnalyticsService = {
  getUsersLast12MonthAnalytics,
  hotelsLast12Month,
  bookingsLast12Month,
  roomsLast12Month,
  bookingAndRoomManagement,
  todaysBookings,
  totalUserAndHotel,
  totalRoomsAndCategory,
};
