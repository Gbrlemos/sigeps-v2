import { pool } from '../config/db.js';

export async function criarPlano(chamadoId, especialistaId, dados){
    const [chamados] = await pool.query(
        `SELECT id FROM chamado
        WHERE id = ? AND especialista_id = ? AND status = 'em_andamento'`,
        [chamadoId, especialistaId]
    );
    if (chamados.length === 0){
        return 'CHAMADO_NAO_ENCONTRADO';
    }

    try {
        const [resultado] = await pool.query(
            `INSERT INTO plano (nome, descricao, data_inicio, data_fim, chamado_id)
            VALUES (?, ?, ?, ?, ?)`,
            [
            dados.nome,
            dados.descricao,
            dados.data_inicio,
            dados.data_fim,
            chamadoId
            ]
        );
        return {
            id: resultado.insertId,
            nome: dados.nome,
            descricao: dados.descricao ?? null,
            data_inicio: dados.data_inicio ?? null,
            data_fim: dados.data_fim ?? null,
            status: 'planejado',
            chamado_id: chamadoId,
        };
    } catch (erro) {
        if( erro.code === 'ER_DUP_ENTRY'){
            return 'PLANO_JA_EXISTE';
        }
        throw erro;
    }
}

export async function buscarPlano(usuario, planoId){
    const coluna = usuario.tipo === 'cliente' ? 'cliente_id' : 'especialista_id';

    const[planos] = await pool.query(
        `SELECT plano.id, plano.nome, plano.descricao,
        DATE_FORMAT(plano.data_inicio, '%y -%m -%d') AS data_inicio,
        DATE_FORMAT(plano.data_fim, '%y -%m -%d') AS data_fim,
        plano.status, plano.criado_em,
        chamado.id AS chamado_id, chamado.titulo AS chamado_titulo
        FROM plano
        JOIN chamado ON chamado.id = plano.chamado_id
        WHERE plano.id = ? AND chamado.${coluna} = ?`,
        [planoId, usuario.id]
    );

    if(planos.length === 0) {
        return "PLANO_NAO_ENCONTRADO";
    }

    const[atividades] = await pool.query(
        `SELECT id, descricao,
        DATE_FORMAT(inicio, '%Y-%m-%d') AS inicio,
        DATE_FORMAT(fim, '%Y-%m-%d') AS fim,
        status
        FROM atividade
        WHERE plano_id = ?
        ORDER BY id ASC
        `,
        [planoId]
    );

    return{ ...planos[0], atividades };
}