import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { PolicyService } from './policy.service';
import sendResponse from '../../../shared/sendResponse';
import { IPolicy } from './policy.interface';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await PolicyService.insertIntoDB(data);
  sendResponse<IPolicy>(res, {
    statusCode: 200,
    success: true,
    message: 'Policy create successfully',
    data: result,
  });
});

const policies = catchAsync(async (req: Request, res: Response) => {
  const result = await PolicyService.policies(req.params.id);
  sendResponse<IPolicy[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Policy retrieved successfully',
    data: result,
  });
});
const updatePolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await PolicyService.updatePolicy(id, data);
  sendResponse<IPolicy>(res, {
    statusCode: 200,
    success: true,
    message: 'Policy updated successfully',
    data: result,
  });
});
const deletePolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await PolicyService.deletePolicy(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Policy deleted successfully',
    data: result,
  });
});
const deleteSelectedPolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await PolicyService.deleteSelectedPolicy(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Selected policy deleted successfully',
    data: result,
  });
});
const addPolicyInHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await PolicyService.addPolicyInHotel(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Policy added in hotel successfully',
    data: result,
  });
});
const selectedPolicy = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await PolicyService.selectedPolicy(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Selected policy retrieved successfully',
    data: result,
  });
});
export const PolicyController = {
  insertIntoDB,
  policies,
  updatePolicy,
  deletePolicy,
  addPolicyInHotel,
  selectedPolicy,

  deleteSelectedPolicy,
};
