# Belha Estética

## Chatbot de atención

El sitio incluye un widget flotante de atención que llama al endpoint serverless `/api/chat`. El endpoint usa la API de Gemini desde el servidor, por lo que la clave nunca se expone en HTML, CSS ni JavaScript del frontend.

### Configuración en Vercel

1. Creá una API key de Gemini desde Google AI Studio.
2. En el proyecto de Vercel, abrí **Settings → Environment Variables**.
3. Agregá `GEMINI_API_KEY` con la clave como valor y habilitala para los entornos que vayas a publicar (Preview y/o Production).
4. Opcionalmente, agregá `GEMINI_MODEL` si querés usar otro modelo disponible; por defecto se usa `gemini-2.5-flash-lite`.
5. Guardá la variable y hacé un nuevo deploy. Las variables no se incorporan al repositorio.

### Prueba local

Vercel debe ejecutar la carpeta `api/` como función serverless. Con la CLI de Vercel instalada, desde la raíz del proyecto:

```bash
vercel dev
```

Configurá `GEMINI_API_KEY` en el entorno local que use Vercel y probá el endpoint:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"¿Qué tratamientos ofrecen?","history":[]}'
```

Después abrí `http://localhost:3000/index.html` y verificá el botón del asistente, el estado “Escribiendo…” y la derivación a WhatsApp. No abras las páginas con `file://`, porque el widget necesita llamar a `/api/chat`.

### Antes de publicar

- Confirmá que `GEMINI_API_KEY` exista en el entorno correcto de Vercel y que no esté escrita en ningún archivo del repositorio.
- Revisá que `/api/chat` responda `405` para métodos distintos de `POST` y valide mensajes de más de 400 caracteres.
- Probá el widget en móvil y escritorio junto al botón existente de WhatsApp y al formulario “Solicitá tu turno”.
- Verificá los límites y la disponibilidad del modelo configurado en tu cuenta de Gemini antes de producción.
