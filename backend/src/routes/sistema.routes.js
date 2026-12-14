import { Router } from 'express';
import { criar, listar } from '../controllers/sistema.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';
import { exigirTipo } from '../middlewares/exigirTipo.js';

const router = Router();

router.use(exigirLogin, exigirTipo('cliente'));

router.post('/', criar);
router.get('/', listar);

export default router;