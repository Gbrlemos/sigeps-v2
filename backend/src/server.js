import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { pool } from './config/db.js';

import usuarioRoutes from './routes/usuario.routes.js';
import authRoutes from './routes/auth.routes.js';
import sistemaRoutes from './routes/sistema.routes.js';
import chamadoRoutes from './routes/chamado.routes.js';
import especialidadeRoutes from './routes/especialidade.routes.js';
import planoRoutes from './routes/plano.routes.js';
import atividadeRoutes from './routes/atividade.routes.js';


const app = express();

//importação das rotas
app.use(cors());
app.use(express.json());

//chamada das rotas
app.use('/usuarios', usuarioRoutes);
app.use('/auth', authRoutes);
app.use('/sistemas', sistemaRoutes);
app.use('/chamados', chamadoRoutes);
app.use('/especialidades', especialidadeRoutes);
app.use('/planos', planoRoutes);
app.use('/atividades', atividadeRoutes);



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