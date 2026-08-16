import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { contactSchema } from '../../domain/FormSchema';
import { getEnv } from '../../domain/env';

export const POST: APIRoute = async ({ request }) => {
  try {
    const env = getEnv();
    const resend = new Resend(env.RESEND_API_KEY);

    const rawData = await request.json();

    // 1. Protección Anti-Spam (Honeypot)
    if (rawData._gotcha) {
      // Si el campo invisible tiene datos, es un bot. Retornamos 200 para engañarlo sin enviar el correo.
      return new Response(JSON.stringify({ success: true, message: 'Message sent' }), { status: 200 });
    }

    // 2. Validación de backend estricta usando Zod
    const validation = contactSchema.safeParse(rawData);
    if (!validation.success) {
      const details = validation.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return new Response(JSON.stringify({ error: 'Faltan datos o tienen un formato incorrecto', details }), { status: 400 });
    }

    const data = validation.data;

    const { data: response, error } = await resend.emails.send({
      from: env.EMAIL_FROM || 'Fanaticos de la musica <onboarding@resend.dev>',
      to: [env.EMAIL_TO],
      replyTo: data.email && data.email !== '' ? data.email : undefined,
      subject: `Nuevo anunciante: ${data.company || data.name}`,
      html: `
        <h2>Tienes un nuevo posible anunciante</h2>
        <p><strong>Nombre:</strong> ${escapeHtml(data.name)}</p>
        <p><strong>Empresa:</strong> ${escapeHtml(data.company)}</p>
        <p><strong>Teléfono:</strong> ${escapeHtml(data.phone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email || 'N/A')}</p>
        <br/>
        <h3>Mensaje:</h3>
        <p>${escapeHtml(data.message)}</p>
      `,
    });

    if (error) {
      console.error('Error al enviar el correo:', error);
      return new Response(JSON.stringify({ error: 'No fue posible enviar el mensaje' }), { status: 400 });
    }

    return new Response(JSON.stringify(response), { status: 200 });
  } catch (error) {
    console.error('Error en /api/contact:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), { status: 500 });
  }
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}