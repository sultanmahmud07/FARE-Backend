import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchasync';
import sendResponse from '../../../shared/sendResponse';
import pick from '../../../shared/pick';
import paginationFields from '../../../constants/pagination';
import { IAccessibility } from './accessiblity.interface';
import { AccessibilityService } from './accessiblity.service';

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await AccessibilityService.insertIntoDB(data);
  sendResponse<IAccessibility>(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility create successfully',
    data: result,
  });
});
const addDescription = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const id = req.params.id;
  const result = await AccessibilityService.addDescription(id, data);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility description create successfully',
    data: result,
  });
});
const accessibilities = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, ['title', 'searchTerm']);
  const paginationOptions = pick(req.query, paginationFields);

  const result = await AccessibilityService.accessibilities(
    filters,
    paginationOptions,
  );
  sendResponse<IAccessibility[]>(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility retrieved successfully',
    data: result.data,
    meta: result.meta,
  });
});
const updateAccessibility = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;
  const result = await AccessibilityService.updateAccessibility(id, data);
  sendResponse<IAccessibility>(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility updated successfully',
    data: result,
  });
});
const deleteAccessibility = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AccessibilityService.deleteAccessibility(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility deleted successfully',
    data: result,
  });
});
const deleteSelectedAccessibility = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await AccessibilityService.deleteSelectedAccessibility(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Accessibility deleted successfully',
      data: result,
    });
  },
);
const addAccessibilityInHotel = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const data = req.body;
    const result = await AccessibilityService.adAccessibilityInHotel(id, data);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Accessibility added in hotel successfully',
      data: result,
    });
  },
);
const selectedAccessibility = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result = await AccessibilityService.selectedAccessibility(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Selected Accessibility retrieved successfully',
      data: result,
    });
  },
);
const accessibilityInHotel = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AccessibilityService.accessibilityInHotel(id);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility retrieved successfully',
    data: result,
  });
});
const updateDescItem = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const result = await AccessibilityService.updateDescItem(id, req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Accessibility item update successfully',
    data: result,
  });
});
export const AccessibilityController = {
  insertIntoDB,
  accessibilities,
  updateAccessibility,
  deleteAccessibility,
  addAccessibilityInHotel,
  selectedAccessibility,
  addDescription,
  deleteSelectedAccessibility,
  accessibilityInHotel,
  updateDescItem,
};
