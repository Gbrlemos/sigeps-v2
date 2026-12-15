import { Router } from 'express';
import { listar } from '../controllers/especialidade.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';

const router = Router();

router.get('/', exigirLogin, listar);

export default router;