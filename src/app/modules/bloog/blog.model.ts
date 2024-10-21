import { Schema, model } from 'mongoose';
import { IBlog, IBlogCategories } from './blog.interface';

const BlogCategorySchema = new Schema<IBlogCategories>(
  {
    id: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
const ImageSchema = new Schema({
  blog_id: {
    type: Schema.Types.ObjectId,
    ref: 'Blog',
  },
  images: [
    {
      imageUrl: {
        type: String,
        required: true,
      },
    },
  ],
});

const BlogSchema = new Schema<IBlog>(
  {
    hotel_id: {
      type: Schema.Types.ObjectId,
      ref: 'Hotel',
    },
    blogId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },

    blog_category_id: {
      type: Schema.Types.ObjectId,
      ref: 'BlogCategory',
    },

    images: [
      {
        imageUrl: {
          type: String,
        },
      },
    ],
    description: {
      type: String,
      required: true,
    },
    slag: {
      type: String,
      // required: true,
    },
    creator_id: {
      type: String,
      // required: true,
    },
    created_by: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  },
);
export const Blog = model<IBlog>('Blog', BlogSchema);
export const BlogImage = model('BlogImage', ImageSchema);
export const BlogCategory = model<IBlogCategories>(
  'BlogCategory',
  BlogCategorySchema,
);
