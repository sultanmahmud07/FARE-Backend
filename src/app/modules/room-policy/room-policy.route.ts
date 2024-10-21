import { Router } from 'express';
import { PolicyController } from './room-policy.controller';

const router = Router();

router.get('/', PolicyController.getPolicy);
router.post('/create', PolicyController.createPolicy);

export const policyRoutes = router;
