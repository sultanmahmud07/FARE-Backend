import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { TransactionService } from './transaction.service';
import sendResponse from '../../../shared/sendResponse';

const myTransaction = catchAsync(async (req: Request, res: Response) => {
  const result = await TransactionService.myTransaction(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Transaction Retrieved Successful',
    data: result,
  });
});
const ALlTransaction = catchAsync(async (req: Request, res: Response) => {
  const result = await TransactionService.ALlTransaction();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Transaction Retrieved Successful',
    data: result,
  });
});

const AllPartnerTransaction = catchAsync(
  async (req: Request, res: Response) => {
    const result = await TransactionService.AllPartnerTransaction(
      req.params.id,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Transaction Retrieved Successful',
      data: result,
    });
  },
);

export const TransactionController = {
  myTransaction,
  ALlTransaction,
  AllPartnerTransaction,
};
