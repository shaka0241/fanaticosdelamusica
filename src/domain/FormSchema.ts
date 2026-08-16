import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, "El nombre debe tener al menos 2 caracteres"),
  company: z.string().trim().min(2, "El nombre de la empresa es requerido"),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s()+.-]+$/, "Ingrese un número de teléfono válido")
    .refine((value) => value.replace(/\D/g, '').length >= 10, "Ingrese un número de teléfono válido (mín. 10 dígitos)"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .optional()
    .or(z.literal(''))
    .refine((value) => value === '' || z.email().safeParse(value).success, "Correo electrónico inválido"),
  message: z.string().trim().min(10, "El mensaje debe ser más detallado (mín. 10 caracteres)"),
  _gotcha: z.string().optional(), // Honeypot trap para bots
});

export type ContactFormData = z.infer<typeof contactSchema>;
