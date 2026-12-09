import { z } from 'zod';

export const  criarUsuarioSchema = z
    .object({
        nome: z.string().min(2).max(100),
        email: z.email().max(150),
        senha: z.string().min(8).max(72),
        tipo: z.enum(['cliente', 'especialista']),
        documento: z.string().max(20).optional(),
        especialidade_id: z.number().int().positive().optional(),
    })
    .refine(
        (dados) =>
            dados.tipo === 'especialista'
                ? dados.especialidade_id !== undefined
                : dados.especialidade_id === undefined,
            {
                message: 'Especialidade precisa de especialidade id; cliente não deve ter.',
                path: ['especialidade_id'],
            }
    );