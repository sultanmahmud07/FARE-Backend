import ApiError from '../../../errors/ApiError';
import { Booking } from '../bookings/bookings.model';
import { Hotel } from '../hotel/hotel.model';
import { IReview } from './review-hotel.interface';
import { Review } from './review-hotel.model';
import { updateImageUrl } from '../../../utils/image_url';
import User from '../user/user.model';
import mongoose from 'mongoose';

const addReview = async (payload: IReview) => {
  if (!payload.hotel_id || !payload.user_id || !payload.texts) {
    throw new ApiError(400, 'Reference id and text cannot be empty');
  }
  const review = await Review.create(payload);

  if (payload.booking_id) {
    await Booking.findByIdAndUpdate(payload.booking_id, { isReview: true });
  }

  // Calculate the new average rating for the hotel
  const reviews = await Review.find(
    { hotel_id: payload.hotel_id },
    { ratting: 1 },
  );

  // console.log('reviews=========================', reviews);

  // Calculate the new average rating
  let totalRating = 0;
  const count = reviews.length;

  for (const review of reviews) {
    totalRating += review.ratting;
  }

  const avgRating =
    count > 0 ? parseFloat((totalRating / count).toFixed(1)) : 0.0;

  console.log(`Updating hotel ${payload.hotel_id} with rating:`, avgRating); // Debugging log

  // Ensure rating is always a valid number before updating
  await Hotel.findOneAndUpdate(
    { hotelId: payload.hotel_id }, // Ensure it's a string
    { rating: avgRating }, // Fallback to 0 if avgRating is NaN
  );

  return review;
};

const reviews = async () => {
  return await Review.find({});
};

const reviewInHotel = async (hotel_id: string) => {
  const reviews = await Review.find({ hotel_id: hotel_id });
  const userIds = [...new Set(reviews.map((review: any) => review.user_id))];
  const users = await User.find(
    { _id: { $in: userIds } },
    { _id: 1, name: 1, email: 1, image: 1 }, // Select necessary fields
  );

  const combinedData = await Promise.all(
    reviews.map(async (review: any) => {
      const user = users.find(
        (u: any) => u._id.toString() === review.user_id.toString(),
      );

      // Await the Booking.findOne() query
      const booking = await Booking.findOne({
        _id: new mongoose.Types.ObjectId(review.booking_id),
      });
      // console.log('user ==========================', user);

      return {
        _id: review._id,
        booking_id: review.booking_id,
        days: booking?.totalNights,
        checkIn: booking?.check_in_date,
        texts: review.texts,
        ratting: review.ratting,
        createdAt: review.createdAt,
        user_id: user?._id,
        userName: user?.name,
        // image: user?.image,
        image: updateImageUrl(user?.image ?? '')?.replace(/\\/g, '/'),
      };
    }),
  );
  // console.log(combinedData);

  return combinedData;
};

const myPendingReviews = async (user_id: string) => {
  // Query for bookings where isReview is false, bookingStatus is completed, and they belong to the user
  const pendingReviews = await Booking.find(
    {
      userId: user_id,
      isReview: false,
      bookingStatus: 'completed',
    },
    {
      _id: 1, // bookingId (_id) field
      createdAt: 1,
      'BookedRoomdata.hotelId': 1, // nested hotelId field
    },
  );

  // 2. Extract hotel IDs from the bookings.
  const hotelIds = pendingReviews.map(
    (review: any) => review.BookedRoomdata.hotelId,
  );

  // 3. Query the Hotels collection.
  const hotelsData = await Hotel.find(
    { hotelId: { $in: hotelIds } },
    { hotelId: 1, name: 1, address: 1, logo: 1 },
  );

  // console.log(hotelsData);

  // 4. Combine the data.
  const combinedData = pendingReviews.map((review: any) => {
    const hotelDetails = hotelsData.find(
      (hotel: any) => hotel.hotelId === review.BookedRoomdata.hotelId,
    );

    // 5. If needed, load the image file. For example, if the logo is a file path:
    let logoFile = null;
    if (hotelDetails && hotelDetails.logo) {
      try {
        // Adjust the path as per your project's structure
        logoFile = updateImageUrl(hotelDetails.logo)?.replace(/\\/g, '/');
      } catch (err) {
        console.error('Error reading logo file:', err);
      }
    }

    return {
      bookingId: review._id,
      createdAt: review.createdAt,
      hotelId: review.BookedRoomdata.hotelId,
      hotelName: hotelDetails ? hotelDetails.name : '',
      hotelAddress: hotelDetails ? hotelDetails.address : '',
      // hotelLogo: hotelDetails ? hotelDetails.logo : '',
      // Optionally send the image file as base64 if needed.
      hotelLogoFile: logoFile,
    };
  });

  return combinedData;
};

const myReview = async (user_id: string) => {
  const reviews = await Review.find({ user_id: user_id });

  const bookingIds = reviews
    .map((review: any) => review.booking_id)
    .filter((id: any) => !!id); // ensure they are valid

  // Query the Booking collection for only the fields we need: bookingId (_id), createdAt, and hotelId (nested in BookedRoomdata)
  const bookings = await Booking.find(
    { _id: { $in: bookingIds } },
    { createdAt: 1, 'BookedRoomdata.hotelId': 1 },
  );

  // 3. Extract hotel IDs from bookings.
  const hotelIds = bookings.map(
    (booking: any) => booking.BookedRoomdata.hotelId,
  );

  const hotels = await Hotel.find(
    { hotelId: { $in: hotelIds } },
    { hotelId: 1, name: 1, address: 1, logo: 1 },
  );
  const combinedData = reviews.map((review: any) => {
    // Find the corresponding booking using the booking_id from the review.
    const booking = bookings.find(
      (b: any) => b._id.toString() === review.booking_id.toString(),
    );

    // If booking is found, get the hotel details from the hotels collection.
    let hotelData = null;
    if (booking) {
      hotelData = hotels.find(
        (h: any) => h.hotelId === booking.BookedRoomdata.hotelId,
      );
    }

    // Optionally load the logo file as base64.
    let logoFile = null;
    if (hotelData && hotelData.logo) {
      try {
        // Adjust the path as per your project's structure
        logoFile = updateImageUrl(hotelData.logo)?.replace(/\\/g, '/');
      } catch (err) {
        console.error('Error reading logo file:', err);
      }
    }

    return {
      _id: review._id,
      user_id: review.user_id,
      booking_id: review.booking_id,
      texts: review.texts,
      ratting: review.ratting,
      createdAt: review.createdAt,
      hotelName: hotelData?.name,
      hotelAddress: hotelData?.address,
      hotelLogo: logoFile,
    };
  });

  return combinedData;
};

const updateReview = async (id: string, payload: Partial<IReview>) => {
  const checkExists = await Review.findById(id);
  if (!checkExists) {
    throw new ApiError(404, 'No review found');
  }
  const { ...reviewData } = payload;
  return await Review.findOneAndUpdate({ _id: id }, reviewData, {
    new: true,
    runValidators: true,
  });
};

const deleteReview = async (id: string) => {
  const checkExists = await Review.findById(id);

  // Store booking_id before deleting the review
  const bookingId = checkExists?.booking_id;

  // Delete the review
  await Review.findByIdAndDelete(id);

  // If bookingId exists, update isReview to false
  if (bookingId) {
    await Booking.findByIdAndUpdate(bookingId, { isReview: false });
  }

  return { message: 'Review deleted successfully' };
};

export const ReviewService = {
  addReview,
  reviews,
  reviewInHotel,
  myPendingReviews,
  myReview,
  updateReview,
  deleteReview,
};
