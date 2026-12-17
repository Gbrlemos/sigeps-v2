import jwt from 'jsonwebtoken';

export function exigirLogin(req, res, next) {
    const cabecalho = req.headers.authorization;

    if (!cabecalho || !cabecalho.startsWith('Bearer ')) {
        return res.status(401).json({ erro: 'Token nao informado' });
    }

    const token = cabecalho.slice(7);

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = {id: payload.id, tipo: payload.tipo, especialidade_id: payload.especialidade_id ?? null,};
        next();
    } catch (erro) {
        return res.status(401).json({ erro: 'Token inválido ou expirado'});
    }
}