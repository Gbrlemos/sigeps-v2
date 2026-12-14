import { z } from 'zod';

export const criarSistemaSchema = z.object({
    nome: z.string().min(2).max(100),
    tipo: z.string().max(50).optional(),
    versao: z.string().max(20).optional(),
});