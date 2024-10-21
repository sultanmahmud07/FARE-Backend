// const getHotels = async (
//     filters: hotelFilters,
//     paginationOptions: IPaginationOptions,
//   ): Promise<IGenericResponse<IHotel[]>> => {
//     const {
//       searchTerm,
//       child,
//       adult,
//       minPrice,
//       maxPrice,
//       total_room,
//       check_out_date,
//       check_in_date,
//       ...filtersData
//     } = filters;
//     const { page, limit, skip, sortBy, sortOrder } =
//       paginationHelpers.calculatePagination(paginationOptions);

//     const checkInDate = convertDateFormat(check_in_date);
//     const checkoutDate = convertDateFormat(check_out_date);
//     const andConditions: any[] = [];

//     const bookedRooms = await Booking.find({
//       $or: [
//         {
//           check_in_date: { $lt: checkoutDate },
//           check_out_date: { $gt: checkInDate },
//         },
//         {
//           check_in_date: { $gte: checkInDate, $lt: checkoutDate },
//         },
//         {
//           check_out_date: { $gt: checkInDate, $lte: checkoutDate },
//         },
//       ],
//     }).distinct('hotel');

//     //!

//     if (searchTerm) {
//       const fuzzySearchRegex = new RegExp([...searchTerm].join('.*'), 'i');

//       andConditions.push({
//         $or: [
//           ...hotelSearchableFields.map(field => ({
//             [field]: {
//               $regex: fuzzySearchRegex,
//             },
//           })),
//           {
//             subArea: {
//               $in: await Location.find({
//                 $or: [
//                   { parent: { $regex: fuzzySearchRegex } },
//                   { id: { $regex: fuzzySearchRegex } },
//                 ],
//               }).distinct('_id'),
//             },
//           },
//         ],
//       });
//     }
//     if (minPrice !== undefined || maxPrice !== undefined) {
//       andConditions.push({
//         price: {},
//       });

//       if (minPrice !== undefined) {
//         andConditions[0].price.$gte = minPrice;
//       }

//       if (maxPrice !== undefined) {
//         andConditions[0].price.$lte = maxPrice;
//       }
//     }

//     if (Object.keys(filtersData).length) {
//       andConditions.push({
//         $and: Object.entries(filtersData).map(([field, value]) => ({
//           [field]: value,
//         })),
//       });
//     }
//     //!
//     // if (adult || child) {
//     //   const roomsData = await Room.find({
//     //     $or: [{ child }, { adult }],
//     //   });

//     //   const hotelIds = roomsData.map(room => room.hotel_id);

//     //   andConditions.push({
//     //     _id: { $in: hotelIds },
//     //   });
//     // }
//     //!
//     if (adult || child) {
//       const roomsData = await Room.find({
//         $or: [{ child: { $gte: child } }, { adult: { $gte: adult } }],
//       });

//       const hotelIds = roomsData.map(room => room.hotel_id);

//       andConditions.push({
//         _id: { $in: hotelIds },
//       });
//     }
//     //! Need to uncomment
//     // if (bookedRooms.length > 0) {
//     //   andConditions.push({
//     //     _id: { $nin: bookedRooms },
//     //   });
//     // }
//     //! Need to work here for this logic

//     // if (total_room !== undefined) {
//     //   andConditions.push({
//     //     total_room: { $gte: total_room },
//     //   });
//     // }
//     // if (total_room !== undefined) {
//     //   andConditions.push({
//     //     $or: [{ total_room: { $gte: total_room } }],
//     //   });
//     // }

//     const sortConditions: { [key: string]: SortOrder } = {};

//     if (sortBy && sortOrder) {
//       sortConditions[sortBy] = sortOrder;
//     }
//     const whereConditions =
//       andConditions.length > 0 ? { $and: andConditions } : {};

//     const result = await Hotel.find(whereConditions)
//       .populate('subArea')
//       .populate('facilities.facilities_id')
//       .populate('facilities.facility_items_id')
//       .populate('policies.policy_id')
//       .populate('accessibility.accessibility_id')
//       .populate('information.information_id')
//       .sort(sortConditions)
//       .skip(skip)
//       .limit(limit);
//     const hotelIds = result?.map(hotelID => hotelID?._id);
//     const roomData = await HotelUtils.findRoomWithHotelId(hotelIds);
//     const averageBasePrice = parseFloat(
//       roomData.averagePrices.averageBasePrice.toFixed(2),
//     );
//     const averageRoomPrice = parseFloat(
//       roomData.averagePrices.averageRoomPrice.toFixed(2),
//     );
//     const averageDiscValue = roomData.averagePrices.averageDiscValue;
//     const minRoomPrice = roomData.priceRange.minPrice;
//     const maxRoomPrice = roomData.priceRange.maxPrice;
//     const updatedResult = result.map(hotel => {
//       const hotelRoomData = roomData.roomDetails.filter(room =>
//         //@ts-ignore
//         room.hotel_id.equals(hotel._id),
//       );

//       if (hotelRoomData.length > 0) {
//         const totalBasePrice = hotelRoomData.reduce(
//           (sum, room) => sum + room.basePrice,
//           0,
//         );
//         const totalRoomPrice = hotelRoomData.reduce(
//           (sum, room) => sum + room.roomPrice,
//           0,
//         );
//         const totalDiscValue = hotelRoomData.reduce(
//           (sum, room) => sum + room.discValue,
//           0,
//         );

//         const averageBasePrice = totalBasePrice / hotelRoomData.length;
//         const averageRoomPrice = totalRoomPrice / hotelRoomData.length;
//         const averageDiscValue = totalDiscValue / hotelRoomData.length;

//         hotel.basePrice = parseFloat(averageBasePrice.toFixed(2));
//         hotel.price = parseFloat(averageRoomPrice.toFixed(2));
//         hotel.discValue = averageDiscValue;
//       } else {
//         hotel.basePrice = 0;
//         hotel.price = 0;
//         hotel.discValue = 0;
//       }

//       hotel.logo = updateImageUrl(hotel.logo)?.replace(/\\/g, '/');
//       //@ts-ignore
//       hotel.images = hotel.images.map(image => ({
//         //@ts-ignore
//         ...image,
//         //@ts-ignore
//         imageUrl: updateImageUrl(image.imageUrl).replace(/\\/g, '/'),
//       }));

//       return hotel;
//     });

//     const total = await Hotel.countDocuments(whereConditions);
//     // calculate the page
//     const totalPage = Math.ceil(total / limit);

//     return {
//       meta: {
//         page,
//         limit,
//         total,
//         totalPage,
//         //@ts-ignore
//         minRoomPrice,
//         //@ts-ignore
//         maxRoomPrice,
//       },
//       data: updatedResult,
//     };
//   };
