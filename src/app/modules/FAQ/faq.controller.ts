import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import { IFaq } from './faq.interface';
import { FaqService } from './faq.service';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await FaqService.insertIntoDB(data);
  sendResponse<IFaq>(res, {
    statusCode: 200,
    success: true,
    message: 'Faq create successfully',
    data: result,
  });
});

const faqs = catchAsync(async (req: Request, res: Response) => {
  const result = await FaqService.faqs(req.params.id);
  sendResponse<IFaq[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Faq retrieved successfully',
    data: result,
  });
});
const updateFaq = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await FaqService.updateFaq(id, data);
  sendResponse<IFaq>(res, {
    statusCode: 200,
    success: true,
    message: 'Faq updated successfully',
    data: result,
  });
});
const deleteFaq = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await FaqService.deleteFaq(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Faq deleted successfully',
    data: result,
  });
});

export const FaqController = {
  insertIntoDB,
  faqs,
  updateFaq,
  deleteFaq,
};
