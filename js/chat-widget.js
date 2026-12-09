(function () {
  const MAX_MESSAGE_LENGTH = 400;
  const WHATSAPP_PHONE = '5493731539435';

  function createWidget() {
    if (document.querySelector('[data-belha-chat]')) return;

    const widget = document.createElement('div');
    widget.className = 'belha-chat-widget';
    widget.dataset.belhaChat = '';
    widget.innerHTML = `
      <section class="belha-chat-panel" id="belha-chat-panel" role="dialog" aria-labelledby="belha-chat-title" hidden>
        <header class="belha-chat-header">
          <div>
            <span class="belha-chat-eyebrow">Atención Belha</span>
            <h2 id="belha-chat-title">Asistente Belha</h2>
          </div>
          <button class="belha-chat-close" type="button" aria-label="Cerrar asistente">×</button>
        </header>
        <div class="belha-chat-messages" data-chat-messages role="log" aria-live="polite" aria-relevant="additions">
          <div class="belha-chat-message belha-chat-message--assistant">
            <div class="belha-chat-bubble">Hola, soy el asistente de Belha. ¿Querés orientación sobre tratamientos, productos, cursos o cómo pedir tu turno?</div>
          </div>
        </div>
        <form class="belha-chat-form" data-chat-form>
          <label class="sr-only" for="belha-chat-input">Escribí tu consulta</label>
          <div class="belha-chat-input-row">
            <textarea id="belha-chat-input" name="message" rows="1" maxlength="400" placeholder="Escribí tu consulta..." required></textarea>
            <button class="belha-chat-send" type="submit" aria-label="Enviar consulta">↗</button>
          </div>
          <p class="belha-chat-status" data-chat-status aria-live="polite"></p>
        </form>
      </section>
      <button class="belha-chat-launcher" type="button" aria-label="Abrir asistente de Belha Estética" aria-expanded="false" aria-controls="belha-chat-panel">
        <span aria-hidden="true">✦</span>
      </button>`;

    document.body.appendChild(widget);
    return widget;
  }

  function initChat() {
    const widget = createWidget();
    if (!widget) return;

    const launcher = widget.querySelector('.belha-chat-launcher');
    const panel = widget.querySelector('.belha-chat-panel');
    const closeButton = widget.querySelector('.belha-chat-close');
    const form = widget.querySelector('[data-chat-form]');
    const input = widget.querySelector('#belha-chat-input');
    const sendButton = widget.querySelector('.belha-chat-send');
    const status = widget.querySelector('[data-chat-status]');
    const messagesElement = widget.querySelector('[data-chat-messages]');
    const history = [];
    let loadingMessage;

    function setOpen(open) {
      panel.hidden = !open;
      launcher.setAttribute('aria-expanded', String(open));
      widget.classList.toggle('is-open', open);
      if (open) window.setTimeout(() => input.focus(), 0);
    }

    function scrollToLatest() {
      messagesElement.scrollTop = messagesElement.scrollHeight;
    }

    function appendMessage(text, role, showWhatsApp, originalQuestion) {
      const messageElement = document.createElement('div');
      messageElement.className = `belha-chat-message belha-chat-message--${role}`;

      const bubble = document.createElement('div');
      bubble.className = 'belha-chat-bubble';
      bubble.textContent = text;
      messageElement.appendChild(bubble);

      if (showWhatsApp) {
        const whatsappWrap = document.createElement('div');
        whatsappWrap.className = 'belha-chat-whatsapp';
        const whatsappLink = document.createElement('a');
        whatsappLink.target = '_blank';
        whatsappLink.rel = 'noopener noreferrer';
        whatsappLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`Hola Belha Estética, quiero continuar esta consulta: ${originalQuestion}`)}`;
        whatsappLink.textContent = 'Continuar por WhatsApp ↗';
        whatsappWrap.appendChild(whatsappLink);
        messageElement.appendChild(whatsappWrap);
      }

      messagesElement.appendChild(messageElement);
      scrollToLatest();
      return messageElement;
    }

    function setLoading(loading) {
      sendButton.disabled = loading;
      input.disabled = loading;
      status.textContent = loading ? 'Escribiendo…' : '';
      if (loading) {
        loadingMessage = document.createElement('div');
        loadingMessage.className = 'belha-chat-message belha-chat-message--assistant belha-chat-message--loading';
        loadingMessage.innerHTML = '<div class="belha-chat-bubble">Escribiendo<span aria-hidden="true">…</span></div>';
        messagesElement.appendChild(loadingMessage);
        scrollToLatest();
      } else if (loadingMessage) {
        loadingMessage.remove();
        loadingMessage = null;
      }
    }

    launcher.addEventListener('click', () => setOpen(panel.hidden));
    closeButton.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) setOpen(false);
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const message = input.value.trim();
      if (!message || message.length > MAX_MESSAGE_LENGTH || sendButton.disabled) return;

      const previousHistory = history.slice(-8);
      appendMessage(message, 'user');
      input.value = '';
      setLoading(true);

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, history: previousHistory }),
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || 'No se pudo enviar la consulta.');

        history.push({ role: 'user', content: message });
        history.push({ role: 'assistant', content: payload.reply });
        appendMessage(payload.reply, 'assistant', Boolean(payload.showWhatsApp), message);
      } catch (error) {
        appendMessage(error.message || 'No pude responder en este momento. Probá de nuevo o escribinos por WhatsApp.', 'assistant');
      } finally {
        setLoading(false);
        input.disabled = false;
        input.focus();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChat);
  else initChat();
})();
