import { Types } from 'mongoose';

export type IRoomFacilityItem = {
  id: string;
  name: string;
  status: boolean;
  roomFacility_id: Types.ObjectId | IRoomFacility;
  facility_title: string;
};

export type IRoomFacilityItems = IRoomFacilityItem[];

export type IRoomFacility = {
  id: string;
  facility_title: string;
  facility_items: IRoomFacilityItems;
  type: string;
};
