import { criarAtividadeSchema } from "../schemas/atividade.schema.js";
import { idParamSchema } from "../schemas/chamado.schema.js";
import { criarAtividade } from "../services/atividade.service.js";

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
        if(resultado === 'PLANO ENCERRADO'){
            return res.status(404).json({ erro: 'Plano encerrado não aceita atividades'});
        }

        return res.status(201).json(resultado);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}