import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { IRefundPolicy } from './refund-policy.interface';
import { RefundPolicyService } from './refund-policy.service';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await RefundPolicyService.addRefundPolicy(data);
  sendResponse<IRefundPolicy>(res, {
    statusCode: 200,
    success: true,
    message: 'Refund Policy add successfully',
    data: result,
  });
});

const updatePolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await RefundPolicyService.updates(id, data);
  sendResponse<IRefundPolicy>(res, {
    statusCode: 200,
    success: true,
    message: 'Refund Policy updated successfully',
    data: result,
  });
});
const deletePolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await RefundPolicyService.deletes(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Refund Policy deleted successfully',
    data: result,
  });
});

const getRefundByHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await RefundPolicyService.getRefundByHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Refund policy retrieved successfully',
    data: result,
  });
});
export const RefundPolicyController = {
  insertIntoDB,
  getRefundByHotel,
  updatePolicy,
  deletePolicy,
};
