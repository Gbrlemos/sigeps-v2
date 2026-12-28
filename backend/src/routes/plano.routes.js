import { Router } from 'express';
import { detalhar, iniciar } from '../controllers/plano.controller.js';
import { criar as criarAtividade } from '../controllers/atividade.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';
import { exigirTipo } from '../middlewares/exigirTipo.js';

const router = Router();

router.get('/:id', exigirLogin, detalhar);
router.post('/:id/atividades', exigirLogin, exigirTipo('especialista'), criarAtividade);
router.patch('/:id/iniciar', exigirLogin, exigirTipo('especialista'), iniciar)

export default router;