import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import { ExtraServiceServices } from './extra-service.service';
import sendResponse from '../../../shared/sendResponse';
import { IService } from './extra-service.interface';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const result = await ExtraServiceServices.InsertIntoDB(req.body);

  sendResponse<IService>(res, {
    statusCode: 200,
    success: true,
    message: 'Service create successful',
    data: result,
  });
});
const getServices = catchAsync(async (req: Request, res: Response) => {
  const result = await ExtraServiceServices.getServices();
  sendResponse<IService[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Services retrieved successful',
    data: result,
  });
});
const getService = catchAsync(async (req: Request, res: Response) => {
  const result = await ExtraServiceServices.getService(req.params.id);

  sendResponse<IService[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Service retrieved successful',
    data: result,
  });
});
const updateService = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await ExtraServiceServices.updateService(id, data);

  sendResponse<IService>(res, {
    statusCode: 200,
    success: true,
    message: 'Service updated successful',
    data: result,
  });
});
const deleteService = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await ExtraServiceServices.deleteService(id);

  sendResponse<IService>(res, {
    statusCode: 200,
    success: true,
    message: 'Service delete successful',
    data: result,
  });
});
const addExtraServiceInRoom = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await ExtraServiceServices.addExtraServiceInRoom(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Service added in room successfully',
      data: result,
    });
  },
);
const selectedExtraServices = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await ExtraServiceServices.selectedExtraServices(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected service retrieved successfully',
      data: result,
    });
  },
);
export const ExtraServiceController = {
  insertIntoDB,
  getServices,
  getService,
  updateService,
  deleteService,
  addExtraServiceInRoom,
  selectedExtraServices,
};
