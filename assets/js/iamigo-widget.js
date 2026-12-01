/* ==========================================================================
   I.Amigo — Floating Chat Popover & Mobile Bottom Sheet Controller
   Uses window.IAmigoEngine for shared conversation state, persistence & API.
   ========================================================================== */
(function () {
  'use strict';

  if (window.__iamigoWidgetInit) return;
  window.__iamigoWidgetInit = true;

  var Engine = window.IAmigoEngine;
  if (!Engine) return;

  var WIDGET_OPEN_KEY = 'iamigo_widget_open_v1';
  var SESSION_STORAGE_KEY = Engine.SESSION_STORAGE_KEY || 'iamigo_session_v1';

  var rootBase = typeof window.portfolioResolveRootBase === 'function'
    ? window.portfolioResolveRootBase()
    : (function () {
        var path = (window.location.pathname || '').toLowerCase();
        return path.indexOf('/404') !== -1 || path.split('/').length > 2 ? '/' : '';
      })();

  var CONTACT_URL = rootBase + 'contact.html';
  var FULL_PAGE_URL = rootBase + 'i-amigo.html';

  var isOpen = false;
  var isBusy = false;
  var isMounted = false;
  var closeTimerId = null;

  var rootEl = null;
  var backdropEl = null;
  var dialogEl = null;
  var badgeEl = null;
  var badgeTextEl = null;
  var taglineEl = null;
  var fullscreenLinkEl = null;
  var newChatBtnEl = null;
  var closeBtnEl = null;
  var messagesEl = null;
  var chipsEl = null;
  var formEl = null;
  var inputLabelEl = null;
  var inputEl = null;
  var sendBtnEl = null;

  function getActiveLang() {
    if (typeof window.portfolioGetLanguage === 'function') {
      return window.portfolioGetLanguage() === 'en' ? 'en' : 'pt';
    }
    return typeof Engine.resolveLang === 'function' ? Engine.resolveLang() : 'pt';
  }

  var session = Engine.createConversationSession({
    storageKey: SESSION_STORAGE_KEY,
    contactUrl: CONTACT_URL,
    getLang: getActiveLang
  });

  function getWidgetCopy(lang) {
    var safeLang = lang === 'en' ? 'en' : 'pt';
    var copy = Engine.getCopy ? Engine.getCopy(safeLang) : (Engine.CHAT_I18N && Engine.CHAT_I18N[safeLang]) || {};
    return {
      raw: copy,
      taglineShort: copy.ia_tagline_short || (safeLang === 'en' ? 'Your Friendly A.I • EN' : 'Sua I.A Amiga!'),
      openFull: copy.ia_open_full || (safeLang === 'en' ? 'Open full page' : 'Abrir em tela cheia'),
      newChat: copy.ia_new_chat || (safeLang === 'en' ? 'New chat' : 'Nova conversa'),
      closeLabel: copy.ia_close || (safeLang === 'en' ? 'Close' : 'Fechar'),
      inputLabel: copy.ia_input_label || (safeLang === 'en' ? 'Type your message to I.Amigo' : 'Digite sua mensagem para a I.Amigo'),
      inputPlaceholder: copy.ia_input_placeholder || (safeLang === 'en' ? 'Write anything to chat in English...' : 'Escreva qualquer coisa para conversar...'),
      sendLabel: copy.ia_send_label || (safeLang === 'en' ? 'Send message' : 'Enviar mensagem'),
      typingLabel: copy.ia_typing_label || (safeLang === 'en' ? 'I.Amigo is typing' : 'I.Amigo está digitando'),
      greeting: copy.ia_greeting || (safeLang === 'en' ? "I'm I.Amigo, your friendly A.I :). What should we talk about today?!" : 'Sou I.Amigo, sua I.A Amiga :). Vamos conversar sobre o que hoje?!'),
      contactCta: copy.ia_contact_cta || (safeLang === 'en' ? 'Chat with André (no strings attached) ↗' : 'Conversar com o André (sem compromisso) ↗'),
      switchPtCta: copy.ia_switch_pt_cta || 'Mudar para Português (PT)',
      practiceEnCta: copy.ia_practice_en_cta || 'Praticar Inglês aqui! / Practice English',
      practiceEnPrompt: copy.ia_practice_en_prompt || "Awesome! Let's practice English together. Can you teach me a cool everyday phrase?",
      badgeOnline: safeLang === 'en' ? 'Online' : 'Online',
      badgeOnlineTitle: copy.ia_badge_online_title || copy.ia_badge_online || 'Groq Online',
      badgeLocal: safeLang === 'en' ? 'Local Mode' : 'Modo Local',
      badgeLocalTitle: copy.ia_badge_local_title || copy.ia_badge_local || 'Modo Local',
      badgeRest: safeLang === 'en' ? 'Resting' : 'Descansando',
      badgeRestTitle: copy.ia_badge_rest_title || copy.ia_badge_rest || 'Descansando rapidinho',
      chips: Array.isArray(copy.chips) ? copy.chips : []
    };
  }

  function createSvgIcon(viewBox, pathD) {
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }

  function buildDom() {
    if (isMounted || !document.body) return;

    rootEl = document.createElement('div');
    rootEl.id = 'iamigo-widget-root';
    rootEl.className = 'iamigo-widget-root';
    rootEl.hidden = true;

    backdropEl = document.createElement('div');
    backdropEl.className = 'iamigo-widget-backdrop';
    backdropEl.setAttribute('aria-hidden', 'true');

    dialogEl = document.createElement('section');
    dialogEl.id = 'iamigo-widget-dialog';
    dialogEl.className = 'iamigo-widget-dialog';
    dialogEl.setAttribute('role', 'dialog');
    dialogEl.setAttribute('aria-modal', 'false');
    dialogEl.setAttribute('aria-labelledby', 'iamigo-widget-title');
    dialogEl.tabIndex = -1;

    // Header
    var header = document.createElement('header');
    header.className = 'iamigo-widget-header';

    var brand = document.createElement('div');
    brand.className = 'iamigo-widget-brand';

    var orb = document.createElement('div');
    orb.className = 'iamigo-widget-orb';
    orb.setAttribute('aria-hidden', 'true');
    var orbRing = document.createElement('span');
    orbRing.className = 'iamigo-widget-orb-ring';
    var orbCore = document.createElement('span');
    orbCore.className = 'iamigo-widget-orb-core';
    orb.appendChild(orbRing);
    orb.appendChild(orbCore);

    var brandText = document.createElement('div');
    brandText.className = 'iamigo-widget-brand-text';

    var titleRow = document.createElement('div');
    titleRow.className = 'iamigo-widget-title-row';

    var title = document.createElement('h2');
    title.id = 'iamigo-widget-title';
    title.className = 'iamigo-widget-title';
    title.textContent = 'I.Amigo';

    badgeEl = document.createElement('span');
    badgeEl.id = 'iamigo-widget-badge';
    badgeEl.className = 'iamigo-widget-badge iamigo-widget-badge--online';
    badgeEl.setAttribute('aria-live', 'polite');

    var badgeDot = document.createElement('span');
    badgeDot.className = 'iamigo-widget-badge-dot';
    badgeDot.setAttribute('aria-hidden', 'true');

    badgeTextEl = document.createElement('span');
    badgeTextEl.id = 'iamigo-widget-badge-text';
    badgeTextEl.textContent = 'Online';

    badgeEl.appendChild(badgeDot);
    badgeEl.appendChild(badgeTextEl);

    titleRow.appendChild(title);
    titleRow.appendChild(badgeEl);

    taglineEl = document.createElement('p');
    taglineEl.id = 'iamigo-widget-tagline';
    taglineEl.className = 'iamigo-widget-tagline';

    brandText.appendChild(titleRow);
    brandText.appendChild(taglineEl);
    brand.appendChild(orb);
    brand.appendChild(brandText);

    var actions = document.createElement('div');
    actions.className = 'iamigo-widget-header-actions';

    fullscreenLinkEl = document.createElement('a');
    fullscreenLinkEl.id = 'iamigo-widget-fullscreen';
    fullscreenLinkEl.className = 'iamigo-widget-icon-btn';
    fullscreenLinkEl.href = FULL_PAGE_URL;
    fullscreenLinkEl.setAttribute('data-barba-prevent', '');
    fullscreenLinkEl.setAttribute('data-ia-widget-fullscreen', 'true');
    fullscreenLinkEl.appendChild(
      createSvgIcon('0 0 24 24', 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7')
    );

    newChatBtnEl = document.createElement('button');
    newChatBtnEl.type = 'button';
    newChatBtnEl.id = 'iamigo-widget-new-chat';
    newChatBtnEl.className = 'iamigo-widget-icon-btn';
    newChatBtnEl.setAttribute('data-ia-widget-new-chat', 'true');
    newChatBtnEl.appendChild(
      createSvgIcon('0 0 24 24', 'M21 12a9 9 0 1 1-2.64-6.36M21 4v5h-5')
    );

    closeBtnEl = document.createElement('button');
    closeBtnEl.type = 'button';
    closeBtnEl.id = 'iamigo-widget-close';
    closeBtnEl.className = 'iamigo-widget-icon-btn';
    closeBtnEl.setAttribute('data-ia-widget-close', 'true');
    closeBtnEl.appendChild(
      createSvgIcon('0 0 24 24', 'M6 6l12 12M18 6L6 18')
    );

    actions.appendChild(fullscreenLinkEl);
    actions.appendChild(newChatBtnEl);
    actions.appendChild(closeBtnEl);

    header.appendChild(brand);
    header.appendChild(actions);

    // Main
    var main = document.createElement('div');
    main.className = 'iamigo-widget-main';

    messagesEl = document.createElement('div');
    messagesEl.id = 'iamigo-widget-messages';
    messagesEl.className = 'iamigo-widget-messages';
    messagesEl.setAttribute('role', 'log');
    messagesEl.setAttribute('aria-live', 'polite');
    messagesEl.setAttribute('aria-relevant', 'additions');

    chipsEl = document.createElement('div');
    chipsEl.id = 'iamigo-widget-chips';
    chipsEl.className = 'iamigo-widget-chips';

    main.appendChild(messagesEl);
    main.appendChild(chipsEl);

    // Composer footer
    var composerWrap = document.createElement('footer');
    composerWrap.className = 'iamigo-widget-composer-wrap';

    formEl = document.createElement('form');
    formEl.id = 'iamigo-widget-form';
    formEl.className = 'iamigo-widget-composer';
    formEl.setAttribute('novalidate', '');

    inputLabelEl = document.createElement('label');
    inputLabelEl.id = 'iamigo-widget-input-label';
    inputLabelEl.className = 'sr-only';
    inputLabelEl.setAttribute('for', 'iamigo-widget-input');

    inputEl = document.createElement('textarea');
    inputEl.id = 'iamigo-widget-input';
    inputEl.className = 'iamigo-widget-input';
    inputEl.rows = 1;
    inputEl.maxLength = 1000;

    sendBtnEl = document.createElement('button');
    sendBtnEl.type = 'submit';
    sendBtnEl.id = 'iamigo-widget-send';
    sendBtnEl.className = 'iamigo-widget-send-btn';
    sendBtnEl.disabled = true;
    sendBtnEl.appendChild(
      createSvgIcon('0 0 24 24', 'M5 12h14M13 5l7 7-7 7')
    );

    formEl.appendChild(inputLabelEl);
    formEl.appendChild(inputEl);
    formEl.appendChild(sendBtnEl);
    composerWrap.appendChild(formEl);

    dialogEl.appendChild(header);
    dialogEl.appendChild(main);
    dialogEl.appendChild(composerWrap);

    rootEl.appendChild(backdropEl);
    rootEl.appendChild(dialogEl);
    document.body.appendChild(rootEl);

    isMounted = true;
    bindWidgetEvents();
  }

  function autoResizeInput() {
    if (!inputEl) return;
    inputEl.style.height = 'auto';
    inputEl.style.height = Math.min(inputEl.scrollHeight, 104) + 'px';
  }

  function updateSendButtonState() {
    if (!sendBtnEl || !inputEl) return;
    sendBtnEl.disabled = !inputEl.value.trim() || isBusy;
  }

  function scrollToBottom() {
    if (!messagesEl) return;
    var apply = function () {
      if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
    };
    apply();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(function () {
        apply();
        window.setTimeout(apply, 60);
      });
    }
  }

  function appendParagraphFallback(targetEl, block) {
    if (typeof Engine.appendFormattedParagraph === 'function') {
      Engine.appendFormattedParagraph(targetEl, block);
      return;
    }
    targetEl.textContent = block;
  }

  function createBubbleRow(role, text, opts) {
    var options = opts || {};
    var state = session.getState();
    var lang = state.lang === 'en' ? 'en' : 'pt';
    var copy = getWidgetCopy(lang);

    var row = document.createElement('article');
    row.className = 'iamigo-msg iamigo-msg--' + role;
    if (options.isInitial) {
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

    if (typeof Engine.renderMessageContent === 'function') {
      Engine.renderMessageContent(bubble, text, {
        role: role,
        lang: lang,
        contactUrl: CONTACT_URL,
        includeContactLink: Boolean(options.includeContactLink),
        includeLangCoachActions: Boolean(options.includeLangCoachActions),
        fallbackNote: options.fallbackNote || '',
        onSwitchPt: function () {
          if (typeof window.portfolioSetLanguage === 'function') {
            window.portfolioSetLanguage('pt');
          }
        },
        onPracticeEn: function () {
          if (!isBusy) {
            handleSendMessage(copy.practiceEnPrompt);
          }
        }
      });
    } else {
      var paragraphs = String(text || '').split(/\n{2,}/).filter(Boolean);
      if (paragraphs.length === 0) {
        var pSingle = document.createElement('p');
        appendParagraphFallback(pSingle, text);
        bubble.appendChild(pSingle);
      } else {
        paragraphs.forEach(function (block) {
          var p = document.createElement('p');
          appendParagraphFallback(p, block.trim());
          bubble.appendChild(p);
        });
      }

      if (role === 'assistant' && options.includeContactLink) {
        var linkWrap = document.createElement('div');
        linkWrap.className = 'iamigo-subtle-link-wrap';
        var link = document.createElement('a');
        link.className = 'iamigo-subtle-link';
        link.href = CONTACT_URL;
        link.setAttribute('data-barba-prevent', '');
        link.setAttribute('data-ia-contact-cta', 'true');
        link.textContent = copy.contactCta;
        linkWrap.appendChild(link);
        bubble.appendChild(linkWrap);
      }

      if (role === 'assistant' && options.includeLangCoachActions) {
        var actionsWrap = document.createElement('div');
        actionsWrap.className = 'iamigo-bubble-actions';
        actionsWrap.hidden = lang !== 'en';

        var switchBtn = document.createElement('button');
        switchBtn.type = 'button';
        switchBtn.className = 'iamigo-subtle-link iamigo-action-switch-pt';
        switchBtn.textContent = copy.switchPtCta;
        switchBtn.addEventListener('click', function () {
          if (typeof window.portfolioSetLanguage === 'function') {
            window.portfolioSetLanguage('pt');
          }
        });

        var practiceBtn = document.createElement('button');
        practiceBtn.type = 'button';
        practiceBtn.className = 'iamigo-subtle-link iamigo-action-practice-en';
        practiceBtn.textContent = copy.practiceEnCta;
        practiceBtn.addEventListener('click', function () {
          if (!isBusy) {
            handleSendMessage(copy.practiceEnPrompt);
          }
        });

        actionsWrap.appendChild(switchBtn);
        actionsWrap.appendChild(practiceBtn);
        bubble.appendChild(actionsWrap);
      }
    }

    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function createTypingIndicator() {
    var copy = getWidgetCopy(getActiveLang());
    var row = document.createElement('div');
    row.className = 'iamigo-msg iamigo-msg--assistant iamigo-msg--typing';
    row.setAttribute('data-typing', 'true');
    row.setAttribute('aria-label', copy.typingLabel);

    var avatar = document.createElement('span');
    avatar.className = 'iamigo-msg-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    row.appendChild(avatar);

    var bubble = document.createElement('div');
    bubble.className = 'iamigo-bubble';

    var dots = document.createElement('div');
    dots.className = 'iamigo-typing';
    for (var i = 0; i < 3; i++) {
      var dot = document.createElement('span');
      dot.className = 'iamigo-typing-dot';
      dots.appendChild(dot);
    }

    bubble.appendChild(dots);
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function updateModeBadge() {
    if (!badgeEl || !badgeTextEl) return;
    var state = session.getState();
    var copy = getWidgetCopy(state.lang);
    var mode = state.connectionMode || 'online';
    var isOnline = mode === 'online';
    var isRest = mode === 'rest';

    badgeEl.classList.toggle('iamigo-widget-badge--online', isOnline);
    badgeEl.classList.toggle('iamigo-widget-badge--local', !isOnline);

    if (isOnline) {
      badgeTextEl.textContent = copy.badgeOnline;
      badgeEl.title = copy.badgeOnlineTitle;
    } else if (isRest) {
      badgeTextEl.textContent = copy.badgeRest;
      badgeEl.title = copy.badgeRestTitle;
    } else {
      badgeTextEl.textContent = copy.badgeLocal;
      badgeEl.title = copy.badgeLocalTitle;
    }
  }

  function renderChips(lang, visible) {
    if (!chipsEl) return;
    var copy = getWidgetCopy(lang);
    chipsEl.innerHTML = '';
    copy.chips.forEach(function (label) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'iamigo-widget-chip';
      chip.setAttribute('data-prompt', label);
      chip.textContent = label;
      chipsEl.appendChild(chip);
    });
    chipsEl.hidden = !visible;
  }

  function renderSessionMessages() {
    if (!messagesEl) return;
    var state = session.getState();
    messagesEl.innerHTML = '';
    (state.messages || []).forEach(function (msg) {
      createBubbleRow(msg.role, msg.content, {
        isInitial: Boolean(msg.isInitial),
        includeContactLink: Boolean(msg.includeContactLink),
        includeLangCoachActions: Boolean(msg.includeLangCoachActions)
      });
    });
    renderChips(state.lang, !state.hasUserInteracted);
    updateModeBadge();
    scrollToBottom();
  }

  function syncLanguageUI(nextLang) {
    var lang = nextLang === 'en' ? 'en' : 'pt';
    if (typeof session.syncLang === 'function') {
      session.syncLang(lang);
    }
    if (!isMounted) return;

    var state = session.getState();
    var copy = getWidgetCopy(lang);

    if (taglineEl) taglineEl.textContent = copy.taglineShort;
    if (fullscreenLinkEl) {
      fullscreenLinkEl.setAttribute('aria-label', copy.openFull);
      fullscreenLinkEl.title = copy.openFull;
    }
    if (newChatBtnEl) {
      newChatBtnEl.setAttribute('aria-label', copy.newChat);
      newChatBtnEl.title = copy.newChat;
    }
    if (closeBtnEl) {
      closeBtnEl.setAttribute('aria-label', copy.closeLabel);
      closeBtnEl.title = copy.closeLabel;
    }
    if (inputLabelEl) inputLabelEl.textContent = copy.inputLabel;
    if (inputEl) inputEl.placeholder = copy.inputPlaceholder;
    if (sendBtnEl) {
      sendBtnEl.setAttribute('aria-label', copy.sendLabel);
      sendBtnEl.title = copy.sendLabel;
    }

    if (chipsEl) {
      chipsEl.querySelectorAll('.iamigo-widget-chip').forEach(function (chip, idx) {
        var label = copy.chips[idx];
        if (label) {
          chip.textContent = label;
          chip.setAttribute('data-prompt', label);
        }
      });
      chipsEl.hidden = Boolean(state.hasUserInteracted);
    }

    var initialRow = messagesEl ? messagesEl.querySelector('[data-initial="true"]') : null;
    if (initialRow) {
      var initialP = initialRow.querySelector('.iamigo-bubble p');
      if (initialP) initialP.textContent = copy.greeting;
    }

    if (messagesEl) {
      messagesEl.querySelectorAll('.iamigo-subtle-link[data-ia-contact-cta]').forEach(function (link) {
        link.textContent = copy.contactCta;
      });
      messagesEl.querySelectorAll('.iamigo-bubble-actions').forEach(function (wrap) {
        wrap.hidden = lang !== 'en';
      });
    }

    updateModeBadge();
  }

  function syncLauncherButtonState() {
    var fab = document.getElementById('floating-iamigo-btn');
    if (!fab) return;
    var lang = getActiveLang();
    fab.classList.toggle('is-open', isOpen);
    fab.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (lang === 'en') {
      fab.setAttribute('aria-label', isOpen ? 'Close I.Amigo chat' : 'Open chat with I.Amigo');
      fab.title = isOpen ? 'Close I.Amigo chat' : 'Chat with I.Amigo';
    } else {
      fab.setAttribute('aria-label', isOpen ? 'Fechar chat da I.Amigo' : 'Abrir chat com a I.Amigo');
      fab.title = isOpen ? 'Fechar chat da I.Amigo' : 'Conversar com a I.Amigo';
    }
  }

  async function handleSendMessage(rawText) {
    var text = String(rawText || '').trim();
    if (!text || isBusy) return;

    isBusy = true;
    if (chipsEl) chipsEl.hidden = true;

    inputEl.value = '';
    autoResizeInput();
    updateSendButtonState();

    createBubbleRow('user', text);
    var typingNode = createTypingIndicator();

    try {
      var outcome = await session.sendMessage(text);
      if (typingNode && typingNode.parentNode) typingNode.remove();
      if (outcome && !outcome.cancelled && outcome.replyObj) {
        var replyObj = outcome.replyObj;
        createBubbleRow('assistant', replyObj.text, {
          includeContactLink: Boolean(replyObj.includeContactLink),
          includeLangCoachActions: Boolean(replyObj.includeLangCoachActions)
        });
      }
    } catch (err) {
      if (typingNode && typingNode.parentNode) typingNode.remove();
    } finally {
      isBusy = false;
      updateModeBadge();
      updateSendButtonState();
      if (isOpen && inputEl) {
        inputEl.focus({ preventScroll: true });
      }
    }
  }

  function handleResetConversation() {
    isBusy = false;
    session.reset();
    renderSessionMessages();
    if (inputEl) {
      inputEl.value = '';
      autoResizeInput();
      updateSendButtonState();
      inputEl.focus({ preventScroll: true });
    }
  }

  function bindWidgetEvents() {
    if (!dialogEl || !formEl || !inputEl) return;

    // Isolate scroll completely inside the floating dialog so Locomotive Scroll and window never move behind
    dialogEl.addEventListener('wheel', function (event) {
      event.stopPropagation();
      var inMessages = event.target && event.target.closest && event.target.closest('.iamigo-widget-messages');
      if (!inMessages || !messagesEl || messagesEl.scrollHeight <= messagesEl.clientHeight + 1) {
        event.preventDefault();
        return;
      }
      var atTop = event.deltaY < 0 && messagesEl.scrollTop <= 0;
      var atBottom = event.deltaY > 0 && (messagesEl.scrollTop + messagesEl.clientHeight >= messagesEl.scrollHeight - 1);
      if (atTop || atBottom) {
        event.preventDefault();
      }
    }, { passive: false });

    dialogEl.addEventListener('touchmove', function (event) {
      event.stopPropagation();
    }, { passive: true });

    if (backdropEl) {
      backdropEl.addEventListener('wheel', function (event) {
        event.stopPropagation();
        event.preventDefault();
      }, { passive: false });
      backdropEl.addEventListener('touchmove', function (event) {
        event.stopPropagation();
      }, { passive: true });
      backdropEl.addEventListener('click', function () {
        close({ returnFocus: true });
      });
    }

    inputEl.addEventListener('input', function () {
      autoResizeInput();
      updateSendButtonState();
    });

    inputEl.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        if (!sendBtnEl.disabled) {
          handleSendMessage(inputEl.value);
        }
      }
    });

    formEl.addEventListener('submit', function (event) {
      event.preventDefault();
      handleSendMessage(inputEl.value);
    });

    if (chipsEl) {
      chipsEl.addEventListener('click', function (event) {
        var chip = event.target.closest('.iamigo-widget-chip');
        if (!chip) return;
        var prompt = chip.getAttribute('data-prompt') || chip.textContent;
        handleSendMessage(prompt);
      });
    }

    if (newChatBtnEl) {
      newChatBtnEl.addEventListener('click', handleResetConversation);
    }

    if (closeBtnEl) {
      closeBtnEl.addEventListener('click', function () {
        close({ returnFocus: true });
      });
    }

    if (fullscreenLinkEl) {
      fullscreenLinkEl.addEventListener('click', function () {
        if (typeof session.persist === 'function') {
          session.persist();
        }
        try {
          window.sessionStorage.removeItem(WIDGET_OPEN_KEY);
        } catch (e) {}
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        close({ returnFocus: true });
      }
    });

    window.addEventListener('portfolio:langchange', function (event) {
      var nextLang = event && event.detail && event.detail.lang ? event.detail.lang : getActiveLang();
      syncLanguageUI(nextLang);
    });
  }

  function open(opts) {
    var options = opts || {};
    if (window.location.pathname && window.location.pathname.toLowerCase().indexOf('i-amigo') !== -1) {
      return;
    }

    buildDom();
    if (!rootEl) return;

    if (closeTimerId !== null) {
      window.clearTimeout(closeTimerId);
      closeTimerId = null;
    }

    if (typeof session.syncLang === 'function') {
      session.syncLang(getActiveLang());
    }
    renderSessionMessages();
    syncLanguageUI(getActiveLang());

    isOpen = true;
    rootEl.hidden = false;
    document.body.classList.add('iamigo-widget-open');
    syncLauncherButtonState();

    try {
      window.sessionStorage.setItem(WIDGET_OPEN_KEY, '1');
    } catch (e) {}

    window.requestAnimationFrame(function () {
      if (rootEl && isOpen) {
        rootEl.classList.add('is-open');
      }
      scrollToBottom();
    });

    if (typeof window.portfolioRefreshFloatingContrast === 'function') {
      window.portfolioRefreshFloatingContrast();
    }

    if (!options.restore && inputEl) {
      window.setTimeout(function () {
        if (isOpen && inputEl) inputEl.focus({ preventScroll: true });
      }, 60);
    }
  }

  function close(opts) {
    var options = opts || {};
    if (!isMounted || !rootEl) {
      isOpen = false;
      document.body.classList.remove('iamigo-widget-open');
      syncLauncherButtonState();
      return;
    }

    isOpen = false;
    rootEl.classList.remove('is-open');
    document.body.classList.remove('iamigo-widget-open');
    syncLauncherButtonState();

    if (!options.preserveSessionFlag) {
      try {
        window.sessionStorage.removeItem(WIDGET_OPEN_KEY);
      } catch (e) {}
    }

    if (closeTimerId !== null) {
      window.clearTimeout(closeTimerId);
    }

    if (options.silent) {
      rootEl.hidden = true;
    } else {
      closeTimerId = window.setTimeout(function () {
        closeTimerId = null;
        if (!isOpen && rootEl) {
          rootEl.hidden = true;
        }
      }, 240);
    }

    if (typeof window.portfolioRefreshFloatingContrast === 'function') {
      window.portfolioRefreshFloatingContrast();
    }

    if (options.returnFocus) {
      var fab = document.getElementById('floating-iamigo-btn');
      if (fab) {
        fab.focus({ preventScroll: true });
      }
    }
  }

  function toggle(opts) {
    if (isOpen) {
      close(opts);
    } else {
      open(opts);
    }
  }

  window.IAmigoWidget = {
    open: open,
    close: close,
    toggle: toggle,
    isOpen: function () { return isOpen; }
  };
})();
