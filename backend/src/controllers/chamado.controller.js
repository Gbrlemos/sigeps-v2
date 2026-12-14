import { criarChamadoSchema } from "../schemas/chamado.schema.js";
import { criarChamado } from "../services/chamado.service.js";

export async function criar(req, res) {
    const validacao = criarChamadoSchema.safeParse(req.body);
    if (!validacao.success){
        return res.status(400).json({erro: 'Dados invalidos'});
    }
    try {
        const resultado = await criarChamado(req.usuario.id, validacao.data);

        if (resultado === 'SISTEMA_INVALIDO') {
            return res.status(400).json({ erro: 'Sistema não encontrado'});
        }

        if (resultado === 'ESPECIALIDADE_INVALIDA') {
            return res.status(400).json({ erro: 'Especialidade não encontrada'});
        }

        return res.status(201).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}