import { coerce, z } from 'zod';

export const criarChamadoSchema = z.object({
  titulo: z.string().trim().min(2).max(150),
  descricao: z.string().trim().max(2000).optional(),
  sistema_id: z.coerce.number().int().positive(),
  especialidade_id: z.coerce.number().int().positive(),
});

export const idParamSchema = z.object({
  id: coerce.number().int().positive(),
});