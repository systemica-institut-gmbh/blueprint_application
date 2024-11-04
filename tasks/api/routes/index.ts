import express , {Router} from "express"
;
import passwordRoutes from './auth/passwordRoute';
import paymentRoutes from './payment/paymentRoute';
import scheduleRoutes from './schedule/scheduleRoute';

const router: Router = Router();

router.use('/password', passwordRoutes);
router.use('/payment', paymentRoutes);
router.use('/schedule', scheduleRoutes);

export { router };
