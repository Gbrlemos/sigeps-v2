import { criarAtividadeSchema } from "../schemas/atividade.schema.js";
import { idParamSchema } from "../schemas/chamado.schema.js";
import { criarAtividade, concluirAtividade } from "../services/atividade.service.js";

export async function criar(req, res){
    const params = idParamSchema.safeParse(req.params);
    if (!params.success) return res.status(400).json({ erro: 'Id inválido'});

    const corpo = criarAtividadeSchema.safeParse(req.body);
    if (!corpo.success) return res.status(400).json({ erro: 'Dados inválidos'});

    try {
        const resultado = await criarAtividade(params.data.id, req.usuario.id, corpo.data)
        
        if(resultado === 'PLANO_NAO_ENCONTRADO') {
            return res.status(404).json({ erro: 'Plano não encontrado'});
        }
        if(resultado === 'PLANO_ENCERRADO'){
            return res.status(404).json({ erro: 'Plano encerrado não aceita atividades'});
        }

        return res.status(201).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}

export async function concluir(req, res) {
    const params = idParamSchema.safeParse(req.params);
    if(!params) return res.status(400).json({ erro: 'Id inválido'});

    try{
        const resultado = await concluirAtividade(params.data.id, req.usuario.id);

        if(resultado === 'ATIVIDADE_NAO_ENCONTRADA'){
            return res.status(404).json({ erro: 'Atividade não encontrada'});
        }
        if(resultado === 'PLANO_NAO_EM_ANDAMENTO'){
            return res.status(409).json({ erro: 'O plano não está em andamento'});
        }
        if(resultado === 'ATIVIDADE_NAO_PENDENTE'){
            return res.status(409).json({ erro: 'A atividade não está pendente'});
        }

        return res.status(200).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}