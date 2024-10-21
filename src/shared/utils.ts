/* eslint-disable @typescript-eslint/ban-ts-comment */
//@ts-ignore
import { SendMailClient } from 'zeptomail';
export const url = 'api.zeptomail.com/';
export const token =
  'Zoho-enczapikey wSsVR61wrxb4W/x+mDb4ceY/zQ5cD1r0HE91jlv36HT/G6yX9sc7lUPIUw6iG6MZFWFoEWEa8bgvnhYA0DVd2Yl5zFpTCSiF9mqRe1U4J3x17qnvhDzOW2lclRKALoMBxwhvnGVnEMkh+g==';

export const client = new SendMailClient({ url, token });
