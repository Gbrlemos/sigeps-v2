import { loginSchema } from "../schemas/auth.schema.js";
import * as authService from "../services/auth.service.js";

export async function login(req, res) {
    const validacao = loginSchema.safeParse(req.body);

    if(!validacao.success){
        return res.status(400).json({ erro: 'Dados inválidos'});
    }

    try{
        const resultado = await authService.autenticar(
            validacao.data.email,
            validacao.data.senha
        );
        
        if(!resultado){
            return res.status(400).json({ erro: 'Email ou senha inválidos'});
        }

        return res.json(resultado);
    } catch(erro) {
        console.error(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}

export function me(req, res) {
    return res.json(req.usuario);
}