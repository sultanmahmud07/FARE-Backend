"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_routes_1 = require("../modules/user/user.routes");
const auth_route_1 = require("../modules/auth/auth.route");
const admin_routes_1 = require("../modules/admin/admin.routes");
const partner_routes_1 = require("../modules/partner/partner.routes");
const mail_routes_1 = require("../modules/send-mail/mail.routes");
const payment_routes_1 = require("../modules/payments/payment.routes");
const room_policy_route_1 = require("../modules/room-policy/room-policy.route");
const location_route_1 = require("../modules/location/location.route");
const router = express_1.default.Router();
const moduleRoutes = [
    {
        path: '/user',
        route: user_routes_1.UserRoutes,
    },
    {
        path: '/admin',
        route: admin_routes_1.AdminRoutes,
    },
    {
        path: '/partner',
        route: partner_routes_1.PartnerRoutes,
    },
    {
        path: '/auth',
        route: auth_route_1.AuthRoutes,
    },
    {
        path: '/email',
        route: mail_routes_1.EmailRoutes,
    },
    {
        path: '/payment',
        route: payment_routes_1.PaymentRoutes,
    },
    {
        path: '/partner/policy',
        route: room_policy_route_1.policyRoutes,
    },
    {
        path: '/location',
        route: location_route_1.LocationRoutes,
    },
];
moduleRoutes.forEach(route => router.use(route.path, route.route));
exports.default = router;
