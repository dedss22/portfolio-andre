/* ==========================================================================
   I.Amigo — Live Conversational AI Page Controller (i-amigo.html)
   Delegates conversational state, Groq Worker / Local Friend Mode, markdown
   rendering, and sessionStorage persistence to window.IAmigoEngine.
   ========================================================================== */
(function () {
  'use strict';

  if (window.__iamigoPortfolioInit) return;
  window.__iamigoPortfolioInit = true;

  var engine = window.IAmigoEngine;
  if (!engine) return;

  var CONTACT_URL = 'contact.html';

  var PAGE_I18N = {
    pt: {
      doc_title: 'I.Amigo — Sua I.A Amiga! | André Carvalho',
      ia_page_title: 'I.Amigo — Sua I.A Amiga!',
      ia_sec_label: '01 • Como a I.Amigo funciona',
      ia_sec_title: 'Conversa natural ao vivo com proxy seguro na borda',
      ia_sec_intro: 'Projetada para soar acolhedora desde o primeiro "oi", mantendo zero segredos no navegador e continuidade mesmo sob limite de requisições.',
      ia_c1_num: '01 / PERSONALIDADE & TOM',
      ia_c1_title: 'Personalidade antes de vendas',
      ia_c1_desc: 'Acolhedora, leve e curiosa para falar de café, música, rotina ou código sem empurrar orçamento. Só menciona o estúdio com link discreto para contato se o visitante trouxer um projeto digital.',
      ia_c2_num: '02 / EDGE PROXY & CORS',
      ia_c2_title: 'Cloudflare Worker Proxy',
      ia_c2_desc: 'As mensagens vão direto para o Worker em produção com validação de origem (CORS) e limite de histórico. A chave da API permanece protegida nos Secrets da Cloudflare, nunca exposta no navegador.',
      ia_c3_num: '03 / INFERÊNCIA & FALLBACK',
      ia_c3_title: 'Groq Free Tier (GPT-OSS 120B)',
      ia_c3_desc: 'Inferência ultrarrápida com openai/gpt-oss-120b e fallback automático de modelos via API da Groq. Se a cota gratuita (429) ou a rede oscilar, o chat alterna para o Modo Amigo Local sem interromper o papo.',
      ia_repo_link: 'Ver código-fonte no GitHub (dedss22/i-amigo) ↗',
      ia_cta_label: '02 • Próximo Passo',
      ia_cta_title: 'Quer integrar IA, automações ou uma experiência sob medida no seu site?',
      ia_cta_desc: 'Construo interfaces web rápidas, assistentes conectados com segurança na borda e sistemas completos para o seu negócio.'
    },
    en: {
      doc_title: 'I.Amigo — Your Friendly A.I! | André Carvalho',
      ia_page_title: 'I.Amigo — Your Friendly A.I!',
      ia_sec_label: '01 • How I.Amigo works',
      ia_sec_title: 'Live natural conversation with a secure edge proxy',
      ia_sec_intro: 'Designed to feel warm and human from the very first "hi", keeping zero secrets in the browser and staying responsive even under rate limits.',
      ia_c1_num: '01 / PERSONALITY & TONE',
      ia_c1_title: 'Personality before sales',
      ia_c1_desc: 'Warm, lighthearted and curious — ready to chat about coffee, music, daily life or code without pushing a pitch. It only gently mentions the studio and contact page if the visitor brings up a digital project.',
      ia_c2_num: '02 / EDGE PROXY & CORS',
      ia_c2_title: 'Cloudflare Worker Proxy',
      ia_c2_desc: 'Messages go directly to the production Worker with strict origin validation (CORS) and history trimming. The API key stays protected inside Cloudflare Secrets, never exposed in the browser.',
      ia_c3_num: '03 / INFERENCE & FALLBACK',
      ia_c3_title: 'Groq Free Tier (GPT-OSS 120B)',
      ia_c3_desc: 'Ultra-low-latency inference powered by openai/gpt-oss-120b on Groq with automatic model fallback. If the free tier hits 429 or the network drops, the chat gracefully transitions to Local Friend Mode without breaking flow.',
      ia_repo_link: 'View source code on GitHub (dedss22/i-amigo) ↗',
      ia_cta_label: '02 • Next Step',
      ia_cta_title: 'Want to integrate AI, automations or a custom experience into your website?',
      ia_cta_desc: 'I build fast web interfaces, edge-secured AI assistants and end-to-end systems tailored to your workflow.'
    }
  };

  var messagesEl = document.getElementById('ia-chat-messages');
  var quickChipsEl = document.getElementById('ia-quick-chips');
  var chatFormEl = document.getElementById('ia-chat-form');
  var chatInputEl = document.getElementById('ia-chat-input');
  var sendBtnEl = document.getElementById('ia-btn-send');
  var newChatBtnEl = document.getElementById('ia-btn-new-chat');
  var modeBadgeEl = document.getElementById('ia-mode-badge');
  var modeBadgeTextEl = document.getElementById('ia-mode-badge-text');

  if (!messagesEl || !chatFormEl || !chatInputEl || !sendBtnEl || !newChatBtnEl) {
    return;
  }

  var session = engine.createConversationSession({
    storageKey: engine.SESSION_STORAGE_KEY,
    getLang: function () {
      return engine.resolveLang();
    },
    onChange: function (reason) {
      if (reason === 'mode-change') {
        updateModeBadge();
      }
    }
  });

  function updateModeBadge() {
    if (!modeBadgeEl || !modeBadgeTextEl) return;
    var st = session.getState();
    var t = engine.getCopy(st.lang);
    var isOnline = st.connectionMode === 'online';
    var isRest = st.connectionMode === 'rest';

    modeBadgeEl.classList.toggle('iamigo-badge--online', isOnline);
    modeBadgeEl.classList.toggle('iamigo-badge--local', !isOnline);
    if (isOnline) {
      modeBadgeTextEl.textContent = t.ia_badge_online;
      modeBadgeEl.title = t.ia_badge_online_title;
    } else if (isRest) {
      modeBadgeTextEl.textContent = t.ia_badge_rest;
      modeBadgeEl.title = t.ia_badge_rest_title;
    } else {
      modeBadgeTextEl.textContent = t.ia_badge_local;
      modeBadgeEl.title = t.ia_badge_local_title;
    }
  }

  function syncLanguageUI(newLang) {
    session.syncLang(newLang);
    var lang = session.getState().lang;
    var t = engine.getCopy(lang);
    var pageT = PAGE_I18N[lang === 'en' ? 'en' : 'pt'];

    document.title = pageT.doc_title;

    document.querySelectorAll('[data-ia-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-ia-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      } else if (pageT[key] !== undefined) {
        el.textContent = pageT[key];
      }
    });

    var taglineEl = document.querySelector('.iamigo-tagline');
    if (taglineEl) {
      if (t.ia_tagline_title) {
        taglineEl.title = t.ia_tagline_title;
      } else {
        taglineEl.removeAttribute('title');
      }
    }

    chatInputEl.placeholder = t.ia_input_placeholder;
    sendBtnEl.setAttribute('aria-label', t.ia_send_label);
    sendBtnEl.title = t.ia_send_label;

    if (quickChipsEl) {
      quickChipsEl.querySelectorAll('.iamigo-chip').forEach(function (chip, index) {
        var label = t.chips[index];
        if (label) {
          chip.textContent = label;
          chip.setAttribute('data-prompt', label);
        }
      });
    }

    // Update initial greeting in-place without clearing any ongoing conversation
    var initialRow = messagesEl.querySelector('[data-initial="true"]');
    if (initialRow) {
      var initialParagraph = initialRow.querySelector('.iamigo-bubble p');
      if (initialParagraph) {
        initialParagraph.textContent = t.ia_greeting;
      }
    }

    // Update only contact CTA links without touching EN->PT coach action pills
    messagesEl.querySelectorAll('.iamigo-subtle-link[data-ia-contact-cta]').forEach(function (link) {
      link.textContent = t.ia_contact_cta;
    });

    // Show EN->PT coach pills only while the interface is in EN mode
    messagesEl.querySelectorAll('.iamigo-bubble-actions').forEach(function (wrap) {
      wrap.hidden = lang !== 'en';
    });

    updateModeBadge();

    if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
      setTimeout(function () {
        if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
          scroll.update();
        }
      }, 60);
    }
  }

  function autoResizeInput() {
    chatInputEl.style.height = 'auto';
    var nextHeight = Math.min(chatInputEl.scrollHeight, 120);
    chatInputEl.style.height = nextHeight + 'px';
  }

  function updateSendButtonState() {
    var hasText = chatInputEl.value.trim().length > 0;
    sendBtnEl.disabled = !hasText || session.getState().isBusy;
  }

  function scrollToBottom() {
    var apply = function () {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    };
    apply();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(function () {
        apply();
        window.setTimeout(apply, 60);
      });
    }
  }

  function createMessageBubble(role, text, options) {
    var opts = options || {};
    var st = session.getState();

    var row = document.createElement('article');
    row.className = 'iamigo-msg iamigo-msg--' + role;
    if (opts.isInitial) {
      row.setAttribute('data-initial', 'true');
    }

    if (role === 'assistant') {
      var avatar = document.createElement('span');
      avatar.className = 'iamigo-msg-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      row.appendChild(avatar);
    }

    var bubble = document.createElement('div');
    bubble.className = 'iamigo-bubble';

    engine.renderMessageContent(bubble, text, {
      lang: st.lang,
      contactUrl: CONTACT_URL,
      fallbackNote: opts.fallbackNote,
      includeContactLink: role === 'assistant' && Boolean(opts.includeContactLink),
      includeLangCoachActions: role === 'assistant' && Boolean(opts.includeLangCoachActions),
      onPracticeEn: function (prompt) {
        if (session.getState().isBusy) return;
        handleSendMessage(prompt);
      }
    });

    row.appendChild(bubble);
    messagesEl.appendChild(row);
    if (!opts.skipScroll) {
      scrollToBottom();
    }
    return row;
  }

  function createTypingIndicator() {
    var st = session.getState();
    var t = engine.getCopy(st.lang);
    var row = document.createElement('div');
    row.className = 'iamigo-msg iamigo-msg--assistant iamigo-msg--typing';
    row.setAttribute('data-typing', 'true');
    row.setAttribute('aria-label', t.ia_typing_label);

    var avatar = document.createElement('span');
    avatar.className = 'iamigo-msg-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    row.appendChild(avatar);

    var bubble = document.createElement('div');
    bubble.className = 'iamigo-bubble';

    var dots = document.createElement('div');
    dots.className = 'iamigo-typing';
    dots.innerHTML =
      '<span class="iamigo-typing-dot"></span>' +
      '<span class="iamigo-typing-dot"></span>' +
      '<span class="iamigo-typing-dot"></span>';

    bubble.appendChild(dots);
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function setChipsVisible(visible) {
    if (!quickChipsEl) return;
    quickChipsEl.hidden = !visible;
  }

  function renderSessionMessages() {
    var st = session.getState();
    messagesEl.innerHTML = '';
    st.messages.forEach(function (msg) {
      createMessageBubble(msg.role, msg.content, {
        isInitial: Boolean(msg.isInitial),
        includeContactLink: Boolean(msg.includeContactLink),
        includeLangCoachActions: Boolean(msg.includeLangCoachActions),
        fallbackNote: msg.fallbackNote,
        skipScroll: !st.hasUserInteracted
      });
    });
    setChipsVisible(!st.hasUserInteracted);
    updateModeBadge();
  }

  function handleSendMessage(rawText) {
    var text = String(rawText || '').trim();
    if (!text || session.getState().isBusy) return;

    chatInputEl.value = '';
    autoResizeInput();
    setChipsVisible(false);

    var sendPromise = session.sendMessage(text);
    updateSendButtonState();
    createMessageBubble('user', text);

    var typingNode = createTypingIndicator();

    return sendPromise.then(function (outcome) {
      if (typingNode && typingNode.parentNode) {
        typingNode.remove();
      }
      if (!outcome || outcome.cancelled) {
        updateSendButtonState();
        return;
      }

      updateModeBadge();
      createMessageBubble('assistant', outcome.replyObj.text, {
        includeContactLink: Boolean(outcome.replyObj.includeContactLink),
        includeLangCoachActions: Boolean(outcome.replyObj.includeLangCoachActions)
      });

      updateSendButtonState();
      chatInputEl.focus({ preventScroll: true });
    });
  }

  function resetConversation() {
    session.reset();
    renderSessionMessages();
    chatInputEl.value = '';
    autoResizeInput();
    updateSendButtonState();
    chatInputEl.focus({ preventScroll: true });
  }

  function bindEvents() {
    chatInputEl.addEventListener('input', function () {
      autoResizeInput();
      updateSendButtonState();
    });

    chatInputEl.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        if (!sendBtnEl.disabled) {
          handleSendMessage(chatInputEl.value);
        }
      }
    });

    chatFormEl.addEventListener('submit', function (event) {
      event.preventDefault();
      handleSendMessage(chatInputEl.value);
    });

    if (quickChipsEl) {
      quickChipsEl.addEventListener('click', function (event) {
        var chip = event.target.closest('.iamigo-chip');
        if (!chip) return;
        var prompt = chip.getAttribute('data-prompt') || chip.textContent;
        handleSendMessage(prompt);
      });
    }

    newChatBtnEl.addEventListener('click', resetConversation);

    // Prevent Locomotive Scroll from hijacking vertical scroll inside the chat log when scrollable
    messagesEl.addEventListener('wheel', function (event) {
      if (messagesEl.scrollHeight > messagesEl.clientHeight + 2) {
        event.stopPropagation();
      }
    }, { passive: true });

    messagesEl.addEventListener('touchmove', function (event) {
      if (messagesEl.scrollHeight > messagesEl.clientHeight + 2) {
        event.stopPropagation();
      }
    }, { passive: true });

    window.addEventListener('portfolio:langchange', function (event) {
      var nextLang = event && event.detail && event.detail.lang ? event.detail.lang : engine.resolveLang();
      syncLanguageUI(nextLang);
    });
  }

  function init() {
    renderSessionMessages();
    syncLanguageUI(session.getState().lang);
    bindEvents();
    updateSendButtonState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
