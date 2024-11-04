import express , {Router} from "express"
;
import { scheduleAdHocPayment, scheduleSubscriptionPayment, scheduleCancelSubscriptionPayment, scheduleCyclicJob } from '../../controllers/paymentController';

const router: Router = Router();

router.post('/ad-hoc', scheduleAdHocPayment)
router.post('/subscription', scheduleSubscriptionPayment)
router.post('/cancel-subscription', scheduleCancelSubscriptionPayment)


export default router;