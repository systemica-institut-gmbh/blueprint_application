import  {Router} from "express";
import { scheduleCyclicJob } from '../../controllers/paymentController';

const router: Router = Router();

router.post('/cycle', scheduleCyclicJob)

export default router;