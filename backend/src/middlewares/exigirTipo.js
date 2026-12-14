export function exigirTipo(...tiposPermitidos){
    return(req, res, next) => {
        if(!tiposPermitidos.includes(req.usuario.tipo)) {
            return res.status(403).json({ erro: 'Você não tem permissão para esta ação'});
        }
        next();
    };
}