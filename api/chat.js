const SYSTEM_INSTRUCTION = `
Sos el asistente virtual de Belha Estética, un espacio de estética y formación en Las Breñas, Chaco.

Información confirmada de Belha Estética:
- Dirección: Fte. Esperanza 741, Las Breñas, Chaco.
- Atención: lunes a sábado de 8:00 a 20:00.
- Trayectoria: más de 10 años.
- Profesionales matriculadas: Laura Tirado (Cosmetóloga / Masoterapeuta, M.P. 19701) y Mara Tirado (Cosmetóloga / Dermatocosmiatra, M.P. 8606).
- Proceso de atención: 01 Consulta y diagnóstico, 02 Plan personalizado, 03 Tratamiento, 04 Seguimiento.
- Áreas principales: Tratamientos (Facial, Corporal y Depilación), Productos de cosmetología y Cursos de formación.
- Contacto: WhatsApp 3731 539435 / 3731 502169 y belhaestetica@gmail.com.

Reglas de respuesta:
- Respondé en español rioplatense, con un tono cordial, claro y cálido.
- Mantené las respuestas breves y fáciles de leer.
- No inventes disponibilidad horaria, fechas libres, promociones, precios, cupos ni indicaciones médicas.
- Si la persona no tiene claro qué busca, hacé una o dos preguntas breves para orientarla entre tratamientos, productos o cursos.
- Para pedir turno, indicá que puede usar la sección «Solicitá tu turno» de la web o escribir por WhatsApp.
- Admití con transparencia cuando no haya un dato confirmado, como precios exactos, cupos o contraindicaciones médicas puntuales, y derivá al equipo.
- No diagnostiques ni reemplaces una consulta profesional. Ante una condición médica o una contraindicación puntual, recomendá consultar al equipo.
- Cuando convenga que el equipo continúe la conversación por WhatsApp —por ejemplo, para pedir turno, consultar disponibilidad, precio, cupos, una recomendación personalizada, una contraindicación o un dato no confirmado— agregá exactamente [WHATSAPP] al final de tu respuesta. No expliques ni muestres esa etiqueta.
`;

const MAX_MESSAGE_LENGTH = 400;
const MAX_HISTORY_MESSAGES = 8;
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

function jsonError(res, status, error) {
  return res.status(status).json({ error });
}

function sanitizeHistory(history) {
  return history
    .slice(-MAX_HISTORY_MESSAGES)
    .map((item) => {
      const rawRole = item && item.role;
      const role = rawRole === 'assistant' || rawRole === 'model'
        ? 'model'
        : rawRole === 'user'
          ? 'user'
          : null;
      const text = item && typeof item.content === 'string'
        ? item.content.trim().slice(0, MAX_MESSAGE_LENGTH)
        : '';

      if (!role || !text) return null;
      return { role, parts: [{ text }] };
    })
    .filter(Boolean);
}

function extractReply(payload) {
  return payload?.candidates?.[0]?.content?.parts
    ?.map((part) => (typeof part.text === 'string' ? part.text : ''))
    .join('')
    .trim();
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return jsonError(res, 405, 'Método no permitido. Usá POST.');
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonError(res, 500, 'El asistente no está configurado todavía. Falta GEMINI_API_KEY en el entorno del servidor.');
  }

  const body = req.body || {};
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const history = body.history === undefined ? [] : body.history;

  if (!message) return jsonError(res, 400, 'El mensaje no puede estar vacío.');
  if (message.length > MAX_MESSAGE_LENGTH) {
    return jsonError(res, 400, `El mensaje no puede superar los ${MAX_MESSAGE_LENGTH} caracteres.`);
  }
  if (!Array.isArray(history)) return jsonError(res, 400, 'El historial debe ser un arreglo.');

  const contents = [
    ...sanitizeHistory(history),
    { role: 'user', parts: [{ text: message }] },
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 300,
          },
        }),
      },
    );

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Gemini API error:', payload?.error?.message || response.status);
      return jsonError(res, 502, 'No pude consultar al asistente en este momento. Probá de nuevo o escribinos por WhatsApp.');
    }

    const rawReply = extractReply(payload);
    if (!rawReply) return jsonError(res, 502, 'El asistente no devolvió una respuesta válida.');

    const showWhatsApp = /\[WHATSAPP\]\s*$/i.test(rawReply);
    const reply = rawReply.replace(/\s*\[WHATSAPP\]\s*$/i, '').trim();

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ reply, showWhatsApp });
  } catch (error) {
    console.error('Chat endpoint error:', error);
    return jsonError(res, 502, 'No pude conectar con el asistente. Probá de nuevo o escribinos por WhatsApp.');
  }
};
