import express , {Router} from "express"
;
import { scheduleCyclicJob } from '@tasks/api/controllers/paymentController';

const router: Router = Router();

router.post('/cycle', scheduleCyclicJob)

export default router;