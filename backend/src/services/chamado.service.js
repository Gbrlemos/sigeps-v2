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

export async function listarChamado(clienteId){
    const [linhas] = await pool.query(
        `SELECT chamado.criado_em ,chamado.id, chamado.titulo, sistema.nome AS sistema_nome, chamado.status, especialidade.nome AS especialidade_nome
        FROM chamado
        JOIN sistema ON sistema.id = chamado.sistema_id
        JOIN especialidade ON especialidade.id = chamado.especialidade_id
        WHERE chamado.cliente_id = ?
        ORDER BY chamado.criado_em DESC;
        `,
        [clienteId]
    ) 
    return linhas;
}

export async function buscarChamado(cleinteId, chamadoId){
    const [linhas] = await pool.query(
        `SELECT chamado.id, chamado.titulo, chamado.status, chamado.criado_em,
        sistema.nome AS sistema_nome,
        especialidade.nome AS especialidade_nome
        FROM chamado
        JOIN sistema ON sistema.id = chamado.sistema_id
        JOIN especialidade ON especialidade.id = chamado.especialidade_id
        WHERE chamado.id = ? AND chamado.cliente_id = ?`,
        [chamadoId, cleinteId]
    );

    if(linhas.length === 0){
        return 'CHAMADO_NAO_ENCONTRADO';
    }

    return linhas[0];
}