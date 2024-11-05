import express , {Router} from "express"
;
import { scheduleForgotPasswordEmail, scheduleResetPasswordEmail } from '../../controllers/authController';

const router: Router = Router();

router.post('/forgot-password', scheduleForgotPasswordEmail)
router.post('/reset-password', scheduleResetPasswordEmail)

export default router;