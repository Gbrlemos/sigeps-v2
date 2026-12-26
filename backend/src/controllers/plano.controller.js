import { criarPlanoSchema } from "../schemas/plano.schema.js";
import { idParamSchema } from "../schemas/chamado.schema.js";
import { criarPlano, buscarPlano } from "../services/plano.service.js";

export async function criar(req, res) {
    const validacao = idParamSchema.safeParse(req.params);
    if(!validacao.success){
        return res.status(402).json({ erro: 'Id inválido'});
    }

    const corpo = criarPlanoSchema.safeParse(req.body);
    if(!corpo.success){
        return res.status(402).json({ erro: 'Dados inválidos'});
    }

    try {
        const resultado = await criarPlano(req.params.id, req.usuario.id, corpo.data)

        if(resultado === "CHAMADO_NAO_ENCONTRADO"){
            return res.status(404).json({ erro: 'Chamado não encontrado'});
        }

        if(resultado === "PLANO_JA_EXISTE"){
            return res.status(409).json({ erro: 'Esse chamado já possui um plano'});
        }

        return res.status(200).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}

export async function detalhar(req, res){
    const params = idParamSchema.safeParse(req.params)
    if(!params.success){
        return res.status(400).json({ erro: 'ID inválido'});
    }

    try {
        const resultado = await buscarPlano(req.usuario, params.data.id);

        if(resultado === 'PLANO_NAO_ENCONTRADO'){
            return res.status(404).json({ erro: 'Plano não encontrado'});
        }

        return res.status(200).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}