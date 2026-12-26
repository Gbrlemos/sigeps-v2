import { Router } from 'express';
import { detalhar } from '../controllers/plano.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';

const router = Router();

router.get('/:id', exigirLogin, detalhar);

export default router;