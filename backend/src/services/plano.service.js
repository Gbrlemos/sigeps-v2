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
        DATE_FORMAT(plano.data_inicio, '%Y-%m -%d') AS data_inicio,
        DATE_FORMAT(plano.data_fim, '%Y-%m -%d') AS data_fim,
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

export async function buscarPlanoDoEspecialista(planoId, especialistaId){
    const [planos] = await pool.query(
        `SELECT plano.id, plano.status
        FROM plano
        JOIN chamado ON chamado.id = plano.chamado_id
        WHERE plano.id = ? AND chamado.especialista_id = ?`,
        [planoId, especialistaId]
    );
    return planos[0];
}

export async function iniciarPlano(planoId, especialistaId){
    const plano = await buscarPlanoDoEspecialista(planoId, especialistaId);
    if (!plano) return 'PLANO_NAO_ENCONTRADO';
    if (plano.status !== 'planejado') return 'PLANO_NAO_PLANEJADO';

    const [contagem] = await pool.query(
        `SELECT COUNT(*) AS total FROM atividade
        WHERE plano_id = ? AND status <> 'cancelada'`,
        [planoId]
    );

    if(contagem[0].total === 0) return 'PLANO_SEM_ATIVIDADE';

    const [resultado] = await pool.query(
        `UPDATE plano SET status = 'em_andamento'
        WHERE id = ? AND plano.status = 'planejado'`,
        [planoId]
    );

    if(resultado.affectedRows === 0) return 'PLANO_NAO_ENCONTRADO';

    return{ id: planoId, status: 'em_andamento'};
}