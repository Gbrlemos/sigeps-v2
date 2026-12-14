import { Router } from 'express';
import { login, me } from '../controllers/auth.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';

const router = Router();

router.post('/login', login);
router.get('/me', exigirLogin, me);

export default router;