import { pool } from '../config/db.js';

export async function listarEspecialidades(){
    const [linhas] = await pool.query(
        'SELECT id, nome, descricao FROM especialidade ORDER BY nome'
    );
    return linhas;
}