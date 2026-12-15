import { listarEspecialidades } from "../services/especialidade.service.js";

export async function listar(req, res){
    try{
        const especialidades = await listarEspecialidades();
        return res.status(200).json(especialidades);
    } catch (erro) {
        console.log(erro);
        return res.status(500).json({ erro: 'Erro interno do servidor'});
    }
}