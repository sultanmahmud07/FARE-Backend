/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { PromotionService } from './promotion.service';
import { IPromotion } from './promotion.interface';
import paginationFields from '../../../constants/pagination';
import { promotionFilterableFields } from './promotion.constants';
import pick from '../../../shared/pick';

const createAdminPromotion = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await PromotionService.createAdminPromotion(data, req);
  sendResponse<IPromotion>(res, {
    statusCode: 200,
    success: true,
    message: 'AdminPromotion added successfully',
    data: result,
  });
});
const createPartnerPromotion = catchAsync(
  async (req: Request, res: Response) => {
    const data = req.body;
    const result = await PromotionService.createPartnerPromotion(data, req);
    sendResponse<IPromotion>(res, {
      statusCode: 200,
      success: true,
      message: 'PartnerPromotion added successfully',
      data: result,
    });
  },
);

const getAdminPromotions = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, promotionFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await PromotionService.getAdminPromotions(
    filters,
    paginationOptions,
  );
  sendResponse<IPromotion[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Promotion retrieved successfully',
    data: result.data,
    meta: result.meta,
  });
});
const getPartnerPromotions = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, promotionFilterableFields);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await PromotionService.getPartnerPromotions(
    filters,
    paginationOptions,
  );
  sendResponse<IPromotion[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Promotion retrieved successfully',
    data: result.data,
    meta: result.meta,
  });
});
const updateAdminPromotion = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await PromotionService.updateAdminPromotion(id, data, req);
  sendResponse<IPromotion>(res, {
    statusCode: 200,
    success: true,
    message: 'Promotion updated successfully',
    data: result,
  });
});
const updatePartnerPromotion = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await PromotionService.updatePartnerPromotion(id, data, req);
    sendResponse<IPromotion>(res, {
      statusCode: 200,
      success: true,
      message: 'Promotion updated successfully',
      data: result,
    });
  },
);
const deleteAdminPromotion = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await PromotionService.deleteAdminPromotion(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Promotion deleted successfully',
    data: result,
  });
});
const deletePartnerPromotion = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await PromotionService.deletePartnerPromotion(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Promotion deleted successfully',
      data: result,
    });
  },
);
const getAdminPromotionBySide = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await PromotionService.getAdminPromotionBySide(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Promotion retrieved successfully',
      data: result.data,
      //@ts-ignore
      meta: result.meta,
    });
  },
);
const getPartnerPromotionBySide = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await PromotionService.getPartnerPromotionBySide(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Promotion retrieved successfully',
      data: result.data,
      //@ts-ignore
      meta: result.meta,
    });
  },
);

export const PromotionController = {
  createAdminPromotion,
  createPartnerPromotion,
  getAdminPromotionBySide,
  getPartnerPromotionBySide,
  getAdminPromotions,
  getPartnerPromotions,
  updateAdminPromotion,
  updatePartnerPromotion,
  deleteAdminPromotion,
  deletePartnerPromotion,
};
