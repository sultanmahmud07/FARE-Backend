import { RequestHandler } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { PolicyService } from './room-policy.service';

const createPolicy: RequestHandler = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await PolicyService.createPolicy(data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Policy Create successfully',
    data: result,
  });
});

const getPolicy: RequestHandler = catchAsync(async (req, res) => {
  const result = await PolicyService.getPolicy();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Retrived Policy Successful',
    data: result,
  });
});

export const PolicyController = {
  createPolicy,
  getPolicy,
};
