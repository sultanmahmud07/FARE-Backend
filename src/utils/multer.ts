/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import * as fs from 'fs';
import path from 'path';
import multer from 'multer';
const hotelDirectory = 'uploads/';

if (!fs.existsSync(hotelDirectory)) {
  fs.mkdirSync(hotelDirectory);
}

const storageNewHotel = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    cb(null, hotelDirectory);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'FARE.BD' + '-' + uniqueSuffix + file.originalname);
  },
});

//!Hotel

const storageHotel = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const hotelData = JSON.parse(req.body.hotelData);
    const destination = path.join(
      'uploads/hotel/',
      `${hotelData?.name}/banner/`,
    );
    if (!fs.existsSync(destination)) {
      fs.mkdirSync(destination);
    }
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

//!Room

const storageRoom = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const roomData = JSON.parse(req.body.data);
    const destination = path.join(
      'uploads/hotelName/room/',
      `${roomData?.name}/`,
    );
    if (!fs.existsSync(destination)) {
      fs.mkdirSync(destination);
    }
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

//!Blog
const blogDirectory = 'uploads/blog/';
if (!fs.existsSync(blogDirectory)) {
  fs.mkdirSync(blogDirectory);
}
const storageBlog = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const blogData = JSON.parse(req.body.data);
    const destination = path.join(blogDirectory, `${blogData?.name}/`);
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

//!Coupon
const couponDirectory = 'uploads/coupon/';
if (!fs.existsSync(couponDirectory)) {
  fs.mkdirSync(couponDirectory);
}
const storageCoupon = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const couponData = JSON.parse(req.body.data);
    const destination = path.join(couponDirectory, `${couponData?.name}/`);
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

//!Promotion
const promotionDirectory = 'uploads/promotion/';
if (!fs.existsSync(promotionDirectory)) {
  fs.mkdirSync(promotionDirectory);
}
const storagePromotion = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const { ...promotionData } = JSON.parse(req.body.data);
    const destination = path.join(
      promotionDirectory,
      `${promotionData?.name}/`,
    );
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

//!profile
const profileDirectory = 'uploads/profile/';
if (!fs.existsSync(profileDirectory)) {
  fs.mkdirSync(profileDirectory);
}

const storageProfile = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    cb(null, profileDirectory);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + file.originalname);
  },
});

//!location
const locationDirectory = 'uploads/location/';
if (!fs.existsSync(locationDirectory)) {
  fs.mkdirSync(locationDirectory);
}
const storageLocation = multer.diskStorage({
  //@ts-ignore
  destination: function (req: Request, file: any, cb: any) {
    //@ts-ignore
    const { ...locationData } = JSON.parse(req.body.data);
    const destination = path.join(locationDirectory, `${locationData?.name}/`);
    fs.mkdirSync(destination, { recursive: true });
    cb(null, destination);
  },
  //@ts-ignore
  filename: function (req: Request, file, cb) {
    cb(null, file.originalname);
  },
});

export const hotelUpload = multer({ storage: storageHotel });
export const roomUpload = multer({ storage: storageRoom });
export const blogUpload = multer({ storage: storageBlog });
export const couponUpload = multer({ storage: storageCoupon });
export const promotionUpload = multer({ storage: storagePromotion });
export const profileUpload = multer({ storage: storageProfile });
export const locationUpload = multer({ storage: storageLocation });
export const upload = multer({ storage: storageNewHotel });
