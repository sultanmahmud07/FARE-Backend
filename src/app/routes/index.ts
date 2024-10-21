import express, { Router } from 'express';
import { UserRoutes } from '../modules/user/user.routes';
import { AuthRoutes } from '../modules/auth/auth.route';
import { AdminRoutes } from '../modules/admin/admin.routes';
import { PartnerRoutes } from '../modules/partner/partner.routes';
import { EmailRoutes } from '../modules/send-mail/mail.routes';
import { PaymentRoutes } from '../modules/payments/payment.routes';
import { policyRoutes } from '../modules/room-policy/room-policy.route';
import { LocationRoutes } from '../modules/location/location.route';

const router = express.Router();

type TModuleRoutes = {
  path: string;
  route: Router;
};

const moduleRoutes: TModuleRoutes[] = [
  {
    path: '/user',
    route: UserRoutes,
  },
  {
    path: '/admin',
    route: AdminRoutes,
  },
  {
    path: '/partner',
    route: PartnerRoutes,
  },
  {
    path: '/auth',
    route: AuthRoutes,
  },
  {
    path: '/email',
    route: EmailRoutes,
  },
  {
    path: '/payment',
    route: PaymentRoutes,
  },
  {
    path: '/partner/policy',
    route: policyRoutes,
  },
  {
    path: '/location',
    route: LocationRoutes,
  },
];
moduleRoutes.forEach(route => router.use(route.path, route.route));

export default router;
