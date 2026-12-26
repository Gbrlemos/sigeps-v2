import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool } from './config/db.js';

import usuarioRoutes from '../src/routes/usuario.routes.js';
import authRoutes from '../src/routes/auth.routes.js';
import sistemaRoutes from '../src/routes/sistema.routes.js';
import chamadoRoutes from '../src/routes/chamado.routes.js';
import especialidadeRoutes from '../src/routes/especialidade.routes.js';
import planoRoutes from '../src/routes/plano.routes.js';


const app = express();

//importação das rotas
app.use(cors());
app.use(express.json());

//chamada das rotas
app.use('/usuarios', usuarioRoutes);
app.use('/auth', authRoutes);
app.use('/sistemas', sistemaRoutes);
app.use('/chamado', chamadoRoutes);
app.use('/especialidade', especialidadeRoutes);
app.use('/planos', planoRoutes);



app.get('/saude', async (req, res) => {
    try {
        const [linhas] = await pool.query(
            'SELECT COUNT(*) AS total FROM especialidade'
        );
        res.json({ status: 'ok', especialidades: linhas[0].total });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ status: 'erro'});
    }
});

const PORTA = process.env.PORT || 3000;
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});