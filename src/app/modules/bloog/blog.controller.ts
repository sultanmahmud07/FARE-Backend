import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { BlogService } from './blog.service';
import pick from '../../../shared/pick';
import { blogFilterableFields } from './blog.constants';
import paginationFields from '../../../constants/pagination';
import { IBlog } from './blog.interface';

//! BlogCategory Category
const createCategory = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await BlogService.createCategory(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category created successfully',
    data: result,
  });
});
//!
const getBlogCategory = catchAsync(async (req: Request, res: Response) => {
  const result = await BlogService.getBlogCategory();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category retrieved successfully',
    data: result,
  });
});
//!
const getBlogByAuthorAndHotelId = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await BlogService.getBlogByAuthorAndHotelId(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'blog retrieved successfully',
      data: result,
    });
  },
);
//!
const updateBlogCategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  const result = await BlogService.updateBlogCategory(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category updated successfully',
    data: result,
  });
});
//!
const deleteBlogCategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await BlogService.deleteBlogCategory(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Category deleted successfully',
    data: result,
  });
});
//!
const createBlog = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await BlogService.createBlog(data, req);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Room created successfully',
    data: result,
  });
});
//!
const singleBlogBySlag = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await BlogService.singleBlogBySlag(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Blog retrieved successfully',
    data: result,
  });
});
//!
const singleBlog = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await BlogService.singleBlog(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Blog retrieved successfully',
    data: result,
  });
});
//!
const updateBlog = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;
  const result = await BlogService.updateBlog(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Blog updated successfully',
    data: result,
  });
});
//!
// const getRoomByCategory = catchAsync(async (req: Request, res: Response) => {
//   const id = req.params.id;

//   const result = await RoomService.getRoomByCategory(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room retrieved successfully',
//     data: result,
//   });
// });
//!
const getBlogs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, blogFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await BlogService.getBlogs(filters, paginationOptions);
  sendResponse<IBlog[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Blog retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});
//!
// const addBlogImage = catchAsync(async (req: Request, res: Response) => {
//   const data = req.body;
//   const result = await BlogService.addBlogImage(data);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Blog images added successfully',
//     data: result,
//   });
// });
//!
const deleteBlog = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await BlogService.deleteBlog(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Blog delete successfully',
    data: result,
  });
});
//!
// const deleteRoomImage = catchAsync(async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const result = await RoomService.deleteRoomImage(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room image delete successfully',
//     data: result,
//   });
// });
//!
const deleteBlogImage = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await BlogService.deleteBlogImage(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Blog image delete successfully',
    data: result,
  });
});
//!
// const getRoomImages = catchAsync(async (req: Request, res: Response) => {
//   const { id } = req.params;
//   const result = await RoomService.getRoomImages(id);
//   sendResponse(res, {
//     statusCode: 200,
//     success: true,
//     message: 'Room images retrieved successfully',
//     data: result,
//   });
// });
//!

export const BlogController = {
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
