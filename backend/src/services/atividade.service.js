import { pool } from '../config/db.js';
import { buscarPlanoDoEspecialista } from './plano.service.js';

export async function criarAtividade(planoId, especialistaId, dados){
    const plano = await buscarPlanoDoEspecialista(planoId, especialistaId);
    if (!plano) return 'PLANO_NAO_ENCONTRADO';
    if (plano.status === 'concluido' || plano.status === 'cancelado'){
        return 'PLANO_ENCERRADO';
    }

    const [resultado] = await pool.query(
        `INSERT INTO atividade (descricao, inicio, fim, plano_id)
        VALUES (?, ?, ?, ?)`,
        [dados.descricao, dados.inicio ?? null, dados.fim ?? null, planoId]
    );

    return{
        id: resultado.insertId,
        descricao: dados.descricao,
        inicio: dados.inicio ?? null,
        fim: dados.fim ?? null,
        status: 'pendente',
        plano_id: planoId,
    };
}

export async function concluirAtividade(atividadeId, especialistaId){
    const conexao = await pool.getConnection();

    try{
        await conexao.beginTransaction();

        const [linhas] = await conexao.query(
            `SELECT atividade.status, plano.id AS plano_id,
            plano.status AS plano_status, chamado.id AS chamado_id
            FROM atividade
            JOIN plano ON plano.id = atividade.plano_id
            JOIN chamado ON chamado.id = plano.chamado_id
            WHERE atividade.id = ? AND chamado.especialista_id = ?
            FOR UPDATE`,
            [atividadeId, especialistaId]
        );

        const atividade = linhas[0];

        let falha;
        if(!atividade) falha = 'ATIVIDADE_NAO_ENCONTRADA';
        else if(atividade.plano_status !== 'em_andamento') falha = 'PLANO_NAO_EM_ANDAMENTO';
        else if(atividade.status !== 'pendente') falha = 'ATIVIDADE_NAO_PENDENTE';

        if(falha){
            await conexao.rollback();
            return falha;
        }

        await conexao.query(
            `UPDATE atividade SET status = 'concluida' WHERE id = ?`,
            [atividadeId]
        );

        const [contagem] = await conexao.query(
            `SELECT COUNT(*) AS total FROM atividade
            WHERE plano_id = ? AND status NOT IN ('concluida', 'cancelada')`,
            [atividade.plano_id]
        );

        const planoConcluido = contagem[0].total === 0;

        if(planoConcluido){
            await conexao.query(
                `UPDATE plano SET status = 'concluido' WHERE id = ?`,
            [atividade.plano_id]
            );

            await conexao.query(
                `UPDATE chamado SET status = 'concluido' WHERE id = ?`,
                [atividade.chamado_id]
            );
        }

        await conexao.commit();
        return{ id: atividadeId, status: 'concluida', plano_concluido: planoConcluido };
    } catch (erro) {
        await conexao.rollback();
        throw(erro);
    } finally {
        conexao.release();
    }
}