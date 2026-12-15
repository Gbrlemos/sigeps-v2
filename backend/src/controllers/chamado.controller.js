import { criarChamadoSchema, idParamSchema } from "../schemas/chamado.schema.js";
import { criarChamado, listarChamado, buscarChamado } from "../services/chamado.service.js";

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

export async function listar(req, res){
    try {
        const chamados = await listarChamado(req.usuario.id);
        return res.status(200).json(chamados);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}

export async function detalhar(req, res) {
    const validacao = idParamSchema.safeParse(req.params);
    if(!validacao.success) {
        return res.status(400).json({erro: 'Id inválido'});
    }

    try {
        const resultado = await buscarChamado(req.usuario.id, validacao.data.id);
        
        if (resultado == 'CHAMADO_NAO_ENCONTRADO'){
            return res.status(404).json({ erro: 'Chamado não encontrado'});
        }
        
        return res.status(200).json(resultado);
    } catch (erro){
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}