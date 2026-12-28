import { number, z } from 'zod';

export const data = z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'use o formato AAAA-MM-DD')
    .refine((texto)=>{
        const d = new Date(texto);
        return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === texto;
    }, {message: 'Essa data não existe'});