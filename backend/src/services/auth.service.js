import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { buscarPorEmail } from './usuario.service.js';

export async function autenticar(email, senha) {
    const usuario = await buscarPorEmail(email);
    if (!usuario) return null;

    const senhaConfere = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaConfere) return null;

    const token = jwt.sign(
        { id: usuario.id, tipo: usuario.tipo, especialidade_id: usuario.especialidade_id},
        process.env.JWT_SECRET,
        { expiresIn: '2h'}
    );

    return {
        token,
        usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            tipo: usuario.tipo,
        },
    };
    
}