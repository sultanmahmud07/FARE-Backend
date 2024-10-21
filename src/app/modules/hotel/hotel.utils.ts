import { Room } from '../room/room.model';

type RoomDetails = {
  _id: string;
  basePrice: number;
  roomPrice: number;
  discValue: number;
};

type AveragePrices = {
  averageBasePrice: number;
  averageRoomPrice: number;
  averageDiscValue: number;
};

type PriceRange = {
  minPrice: number;
  maxPrice: number;
};

const findRoomWithHotelId = async (
  payload: any,
): Promise<{
  roomDetails: RoomDetails[];
  averagePrices: AveragePrices;
  priceRange: PriceRange;
}> => {
  try {
    const roomDetails: RoomDetails[] = await Room.find({
      hotel_id: { $in: payload },
    });

    const totalBasePrice = roomDetails.reduce(
      (sum, room) => sum + room.basePrice,
      0,
    );
    const totalRoomPrice = roomDetails.reduce(
      (sum, room) => sum + room.roomPrice,
      0,
    );
    const discountValue = roomDetails.reduce(
      (sum, room) => sum + room.discValue,
      0,
    );

    const averageBasePrice = totalBasePrice / roomDetails.length;
    const averageRoomPrice = totalRoomPrice / roomDetails.length;
    const averageDiscValue = discountValue / roomDetails.length;

    const minPrice = Math.min(...roomDetails.map(room => room.roomPrice));

    const maxPrice = Math.max(...roomDetails.map(room => room.roomPrice));

    return {
      roomDetails,
      averagePrices: { averageBasePrice, averageRoomPrice, averageDiscValue },
      priceRange: { minPrice, maxPrice },
    };
  } catch (error) {
    console.error('Error fetching room details:', error);
    throw error;
  }
};

export const HotelUtils = {
  findRoomWithHotelId,
};
