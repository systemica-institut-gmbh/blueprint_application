import express from 'express';

import {
  setNecessaryCookies,
  deleteAllCookies,
  setCookie,
  deleteCookie,
} from '@blueprint/backend/api/controllers/cookie/cookieController';

const router = express.Router();

router.post('/set-necessary', setNecessaryCookies);
router.post('/set', setCookie);
router.delete('/delete-all', deleteAllCookies);
router.delete('/delete', deleteCookie);

export default router;
