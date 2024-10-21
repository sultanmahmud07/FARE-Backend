"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.policyRoutes = void 0;
const express_1 = require("express");
const room_policy_controller_1 = require("./room-policy.controller");
const router = (0, express_1.Router)();
router.get('/', room_policy_controller_1.PolicyController.getPolicy);
router.post('/create', room_policy_controller_1.PolicyController.createPolicy);
exports.policyRoutes = router;
