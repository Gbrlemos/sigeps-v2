import { criarUsuarioSchema } from "../schemas/usuario.schema.js";
import * as usuarioService from "../services/usuario.service.js";

export async function criar(req, res){
    const validacao = criarUsuarioSchema.safeParse(req.body);

    if(!validacao.success){
        return res.status(400).json({
            erro: 'Dados Inválidos',
            detalhes: validacao.error.issues.map((problema) => ({
                campo: problema.path.join('.'),
                mensagem: problema.message,
            })),
        });
    }

    try {
        const usuario = await usuarioService.criarUsuario(validacao.data);
        return res.status(201).json(usuario);
    } catch (erro) {
        if (erro.code == 'ER_DUP_ENTRY') {
            return res.status(409).json({ erro: 'Email já cadastrado'});
        }
        if (erro.code == 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ erro: 'Especialidade inexistente'});
        }
        console.error(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}