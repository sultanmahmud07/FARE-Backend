import { Types } from 'mongoose';

export type IFacilityItem = {
  id: string;
  name: string;
  status: boolean;
  hotelFacility_id: Types.ObjectId | IHotelFacility;
};

export type IFacilityItems = IFacilityItem[];

export type IHotelFacility = {
  id: string;
  facility_title: string;
  facility_items: IFacilityItems;
  type: string;
};
