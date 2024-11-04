import express , {Router} from "express"
;
import { scheduleWebhookEvents  } from '../../controllers/paymentController';

const router: Router = Router();

router.post('/events', scheduleWebhookEvents)

export default router;