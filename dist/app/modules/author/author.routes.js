"use strict";
// import express from 'express';
// import { validateRequest } from '../../middlewares/validateRequest';
// import { AuthValidation } from '../auth/auth.validations';
// import { AuthorController } from './author.controller';
// import auth from '../../middlewares/auth';
// import { ENUM_USER_ROLE } from '../../../enums/user';
// const router = express.Router();
// router.post(
//   '/login',
//   validateRequest(AuthValidation.loginZodSchema),
//   AuthorController.loginAuthor,
// );
// router.patch(
//   '/:id/update-profile',
//   // validateRequest(AuthValidation.loginZodSchema),
//   AuthorController.updateProfile,
// );
// router.post(
//   '/social-login',
//   // validateRequest(AuthValidation.loginZodSchema),
//   AuthorController.socialAuth,
// );
// router.post(
//   '/refresh-token',
//   validateRequest(AuthValidation.refreshTokenZodSchema),
//   AuthorController.refreshToken,
// );
// router.post(
//   '/change-password',
//   validateRequest(AuthValidation.changePasswordZodSchema),
//   auth(ENUM_USER_ROLE.AUTHOR),
//   AuthorController.changePassword,
// );
// export const AuthorRoutes = router;
