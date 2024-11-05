import express , {Router} from "express"
;
import paymentWebhookRoutes from '@blueprint/tasks/api/routes/payment/paymentWebhookRoutes';

const webhookRoutes: Router = express.Router();

webhookRoutes.use('/payment', paymentWebhookRoutes);

export { webhookRoutes };
