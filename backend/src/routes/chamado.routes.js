import { Router } from 'express';
import { criar, listar, detalhar, listarAbertos, assumir } from '../controllers/chamado.controller.js';
import { exigirLogin } from '../middlewares/exigirLogin.js';
import { exigirTipo } from '../middlewares/exigirTipo.js';
import { criar as criarPlano } from '../controllers/plano.controller.js';

const router = Router();

router.post('/', exigirLogin, exigirTipo('cliente'), criar);
router.get('/', exigirLogin, exigirTipo('cliente'), listar);
router.get('/abertos', exigirLogin, exigirTipo('especialista'), listarAbertos);
router.get('/:id', exigirLogin, exigirTipo('cliente'), detalhar);
router.patch('/:id/assumir', exigirLogin, exigirTipo('especialista'), assumir);
router.post('/:id/plano', exigirLogin, exigirTipo('especialista'), criarPlano);

export default router;