import { z } from 'zod';
import { data } from './data.schema.js';



export const criarPlanoSchema = z.object({
    nome: z.string().trim().min(1).max(100),
    descricao: z.string().trim().max(1000).optional(),
    data_inicio: data.optional(),
    data_fim: data.optional(),
}).refine(
    (d) => !d.data_inicio || !d.data_fim || d.data_fim >= d.data_inicio,
    { message: 'data_fim não pode ser antes da data_inicio' }
);