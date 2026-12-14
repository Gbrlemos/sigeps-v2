import { Router } from 'express';
import { criar } from '../controllers/chamado.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';
import { exigirTipo } from '../middlewares/exigirTipo.js';

const router = Router();

router.post('/', exigirLogin, exigirTipo('cliente'), criar);

export default router;