import { pool } from '../config/db.js';

export async function criarChamado(clienteId, dados) {
    const [sistemas] = await pool.query(
        `SELECT id FROM sistema WHERE id = ? AND cliente_id = ?`,
        [dados.sistema_id, clienteId]
    )
    if (sistemas.length === 0) { return 'Sistema inválido'};

    const [especialidades] = await pool.query(
        `SELECT id FROM especialidade WHERE id = ?`,
        [dados.especialidade_id]
    )
    if (especialidades.length === 0) {return 'Especialidade inválida'};

    const [resultado] = await pool.query(
        `INSERT INTO chamado (titulo, descricao, cliente_id, sistema_id, especialidade_id)
        VALUES (?, ?, ?, ?, ?)`,
        [dados.titulo, dados.descricao ?? null, clienteId, dados.sistema_id, dados.especialidade_id]
    );

    return {
        id: resultado.insertId,
        titulo: dados.titulo,
        descricao: dados.descricao ?? null,
        sistema_id: dados.sistema_id,
        especialidade_id: dados.especialidade_id,
        status: 'aberto',
    };

}