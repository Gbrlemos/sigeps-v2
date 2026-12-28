import { z } from 'zod';
import { data } from './data.schema.js';

export const criarAtividadeSchema = z.object({
    descricao: z.string().trim().min(1).max(1000),
    inicio: data.optional(),
    fim: data.optional(),
}).refine(
    (a) => !a.inicio || !a.fim || a.fim >= a.inicio,
    {message: 'fim não pode ser antes do inicio'}
);