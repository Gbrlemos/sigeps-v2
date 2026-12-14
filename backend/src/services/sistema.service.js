import { pool } from '../config/db.js';

export async function criarSistema(dados, clienteId){
    const [resultado] = await pool.query(
        'INSERT INTO sistema (nome, tipo, versao, cliente_id) VALUES (?, ?, ?, ?)',
        [dados.nome, dados.tipo ?? null, dados.versao ?? null, clienteId]
    );

    return {
        id: resultado.insertId,
        nome: dados.nome,
        tipo: dados.tipo ?? null,
        versao: dados.versao ?? null,
    };
}

export async function listarPorCliente(clienteId) {
    const [linhas] = await pool.query(
        'SELECT id, nome, tipo, versao, criado_em, atualizado_em FROM sistema WHERE cliente_id = ? ORDER BY nome',
        [clienteId]
    );
    return linhas;
}