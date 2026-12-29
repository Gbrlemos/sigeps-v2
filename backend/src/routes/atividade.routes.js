import { Router } from 'express';
import { concluir } from '../controllers/atividade.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';
import { exigirTipo } from '../middlewares/exigirTipo.js';

const router = Router();

router.patch('/:id/concluir', exigirLogin, exigirTipo('especialista'), concluir);

export default router;