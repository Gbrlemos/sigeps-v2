import { criarSistemaSchema } from "../schemas/sistema.schema.js";
import * as sistemaService from "../services/sistema.service.js";

export async function criar(req, res){
    const validacao = criarSistemaSchema.safeParse(req.body);

    if(!validacao.success){
        return res.status(400).json({
            erro: 'Dados inválidos',
            detalhes: validacao.error.issues.map((problema)=>({
                campo: problema.path.join('.'),
                mensagem: problema.message,
            })),
        });
    }

    try {
        const sistema = await sistemaService.criarSistema(
            validacao.data,
            req.usuario.id
        );
        return res.status(202).json(sistema);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}

export async function listar(req, res){
    try{
        const sistemas = await sistemaService.listarPorCliente(req.usuario.id);
        return res.json(sistemas);
    } catch (erro) {
        console.error(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}