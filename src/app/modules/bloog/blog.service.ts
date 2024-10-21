/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import mongoose, { SortOrder } from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { paginationHelpers } from '../../../helpers/paginationHelper';
import {
  IGenericResponse,
  IPaginationOptions,
} from '../../../interfaces/paginations';

import { asyncForEach } from '../../../utils/asyncForEach';
import { IBlog, IBlogCategories, IBlogFilters } from './blog.interface';
import { GenerateBlogCategoryId } from '../../../utils/generateId';
import { Blog, BlogCategory, BlogImage } from './blog.model';
import { blogSearchableFields } from './blog.constants';
import { Request } from 'express';
import config from '../../../config';

//! Blog Category
const createCategory = async (
  payload: IBlogCategories,
): Promise<IBlogCategories> => {
  const id = GenerateBlogCategoryId();
  return await BlogCategory.create({ ...payload, id });
};
//!
const getBlogCategory = async () => {
  const result = await BlogCategory.find({});
  return result;
};
//!
const updateBlogCategory = async (
  id: string,
  payload: Partial<IBlogCategories>,
) => {
  const isExist = await BlogCategory.findById(id);

  if (!isExist) {
    throw new ApiError(404, 'Blog Category not found !');
  }

  const { ...blogCategoryData } = payload;

  const updatedBlogCategoryData: Partial<IBlogCategories> = {
    ...blogCategoryData,
  };

  const result = await BlogCategory.findOneAndUpdate(
    { _id: id },
    updatedBlogCategoryData,
    {
      new: true,
    },
  );
  return result;
};
//!
const updateBlog = async (id: string, payload: Partial<IBlog>) => {
  const isExist = await Blog.findOne({ _id: id });
  if (!isExist) {
    throw new ApiError(404, 'Blog Not Found');
  }
  const { ...BlogData } = payload;

  const updateBlogData: Partial<IBlog> = { ...BlogData };

  const result = await Blog.findOneAndUpdate({ _id: id }, updateBlogData, {
    new: true,
  });
  return result;
};
//!
//!
const singleBlog = async (slag: string) => {
  const isExists = await Blog.findOne({ slag }).populate('blog_category_id');
  if (!isExists) {
    throw new ApiError(404, 'Blog not found');
  }
  return isExists;
};
const deleteBlogCategory = async (id: string) => {
  const isExist = await BlogCategory.findById(id);
  if (!isExist) {
    throw new ApiError(404, 'Blog Category not found !');
  }
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    const findBlog = await Blog.find({ blog_category_id: id }).session(session);
    const blogIds = findBlog?.map(blogId => blogId?._id);
    const roomImages = await BlogImage.find({
      blog_id: { $in: blogIds },
    }).session(session);
    await BlogCategory.findOneAndDelete({ _id: id }, [session]);
    await Blog.deleteMany({ blog_category_id: id }, { session });
    await asyncForEach(roomImages, async (data: any) => {
      await BlogImage.deleteMany(
        {
          blog_id: data.blog_id,
        },
        { session },
      );
    });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    console.error(error);
    throw error;
  }
};
//!
const createBlog = async (payload: IBlog, req: Request) => {
  const { files } = req;

  const blogData = JSON.parse(req.body.data);
  //@ts-ignore
  const imagePaths = files.map(file => ({
    imageUrl: `/${file.path}`,
  }));

  const blogId = GenerateBlogCategoryId();
  const blog = await Blog.create({ ...blogData, blogId });
  if (imagePaths.length > 0) {
    await asyncForEach(imagePaths, async (image: any) => {
      blog?.images.push(image);
      await blog.save();
      return blog;
    });
  }
  return blog;
};
//! get Blogs
const getBlogs = async (
  filters: IBlogFilters,
  paginationOptions: IPaginationOptions,
): Promise<IGenericResponse<IBlog[]>> => {
  const { searchTerm, ...filtersData } = filters;

  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelpers.calculatePagination(paginationOptions);

  const andConditions = [];

  if (searchTerm) {
    andConditions.push({
      $or: blogSearchableFields.map(field => ({
        [field]: {
          $regex: searchTerm,
          $options: 'i',
        },
      })),
    });
  }

  if (Object.keys(filtersData).length) {
    andConditions.push({
      $and: Object.entries(filtersData).map(([field, value]) => ({
        [field]: value,
      })),
    });
  }

  const sortConditions: { [key: string]: SortOrder } = {};

  if (sortBy && sortOrder) {
    sortConditions[sortBy] = sortOrder;
  }
  const whereConditions =
    andConditions.length > 0 ? { $and: andConditions } : {};

  const result = await Blog.find(whereConditions)
    .populate('blog_category_id')
    .sort(sortConditions)
    .skip(skip)
    .limit(limit);

  const total = await Blog.countDocuments(whereConditions);

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};
//!
const getBlogByAuthorAndHotelId = async (id: string) => {
  const result = await Blog.find({ hotel_id: id });
  return result;
};
//!
const singleBlogBySlag = async (slag: string) => {
  const result = await Blog.findOne({ slag }).populate('blog_category_id');
  return result;
};

//!
//* Delete room with _id
const deleteBlog = async (id: any) => {
  const blog = await Blog.findById(id);
  const blogId = blog?._id;
  if (!blog) {
    throw new ApiError(404, 'Blog not found');
  }
  const blogImages = await BlogImage.find({ blog_id: id });
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    await asyncForEach(blogImages, async (data: any) => {
      await BlogImage.deleteMany(
        {
          blog_id: data.blog_id,
        },
        { session },
      );
    });
    await Blog.findByIdAndDelete(blogId, { session });

    await session.commitTransaction();
    await session.endSession();
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    console.error(error);
    throw error;
  }
};
//!
//!
const deleteBlogImage = async (payload: any) => {
  const { blog_id, image_id } = payload;
  const blog = await Blog.findOne({ _id: blog_id });

  if (!blog) {
    throw new ApiError(404, 'blog Not Found On This blog_id');
  }

  const indexToDelete = blog.images.findIndex(
    (image: any) => image._id.toString() === image_id,
  );

  if (indexToDelete === -1) {
    throw new ApiError(404, 'Image Not Found');
  }

  blog.images.splice(indexToDelete, 1);

  await blog.save();
};
//!
export const BlogService = {
  createCategory,
  getBlogCategory,
  updateBlogCategory,
  createBlog,
  deleteBlogCategory,
  updateBlog,
  getBlogs,
  deleteBlog,
  deleteBlogImage,
  singleBlog,
  getBlogByAuthorAndHotelId,
  singleBlogBySlag,
};
