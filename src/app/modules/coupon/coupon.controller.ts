import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { CouponService } from './coupon.service';
// import sendResponse from '../../../shared/sendResponse';
import Coupon from './coupon.model';

const createCoupon = catchAsync(async (req: Request, res: Response) => {
  try {
    const result = await CouponService.createCoupon(req);
    res.status(200).json({
      success: true,
      message: 'Coupon created successfully',
      data: result,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(400).json({
      success: false,
      message: errorMessage,
    });
  }
});

const getCoupons = async (req: Request, res: Response) => {
  try {
    const { hotelId } = req.params; // Assuming hotelId is passed as a route parameter

    // Fetch all coupons for the given hotelId
    const coupons = await Coupon.find({ hotelId });

    res.status(200).json({
      success: true,
      message: 'Coupons fetched successfully',
      data: coupons,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};
const getCouponsByUser = async (req: Request, res: Response) => {
  try {
    const { hotelId } = req.params; // Assuming hotelId is passed as a route parameter
    const formatDate = (date: Date): string => {
      const day = String(date.getDate()).padStart(2, '0'); // Ensure 2-digit day
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit month
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    // Get today's date formatted as "DD/MM/YYYY"
    const today = formatDate(new Date());

    // Fetch all coupons for the given hotelId
    const coupons = await Coupon.find({
      hotelId,
      isDisplay: true,
      status: 'active',
      $and: [
        // Check validity of startDate and endDate
        {
          $or: [
            { startDate: { $exists: false }, endDate: { $exists: false } },
            {
              $and: [
                { startDate: { $lte: today } },
                { endDate: { $gte: today } },
              ],
            },
          ],
        },
        // Check limit condition
        {
          $or: [
            { limit: null }, // Include if limit is null
            { limit: { $gt: 0 } }, // Include if limit > 0
          ],
        },
      ],
    });

    res.status(200).json({
      success: true,
      message: 'Coupons fetched successfully',
      data: coupons,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};
const validateCoupon = async (req: Request, res: Response) => {
  try {
    const { hotelId, couponCode } = req.body; // Assuming hotelId is passed as a route parameter
    const formatDate = (date: Date): string => {
      const day = String(date.getDate()).padStart(2, '0'); // Ensure 2-digit day
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit month
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    };

    // Get today's date formatted as "DD/MM/YYYY"
    const today = formatDate(new Date());

    // Fetch all coupons for the given hotelId
    const coupons = await Coupon.find({
      hotelId,
      code: couponCode,
      status: 'active',
      $and: [
        // Check validity of startDate and endDate
        {
          $or: [
            { startDate: { $exists: false }, endDate: { $exists: false } },
            {
              $and: [
                { startDate: { $lte: today } },
                { endDate: { $gte: today } },
              ],
            },
          ],
        },
        // Check limit condition
        {
          $or: [
            { limit: null }, // Include if limit is null
            { limit: { $gt: 0 } }, // Include if limit > 0
          ],
        },
      ],
    });
    // console.log('hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh', coupons);

    if (!coupons || coupons.length < 1) {
      return res.status(404).json({
        success: false,
        message: 'Coupon is invalid.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'You are the lucky one.',
      data: coupons,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};

const deleteCoupon = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Get coupon ID from URL parameters

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Coupon ID is required.',
      });
    }

    // Find and delete the coupon
    const deletedCoupon = await Coupon.findByIdAndDelete(id);

    if (!deletedCoupon) {
      return res.status(404).json({
        success: false,
        message: 'Coupon not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Coupon deleted successfully.',
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    return res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};

const updateCoupon = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Get the coupon ID from URL params
    const updateData = req.body; // Get the update data from request body

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Coupon ID is required.',
      });
    }

    // Update the coupon
    const updatedCoupon = await Coupon.findByIdAndUpdate(id, updateData, {
      new: true, // Return the updated document
      runValidators: true, // Ensure schema validation is applied
    });

    if (!updatedCoupon) {
      return res.status(404).json({
        success: false,
        message: 'Coupon not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Coupon updated successfully.',
      data: updatedCoupon,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    return res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};

const getCouponById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // Get coupon ID from URL parameters

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Coupon ID is required.',
      });
    }

    // Find the coupon by ID
    const coupon = await Coupon.findById(id);

    if (!coupon) {
      return res.status(404).json({
        success: false,
        message: 'Coupon not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Coupon fetched successfully.',
      data: coupon,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred';

    return res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
};

export const CouponController = {
  createCoupon,
  getCoupons,
  updateCoupon,
  getCouponsByUser,
  validateCoupon,
  deleteCoupon,
  getCouponById,
};
