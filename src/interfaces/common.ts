import IGenericErrorMessage from './error';

export type IGenericErrorResponse = {
  statusCode: number;
  message: string;
  errorMessages: IGenericErrorMessage[];
};
export type IEmailOptions = {
  email: string;
  subject: string;
  template: string;
  data: { [key: string]: any };
};
