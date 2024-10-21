import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';

import sendResponse from '../../../shared/sendResponse';
import { InformationService } from './importants-information.service';

const adInformation = catchAsync(async (req: Request, res: Response) => {
  const result = await InformationService.adInformation(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'adInformation successfully',
    data: result,
  });
});
const adInformationItem = catchAsync(async (req: Request, res: Response) => {
  const result = await InformationService.addInformationTitle(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Information item add successfully',
    data: result,
  });
});
const getInformation = catchAsync(async (req: Request, res: Response) => {
  const result = await InformationService.getInformation(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Information Retrieved successfully',
    data: result,
  });
});
const deleteInformationTitle = catchAsync(
  async (req: Request, res: Response) => {
    const result = await InformationService.deleteInformationTitle(
      req.params.id,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Information item delete successfully',
      data: result,
    });
  },
);
const updateInformationTitle = catchAsync(
  async (req: Request, res: Response) => {
    const result = await InformationService.updateInformationTitle(
      req.params.id,
      req.body,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Information Update successfully',
      data: result,
    });
  },
);
const deleteInformation = catchAsync(async (req: Request, res: Response) => {
  const result = await InformationService.deleteInformation(req.params.id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Information delete successfully',
    data: result,
  });
});

export const InformationController = {
  adInformation,
  adInformationItem,
  getInformation,
  deleteInformationTitle,
  deleteInformation,
  updateInformationTitle,
};
