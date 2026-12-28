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