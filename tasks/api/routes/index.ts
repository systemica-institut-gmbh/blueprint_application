import {Router} from "express"
;
import passwordRoutes from '@blueprint/tasks/api/routes/auth/passwordRoute';
import paymentRoutes from '@blueprint/tasks/api/routes/payment/paymentRoute';
import scheduleRoutes from '@blueprint/tasks/api/routes/schedule/scheduleRoute';

const router: Router = Router();

router.use('/password', passwordRoutes);
router.use('/payment', paymentRoutes);
router.use('/schedule', scheduleRoutes);

export { router };
