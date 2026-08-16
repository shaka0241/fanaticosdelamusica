import { z } from "zod";

// Acepta "Nombre <correo@dominio.com>" o solo "correo@dominio.com"
const emailOrNamed = z
  .string()
  .regex(
    /^([^<>]*<)?[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+>?$/,
    'Debe ser un correo o "Nombre <correo>" válido',
  );

export const envSchema = z.object({
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY es requerida"),
  EMAIL_TO: z.email("EMAIL_TO debe ser un correo válido"),
  EMAIL_FROM: emailOrNamed.optional(),
});

export type Env = z.infer<typeof envSchema>;

export function getEnv(): Env {
  const parsed = envSchema.safeParse(import.meta.env);
  if (!parsed.success) {
    const missing = parsed.error.issues
      .map((issue) => issue.path.join("."))
      .join(", ");
    throw new Error(`Configuración de entorno inválida. Revisa: ${missing}`);
  }
  return parsed.data;
}
