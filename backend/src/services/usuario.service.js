import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';

export async function criarUsuario(dados) {
    const senhaHash = await bcrypt.hash(dados.senha, 10);

    const [resultado] = await pool.query (
        `INSERT INTO usuario
        (nome, email, senha_hash, tipo, documento, especialidade_id)
        VALUES (?,?,?,?,?,?)`,
        [
            dados.nome,
            dados.email,
            senhaHash,
            dados.tipo,
            dados.documento ?? null,
            dados.especialidade_id ?? null,
        ]
    );

    return {
        id: resultado.insertId,
        nome: dados.nome,
        email: dados.email,
        tipo: dados.tipo,
    };
}

export async function buscarPorEmail(email) {
        const [linhas] = await pool.query(
            'SELECT id, nome, email, senha_hash, tipo, especialidade_id FROM usuario where email = ?',
            [email]
        );
        return linhas[0];
    };