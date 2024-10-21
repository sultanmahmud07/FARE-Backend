import { Types } from 'mongoose';

export type IBlogCategories = {
  id: string;
  title: string;
};
export type IBlogImages = {
  Blog_id: Types.ObjectId | IBlog;
  images: [];
};
export type IBlog = {
  hotel_id: Types.ObjectId;
  blogId: string;
  title: string;
  blog_category_id: Types.ObjectId | IBlogCategories;
  description: string;
  slag: string;
  images: string[];
  created_by: string;
  creator_id: string;
  status: boolean;
};

export type IBlogFilters = {
  searchTerm?: string;
  title?: string;
};
