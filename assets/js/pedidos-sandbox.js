/* ==========================================================================
   Pedido Certo — sandbox (PT|EN). Tudo roda no navegador, com dados fictícios.
   Mensagens de WhatsApp em texto livre viram pedidos num painel.
   Modos: "auto" (demonstração que roda sozinha, com pausa) e "guiado" (5 passos).
   Carregado sob demanda por i18n-automacao.js -> window.PedidosSandbox.iniciar(modo)
   ========================================================================== */
(function () {
  'use strict';

  /* Rolagem da página: o site usa Locomotive Scroll (rolagem suave por transform).
     Quando o sandbox cresce, a altura precisa ser atualizada; e rolar até um ponto
     tem de passar pelo scroll.scrollTo do Locomotive. */
  var rafLoco = null, obsLoco = null;
  function temLoco() { return document.documentElement.classList.contains('has-scroll-smooth') && typeof scroll !== 'undefined' && scroll && typeof scroll.scrollTo === 'function'; }
  function syncLoco() {
    if (rafLoco !== null) return;
    rafLoco = requestAnimationFrame(function () {
      rafLoco = null;
      if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') { try { scroll.update(); } catch (e) {} }
      if (typeof ScrollTrigger !== 'undefined') { try { ScrollTrigger.refresh(); } catch (e) {} }
    });
  }
  function observarAltura(el) {
    if (obsLoco || typeof ResizeObserver === 'undefined') return;
    obsLoco = new ResizeObserver(syncLoco); obsLoco.observe(el);
  }
  function rolarPagina(el, modo) {
    if (!el) return;
    var reduzido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var vh = window.innerHeight || 800, h = el.getBoundingClientRect().height;
    var off = modo === 'centro' ? -Math.max(90, (vh - h) / 2) : -90;
    try {
      if (temLoco()) {
        if (typeof scroll.update === 'function') scroll.update();
        scroll.scrollTo(el, { offset: off, duration: reduzido ? 10 : 700, disableLerp: reduzido });
        return;
      }
      var y = Math.max(0, Math.round((window.scrollY || 0) + el.getBoundingClientRect().top + off));
      window.scrollTo({ top: y, behavior: reduzido ? 'auto' : 'smooth' });
    } catch (e) { el.scrollIntoView(); }
  }

  var TXT = {
    pt: {
      shop: 'Cozinha da Vila (fictícia)', inbox: 'WhatsApp da loja', board: 'Painel de pedidos',
      col_novo: 'Novos', col_preparo: 'Em preparo', col_saiu: 'Saiu / pronto', col_entregue: 'Entregue',
      organize: 'Organizar pedido', placeholder: 'Escreva como se fosse um cliente…', send: 'Enviar',
      suggestion: 'Oi! Quero 2 feijoadas e 2 refri, vou retirar às 13h. Pago no cartão',
      you: 'Você (cliente)', bot: 'Robô da loja',
      legend: 'O que o robô encontrou:', lg_item: 'itens', lg_addr: 'endereço / retirada', lg_time: 'horário', lg_pay: 'pagamento', lg_obs: 'observação',
      pickup: 'Retirada no balcão', asap: 'Assim que possível', no_time: 'Horário não informado', no_pay: 'Pagamento a combinar',
      pay_pix: 'Pix', pay_card: 'Cartão', pay_cash: 'Dinheiro', change: 'troco p/ R$ ',
      missing: 'Falta:', miss_type: 'qual marmita', miss_items: 'os itens', miss_addr: 'endereço ou retirada',
      ask: 'Perguntar ao cliente', asked: 'Aguardando resposta…',
      adv_preparo: 'Em preparo →', adv_saiu: 'Saiu p/ entrega →', adv_pronto: 'Pronto p/ retirada →', adv_entregue: 'Entregue ✓',
      marmita_q: 'Marmita (tipo?)',
      total: 'Total', orders: 'pedidos', items: 'itens', day_total: 'total do dia',
      kitchen_btn: 'Lista da cozinha', kitchen_title: 'Lista da cozinha — somada', kitchen_empty: 'Nenhum pedido em aberto ainda.',
      kitchen_note: 'Pedidos novos e em preparo, somados por item.', close: 'Fechar',
      restart: 'Recomeçar', exit: 'Sair', pause: 'Pausar', resume: 'Continuar', show_me: 'Me mostre',
      step: 'Passo', of: 'de', demo: 'Demonstração',
      r_confirm: function (o) { return '✅ Pedido #' + o.n + ' recebido!\n' + o.resumo + '\nTotal: ' + o.totalTxt + (o.quando ? '\n' + o.quando : '') + '\nObrigado! 😊'; },
      r_ask_type: 'Oi! Qual marmita você prefere: frango, carne de panela ou vegetariana? 😊',
      r_ask_items: 'Oi! O que vai querer hoje? Temos marmitas de frango, carne e vegetariana, feijoada, sucos e refri. 😊',
      r_ask_addr: 'Oi! É para entregar (qual endereço?) ou vai retirar aqui? 😊',
      r_preparo: function (o) { return '👩‍🍳 Pedido #' + o.n + ' em preparo!'; },
      r_saiu: function (o) { return '🛵 Pedido #' + o.n + ' saiu para entrega!'; },
      r_pronto: function (o) { return '🛍️ Pedido #' + o.n + ' pronto para retirada!'; },
      r_entregue: function (o) { return '🙏 Pedido #' + o.n + ' entregue. Bom apetite!'; },
      when_delivery: function (h) { return 'Entrega ' + (h ? 'às ' + h : 'assim que possível'); },
      when_pickup: function (h) { return 'Retirada ' + (h ? 'às ' + h : 'quando quiser'); },
      reply_type: 'De frango, por favor!', reply_addr: 'Vou retirar aí 😊', reply_items: 'Uma marmita de carne e uma água',
      g: [
        { t: 'Organize a primeira mensagem', d: 'A Juliana mandou um pedido do jeito dela. Toque em “Organizar pedido”, embaixo da mensagem.' },
        { t: 'Agora escreva você', d: 'Mande um pedido do seu jeito no campo de baixo (já deixei uma sugestão, pode mudar à vontade) e toque em Enviar.' },
        { t: 'Pedido incompleto', d: 'O Marcos não disse qual marmita quer. Toque em “Perguntar ao cliente” no cartão dele.' },
        { t: 'Mande para a cozinha', d: 'Toque em “Em preparo →” em qualquer pedido novo. O cliente recebe o aviso sozinho.' },
        { t: 'Lista da cozinha', d: 'Toque em “Lista da cozinha” para ver tudo o que precisa sair, já somado.' }
      ],
      festa_t: 'Pronto! Você tocou a cozinha sem copiar nada à mão.',
      festa_d: 'Cada mensagem virou pedido, o que faltou foi perguntado e o cliente foi avisado a cada etapa. Continue mexendo à vontade: mande outras mensagens e avance os pedidos.',
      festa_watch: 'Assistir à demonstração', festa_contact: 'Quero isso no meu negócio',
      cap: [
        'Chegou o primeiro pedido, escrito do jeito da cliente.',
        'O robô separa itens, endereço, horário e pagamento…',
        '…monta o pedido no painel e confirma com o total.',
        'O Seu Roberto vai retirar e paga em dinheiro, com troco.',
        'Pedido grande do escritório, com observação “sem cebola”.',
        'O Marcos não disse qual marmita: o robô pergunta em vez de chutar.',
        'Resposta recebida: o pedido se completa sozinho.',
        'A equipe só avança as etapas. Cada cliente é avisado na hora.',
        'No fim, a cozinha vê tudo o que precisa sair, somado.',
        'Fim da demonstração. Que tal tentar você mesmo?'
      ],
      sample: [
        { who: 'Juliana', text: 'Oi! Queria 2 marmitas de frango e 1 suco de laranja, entrega na Rua das Acácias, 120, ao meio-dia. Pago no pix 🙂' },
        { who: 'Seu Roberto', text: 'boa tarde, me vê uma feijoada e uma coca lata. vou buscar aí 12h30. dinheiro, troco pra 50' },
        { who: 'Carla (escritório)', text: 'Pedido do escritório: 3x carne de panela, 2 vegetarianas sem cebola e 5 águas. Av. Central 455, sala 3. Às 12h, cartão na entrega' },
        { who: 'Marcos', text: 'quero uma marmita pfv, entrega na Rua do Sol 45' }
      ]
    },
    en: {
      shop: 'Village Kitchen (fictional)', inbox: 'Shop WhatsApp', board: 'Order board',
      col_novo: 'New', col_preparo: 'Preparing', col_saiu: 'Out / ready', col_entregue: 'Delivered',
      organize: 'Organize order', placeholder: 'Write as if you were a customer…', send: 'Send',
      suggestion: 'Hi! I want 2 feijoadas and 2 sodas, I’ll pick up at 1pm. Paying by card',
      you: 'You (customer)', bot: 'Shop bot',
      legend: 'What the bot found:', lg_item: 'items', lg_addr: 'address / pickup', lg_time: 'time', lg_pay: 'payment', lg_obs: 'note',
      pickup: 'Counter pickup', asap: 'As soon as possible', no_time: 'No time given', no_pay: 'Payment to be agreed',
      pay_pix: 'Pix', pay_card: 'Card', pay_cash: 'Cash', change: 'change for R$ ',
      missing: 'Missing:', miss_type: 'which lunch box', miss_items: 'the items', miss_addr: 'address or pickup',
      ask: 'Ask the customer', asked: 'Waiting for reply…',
      adv_preparo: 'Preparing →', adv_saiu: 'Out for delivery →', adv_pronto: 'Ready for pickup →', adv_entregue: 'Delivered ✓',
      marmita_q: 'Lunch box (type?)',
      total: 'Total', orders: 'orders', items: 'items', day_total: 'day total',
      kitchen_btn: 'Kitchen list', kitchen_title: 'Kitchen list — summed up', kitchen_empty: 'No open orders yet.',
      kitchen_note: 'New and preparing orders, summed by item.', close: 'Close',
      restart: 'Restart', exit: 'Exit', pause: 'Pause', resume: 'Resume', show_me: 'Show me',
      step: 'Step', of: 'of', demo: 'Demo',
      r_confirm: function (o) { return '✅ Order #' + o.n + ' received!\n' + o.resumo + '\nTotal: ' + o.totalTxt + (o.quando ? '\n' + o.quando : '') + '\nThank you! 😊'; },
      r_ask_type: 'Hi! Which lunch box would you like: chicken, pot roast or vegetarian? 😊',
      r_ask_items: 'Hi! What would you like today? We have chicken, beef and vegetarian lunch boxes, feijoada, juices and sodas. 😊',
      r_ask_addr: 'Hi! Is it for delivery (which address?) or will you pick it up here? 😊',
      r_preparo: function (o) { return '👩‍🍳 Order #' + o.n + ' is being prepared!'; },
      r_saiu: function (o) { return '🛵 Order #' + o.n + ' is out for delivery!'; },
      r_pronto: function (o) { return '🛍️ Order #' + o.n + ' is ready for pickup!'; },
      r_entregue: function (o) { return '🙏 Order #' + o.n + ' delivered. Enjoy!'; },
      when_delivery: function (h) { return 'Delivery ' + (h ? 'at ' + h : 'as soon as possible'); },
      when_pickup: function (h) { return 'Pickup ' + (h ? 'at ' + h : 'any time'); },
      reply_type: 'Chicken, please!', reply_addr: 'I’ll pick it up 😊', reply_items: 'One beef lunch box and one water',
      g: [
        { t: 'Organize the first message', d: 'Juliana sent an order her own way. Tap “Organize order” under her message.' },
        { t: 'Now you write one', d: 'Send an order your own way in the box below (there is a suggestion, change it as you like) and tap Send.' },
        { t: 'Incomplete order', d: 'Marcos didn’t say which lunch box he wants. Tap “Ask the customer” on his card.' },
        { t: 'Send it to the kitchen', d: 'Tap “Preparing →” on any new order. The customer is notified automatically.' },
        { t: 'Kitchen list', d: 'Tap “Kitchen list” to see everything that needs to go out, summed up.' }
      ],
      festa_t: 'Done! You ran the kitchen without copying anything by hand.',
      festa_d: 'Every message became an order, what was missing was asked, and the customer was notified at every stage. Keep playing: send other messages and move the orders along.',
      festa_watch: 'Watch the demo', festa_contact: 'I want this in my business',
      cap: [
        'The first order arrives, written the customer’s way.',
        'The bot pulls out items, address, time and payment…',
        '…builds the order on the board and confirms the total.',
        'Mr. Roberto will pick up and pay cash, needing change.',
        'A big office order, with a “no onions” note.',
        'Marcos didn’t say which lunch box: the bot asks instead of guessing.',
        'Reply received: the order completes itself.',
        'The team just moves the stages. Each customer is notified right away.',
        'In the end, the kitchen sees everything it needs to make, summed up.',
        'End of the demo. Why not try it yourself?'
      ],
      sample: [
        { who: 'Juliana', text: 'Hi! I’d like 2 chicken lunch boxes and 1 orange juice, deliver to Rua das Acácias, 120, at noon. Paying by pix 🙂' },
        { who: 'Mr. Roberto', text: 'good afternoon, one feijoada and a coke can please. i’ll pick it up at 12:30. cash, change for 50' },
        { who: 'Carla (office)', text: 'Office order: 3x pot roast, 2 vegetarian no onions and 5 waters. Av. Central 455, room 3. At 12h, card on delivery' },
        { who: 'Marcos', text: 'i want a lunch box pls, deliver to Rua do Sol 45' }
      ]
    }
  };

  var MENU = [
    { id: 'frango', pt: 'Marmita de frango', en: 'Chicken lunch box', preco: 22, marmita: true,
      syn: ['marmitas de frango', 'marmita de frango', 'chicken lunch boxes', 'chicken lunch box', 'frango grelhado', 'franguinho', 'frango', 'chicken'] },
    { id: 'carne', pt: 'Marmita de carne de panela', en: 'Pot roast lunch box', preco: 25, marmita: true,
      syn: ['marmitas de carne', 'marmita de carne', 'carne de panela', 'beef lunch boxes', 'beef lunch box', 'pot roast', 'carne', 'bife', 'beef'] },
    { id: 'veg', pt: 'Marmita vegetariana', en: 'Vegetarian lunch box', preco: 21, marmita: true,
      syn: ['marmitas vegetarianas', 'marmita vegetariana', 'vegetarian lunch boxes', 'vegetarian lunch box', 'vegetarianas', 'vegetariana', 'vegetarian', 'veggie', 'vegana', 'vegano', 'vegan', 'sem carne'] },
    { id: 'feijoada', pt: 'Feijoada', en: 'Feijoada', preco: 28, syn: ['feijoadas', 'feijoada'] },
    { id: 'suco', pt: 'Suco natural', en: 'Fresh juice', preco: 8, syn: ['sucos de laranja', 'suco de laranja', 'orange juices', 'orange juice', 'suco natural', 'sucos', 'suco', 'juices', 'juice'] },
    { id: 'refri', pt: 'Refrigerante lata', en: 'Soda can', preco: 6, syn: ['refrigerantes', 'refrigerante', 'coca lata', 'coke can', 'coca-cola', 'guarana', 'refris', 'refri', 'cocas', 'coca', 'coke', 'sodas', 'soda'] },
    { id: 'agua', pt: 'Água', en: 'Water', preco: 4, syn: ['aguas', 'agua', 'waters', 'water'] },
    { id: 'pudim', pt: 'Pudim', en: 'Flan', preco: 9, syn: ['pudins', 'pudim', 'sobremesa', 'dessert', 'flan'] }
  ];
  var NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10,
    a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

  /* ---------------- Leitura do texto ---------------- */
  function normalizar(txt) {
    var out = '', map = [];
    for (var i = 0; i < txt.length; i++) {
      var c = txt[i].normalize ? txt[i].normalize('NFD').replace(/[̀-ͯ]/g, '') : txt[i];
      c = c.toLowerCase();
      if (c.length !== 1) c = c.length ? c[0] : ' ';
      out += c; map.push(i);
    }
    map.push(txt.length);
    return { s: out, map: map };
  }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function livre(usados, a, b) { for (var i = 0; i < usados.length; i++) if (a < usados[i][1] && b > usados[i][0]) return false; return true; }

  function ler(texto) {
    var N = normalizar(texto), s = N.s, usados = [], marcas = [], itens = {}, ordem = [];
    var lista = [];
    MENU.forEach(function (m) { m.syn.forEach(function (sy) { lista.push({ sy: sy, m: m }); }); });
    lista.sort(function (a, b) { return b.sy.length - a.sy.length; });
    lista.forEach(function (e) {
      var re = new RegExp('(^|[^a-z0-9])(' + escRe(e.sy) + ')(?=$|[^a-z0-9])', 'g'), r;
      while ((r = re.exec(s))) {
        var ini = r.index + r[1].length, fim = ini + r[2].length;
        if (!livre(usados, ini, fim)) continue;
        // "a"/"an" só valem em inglês colados ao item; evita "a" solto em português
        var antes = s.slice(Math.max(0, ini - 32), ini);
        var q = /(\d+|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|an|a|one|two|three|four|five|six|seven|eight|nine|ten)\s*(?:x\s*)?(?:(?:latas?|cans?|garrafas?|bottles?)\s+(?:de\s+|of\s+)?)?(?:marmitas?\s+(?:de\s+)?)?$/.exec(antes);
        var qtd = 1, qIni = ini;
        if (q && (q[1] !== 'a' || /lunch|juice|coke|water|soda|flan|feijoada|chicken|beef|veg|pot/.test(e.sy))) {
          var v = /^\d+$/.test(q[1]) ? parseInt(q[1], 10) : NUM[q[1]];
          if (v && v < 100) { qtd = v; qIni = ini - q[0].length; }
        }
        var depois = /^\s*x\s*(\d+)/.exec(s.slice(fim, fim + 8)), qFim = fim;
        if (depois && qIni === ini) { qtd = parseInt(depois[1], 10); qFim = fim + depois[0].length; }
        usados.push([qIni, qFim]);
        marcas.push({ a: qIni, b: qFim, tipo: 'item' });
        if (!itens[e.m.id]) { itens[e.m.id] = 0; ordem.push(e.m.id); }
        itens[e.m.id] += qtd;
      }
    });
    // "marmita" sem tipo
    var ambigua = 0;
    var reM = /(^|[^a-z])((?:(\d+|uma|duas|tres|a|one|two|three)\s+)?(?:marmitas?|lunch box(?:es)?))(?=$|[^a-z])/g, rm;
    var temMarmita = ordem.some(function (id) { return MENU.filter(function (m) { return m.id === id; })[0].marmita; });
    while ((rm = reM.exec(s))) {
      var a0 = rm.index + rm[1].length, b0 = a0 + rm[2].length;
      if (!livre(usados, a0, b0)) continue;
      if (!temMarmita) { ambigua += rm[3] ? (/^\d+$/.test(rm[3]) ? parseInt(rm[3], 10) : NUM[rm[3]] || 1) : 1; marcas.push({ a: a0, b: b0, tipo: 'item' }); usados.push([a0, b0]); }
    }
    // endereço
    var endereco = null, retirada = false;
    var reE = /(^|[^a-z])((?:rua|r\.|av\.?|avenida|travessa|alameda|praca|estrada|rodovia|street|st\.)\s+[^,\n.;!?]+(?:,\s*(?:n\.?\s*)?\d+[a-z]?)?(?:\s*[,-]?\s*(?:apto?\.?|apartamento|sala|room|casa|bloco|apt\.?)\s*\d+)?)/;
    var re1 = reE.exec(s);
    if (re1) {
      var ea = re1.index + re1[1].length, eb = ea + re1[2].length;
      endereco = texto.slice(N.map[ea], N.map[eb]).replace(/[\s,]+$/, '');
      marcas.push({ a: ea, b: eb, tipo: 'addr' });
    }
    var reR = /(^|[^a-z])(vou retirar|retirar|retiro|vou buscar|buscar|busco|pego ai|pick (?:it )?up|pickup)(?=$|[^a-z])/.exec(s);
    if (reR && !endereco) { retirada = true; marcas.push({ a: reR.index + reR[1].length, b: reR.index + reR[1].length + reR[2].length, tipo: 'addr' }); }
    // horário
    var hora = null, rh;
    if ((rh = /(^|[^a-z])(ao meio[- ]dia|meio[- ]dia|at noon|noon)(?=$|[^a-z])/.exec(s))) {
      hora = '12:00'; marcas.push({ a: rh.index + rh[1].length, b: rh.index + rh[1].length + rh[2].length, tipo: 'time' });
    } else if ((rh = /(^|[^0-9a-z])((?:as |at )?([01]?\d|2[0-3])\s*(?:h|:)\s*([0-5]\d)?(?:\s*h)?|(?:at )?([1-9]|1[0-2])\s*(am|pm))(?=$|[^0-9a-z])/.exec(s))) {
      var hh, mm;
      if (rh[5]) { hh = parseInt(rh[5], 10) % 12 + (rh[6] === 'pm' ? 12 : 0); mm = '00'; }
      else { hh = parseInt(rh[3], 10); mm = rh[4] || '00'; }
      hora = (hh < 10 ? '0' : '') + hh + ':' + mm;
      marcas.push({ a: rh.index + rh[1].length, b: rh.index + rh[1].length + rh[2].length, tipo: 'time' });
    } else if ((rh = /(^|[^a-z])(o quanto antes|agora|asap|right now)(?=$|[^a-z])/.exec(s))) {
      hora = 'asap'; marcas.push({ a: rh.index + rh[1].length, b: rh.index + rh[1].length + rh[2].length, tipo: 'time' });
    }
    // pagamento
    var pag = null, troco = null, rp;
    if ((rp = /(^|[^a-z])(pix)(?=$|[^a-z])/.exec(s))) pag = 'pix';
    else if ((rp = /(^|[^a-z])(cartao(?: na entrega)?|credito|debito|card(?: on delivery)?)(?=$|[^a-z])/.exec(s))) pag = 'card';
    else if ((rp = /(^|[^a-z])(dinheiro|cash)(?=$|[^a-z])/.exec(s))) pag = 'cash';
    if (rp) marcas.push({ a: rp.index + rp[1].length, b: rp.index + rp[1].length + rp[2].length, tipo: 'pay' });
    var rt = /(^|[^a-z])((?:troco (?:pra|para|p\/)|change for)\s*(?:r\$\s*)?(\d+))/.exec(s);
    if (rt) { troco = rt[3]; if (!pag) pag = 'cash'; marcas.push({ a: rt.index + rt[1].length, b: rt.index + rt[1].length + rt[2].length, tipo: 'pay' }); }
    // observações
    var obs = [], ro, reO = /(^|[^a-z])((?:sem|no|without)\s+(?!carne)(cebola|cebolas|salada|pimenta|feijao|arroz|sal|molho|gelo|acucar|tomate|onions?|salad|pepper|ice|sugar|sauce|beans))(?=$|[^a-z])/g;
    while ((ro = reO.exec(s))) {
      var oa = ro.index + ro[1].length, ob = oa + ro[2].length;
      obs.push(texto.slice(N.map[oa], N.map[ob])); marcas.push({ a: oa, b: ob, tipo: 'obs' });
    }
    // as marcas voltam para o texto original
    marcas.forEach(function (m) { m.a = N.map[m.a]; m.b = N.map[m.b]; });
    marcas.sort(function (x, y) { return x.a - y.a; });
    var limpas = [], fimAnt = -1;
    marcas.forEach(function (m) { if (m.a >= fimAnt) { limpas.push(m); fimAnt = m.b; } });
    return { itens: itens, ordem: ordem, ambigua: ambigua, endereco: endereco, retirada: retirada, hora: hora, pag: pag, troco: troco, obs: obs, marcas: limpas };
  }

  /* ---------------- Estado & utilidades ---------------- */
  var L = 'pt', t = TXT.pt;
  var st = null, raiz = null, modo = null, play = null;
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function brl(v) { return 'R$ ' + v.toFixed(2).replace('.', ','); }
  function q(sel, el) { return (el || raiz).querySelector(sel); }
  function nomeItem(id) { var m = MENU.filter(function (x) { return x.id === id; })[0]; return m[L]; }
  function precoItem(id) { return MENU.filter(function (x) { return x.id === id; })[0].preco; }

  function novoEstado() { return { msgs: [], pedidos: [], seq: 0, n: 0, passo: 0, fim: false, kitchenAberta: false }; }

  function addMsg(who, text, lado, extra) {
    var m = { id: ++st.seq, who: who, text: text, lado: lado || 'in', organizado: false, marcas: null, pedido: null };
    if (extra) for (var k in extra) m[k] = extra[k];
    st.msgs.push(m);
    renderChat(m.id);
    return m;
  }

  function calcular(p) {
    var total = 0, linhas = [];
    p.leitura.ordem.forEach(function (id) {
      var qn = p.leitura.itens[id]; total += qn * precoItem(id);
      linhas.push(qn + '× ' + nomeItem(id));
    });
    p.total = total; p.linhas = linhas;
    var falta = [];
    if (p.leitura.ambigua) falta.push(t.miss_type);
    else if (!p.leitura.ordem.length) falta.push(t.miss_items);
    if (!p.leitura.endereco && !p.leitura.retirada) falta.push(t.miss_addr);
    p.falta = falta;
  }

  function organizar(msgId) {
    var m = st.msgs.filter(function (x) { return x.id === msgId; })[0];
    if (!m || m.organizado) return null;
    m.organizado = true;
    var lt = ler(m.text);
    m.marcas = lt.marcas;
    var p = { n: ++st.n, who: m.who, textos: [m.text], leitura: lt, etapa: 'novo', perguntado: false, msgId: m.id };
    calcular(p);
    st.pedidos.push(p);
    m.pedido = p.n;
    renderChat(m.id); renderBoard(p.n);
    if (!p.falta.length) confirmar(p);
    return p;
  }

  function quando(p) {
    var h = p.leitura.hora === 'asap' ? null : p.leitura.hora;
    return p.leitura.retirada ? t.when_pickup(h) : t.when_delivery(h);
  }
  function confirmar(p) {
    addMsg(t.bot, t.r_confirm({ n: p.n, resumo: p.linhas.join('\n'), totalTxt: brl(p.total), quando: quando(p) }), 'out', { para: p.who });
  }

  function perguntar(n) {
    var p = pedido(n); if (!p || p.perguntado || !p.falta.length) return;
    p.perguntado = true;
    var falta = p.falta[0];
    var pergunta = falta === t.miss_type ? t.r_ask_type : falta === t.miss_items ? t.r_ask_items : t.r_ask_addr;
    var resposta = falta === t.miss_type ? t.reply_type : falta === t.miss_items ? t.reply_items : t.reply_addr;
    addMsg(t.bot, pergunta, 'out', { para: p.who });
    renderBoard(n);
    agendar(function () {
      var m = addMsg(p.who, resposta, 'in', { organizado: true });
      var lt2 = ler(resposta);
      m.marcas = lt2.marcas; m.pedido = p.n;
      // junta a resposta ao pedido: a marmita sem tipo é substituída pelo tipo respondido
      var L1 = p.leitura;
      if (L1.ambigua && lt2.ordem.length) {
        var qn = L1.ambigua; L1.ambigua = 0;
        lt2.ordem.forEach(function (id, i) {
          var add = (i === 0 && lt2.itens[id] === 1) ? qn : lt2.itens[id];
          if (!L1.itens[id]) { L1.itens[id] = 0; L1.ordem.push(id); }
          L1.itens[id] += add;
        });
      } else {
        lt2.ordem.forEach(function (id) { if (!L1.itens[id]) { L1.itens[id] = 0; L1.ordem.push(id); } L1.itens[id] += lt2.itens[id]; });
      }
      if (lt2.endereco) L1.endereco = lt2.endereco;
      if (lt2.retirada) L1.retirada = true;
      if (lt2.hora && !L1.hora) L1.hora = lt2.hora;
      if (lt2.pag && !L1.pag) L1.pag = lt2.pag;
      p.perguntado = false;
      calcular(p);
      renderChat(m.id); renderBoard(p.n);
      if (!p.falta.length) { confirmar(p); evento('completo', p); }
    }, 1300);
  }

  var ORDEM = ['novo', 'preparo', 'saiu', 'entregue'];
  function avancar(n) {
    var p = pedido(n); if (!p || p.falta.length) return;
    var i = ORDEM.indexOf(p.etapa); if (i >= 3) return;
    p.etapa = ORDEM[i + 1];
    var r = p.etapa === 'preparo' ? t.r_preparo(p) : p.etapa === 'saiu' ? (p.leitura.retirada ? t.r_pronto(p) : t.r_saiu(p)) : t.r_entregue(p);
    addMsg(t.bot, r, 'out', { para: p.who });
    renderBoard(n, true);
    evento('avancou', p);
  }
  function pedido(n) { return st.pedidos.filter(function (x) { return x.n === n; })[0]; }

  /* ---------------- Render ---------------- */
  function marcar(text, marcas) {
    if (!marcas || !marcas.length) return esc(text);
    var out = '', pos = 0;
    marcas.forEach(function (m) {
      out += esc(text.slice(pos, m.a)) + '<mark class="pw-m pw-m-' + m.tipo + '">' + esc(text.slice(m.a, m.b)) + '</mark>';
      pos = m.b;
    });
    return out + esc(text.slice(pos));
  }

  function htmlMsg(m) {
    var cls = 'pw-msg ' + (m.lado === 'out' ? 'is-out' : 'is-in');
    var quem = m.lado === 'out' ? t.bot + ' → ' + esc(m.para || '') : esc(m.who);
    var acao = '';
    if (m.lado === 'in' && !m.organizado) acao = '<button type="button" class="pw-org" data-acao="organizar" data-id="' + m.id + '">' + esc(t.organize) + '</button>';
    else if (m.lado === 'in' && m.pedido) acao = '<span class="pw-tag">→ #' + m.pedido + '</span>';
    return '<div class="' + cls + '" data-msg="' + m.id + '"><span class="pw-quem">' + quem + '</span><div class="pw-bolha">' +
      marcar(m.text, m.marcas).replace(/\n/g, '<br>') + '</div>' + acao + '</div>';
  }

  function renderChat(focoId) {
    var feed = q('.pw-feed'); if (!feed) return;
    feed.innerHTML = st.msgs.map(htmlMsg).join('');
    var algumMarcado = st.msgs.some(function (m) { return m.marcas && m.marcas.length; });
    q('.pw-legenda').hidden = !algumMarcado;
    if (focoId) { var el = feed.querySelector('[data-msg="' + focoId + '"]'); if (el) rolarDentro(feed, el); }
    aplicarAlvo();
  }

  function htmlPedido(p) {
    var lt = p.leitura, linhas = p.linhas.slice();
    if (lt.ambigua) linhas.unshift(lt.ambigua + '× ' + t.marmita_q);
    var onde = lt.endereco ? '📍 ' + esc(lt.endereco) : lt.retirada ? '🛍️ ' + esc(t.pickup) : '';
    var hora = lt.hora === 'asap' ? t.asap : lt.hora ? lt.hora : t.no_time;
    var pag = lt.pag === 'pix' ? t.pay_pix : lt.pag === 'card' ? t.pay_card : lt.pag === 'cash' ? t.pay_cash + (lt.troco ? ' (' + t.change + lt.troco + ')' : '') : t.no_pay;
    var acoes = '';
    if (p.falta.length) {
      acoes = p.perguntado ? '<span class="pw-esperando">' + esc(t.asked) + '</span>'
        : '<button type="button" class="pw-btn pw-btn-ask" data-acao="perguntar" data-n="' + p.n + '">' + esc(t.ask) + '</button>';
    } else if (p.etapa !== 'entregue') {
      var lab = p.etapa === 'novo' ? t.adv_preparo : p.etapa === 'preparo' ? (lt.retirada ? t.adv_pronto : t.adv_saiu) : t.adv_entregue;
      acoes = '<button type="button" class="pw-btn" data-acao="avancar" data-n="' + p.n + '">' + esc(lab) + '</button>';
    }
    return '<article class="pw-card' + (p.falta.length ? ' is-falta' : '') + '" data-pedido="' + p.n + '">' +
      '<header><strong>#' + p.n + '</strong> <span>' + esc(p.who) + '</span></header>' +
      '<ul>' + linhas.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
      (lt.obs.length ? '<p class="pw-obs">⚠ ' + esc(lt.obs.join(', ')) + '</p>' : '') +
      (onde ? '<p class="pw-linha">' + onde + '</p>' : '') +
      '<p class="pw-linha">🕒 ' + esc(hora) + ' · 💳 ' + esc(pag) + '</p>' +
      (p.falta.length ? '<p class="pw-falta">' + esc(t.missing) + ' ' + esc(p.falta.join(', ')) + '</p>' : '<p class="pw-total">' + esc(t.total) + ': <b>' + brl(p.total) + '</b></p>') +
      (acoes ? '<div class="pw-card-acoes">' + acoes + '</div>' : '') + '</article>';
  }

  function renderBoard(focoN, mover) {
    ORDEM.forEach(function (e) {
      var col = q('[data-col="' + e + '"] .pw-col-lista');
      var ps = st.pedidos.filter(function (p) { return p.etapa === e; });
      col.innerHTML = ps.map(htmlPedido).join('');
      q('[data-col="' + e + '"] .pw-col-n').textContent = ps.length;
    });
    var abertos = st.pedidos.filter(function (p) { return !p.falta.length; });
    var nItens = 0, total = 0;
    abertos.forEach(function (p) { total += p.total; p.leitura.ordem.forEach(function (id) { nItens += p.leitura.itens[id]; }); });
    q('.pw-resumo-txt').innerHTML = '<b>' + st.pedidos.length + '</b> ' + esc(t.orders) + ' · <b>' + nItens + '</b> ' + esc(t.items) + ' · ' + esc(t.day_total) + ' <b>' + brl(total) + '</b>';
    if (focoN) {
      var card = q('[data-pedido="' + focoN + '"]');
      if (card) {
        card.classList.add(mover ? 'is-movido' : 'is-novo');
        var colEl = card.closest('.pw-col');
        var board = q('.pw-colunas'); if (board && colEl) board.scrollTo({ left: colEl.offsetLeft - 8, behavior: 'smooth' });
        rolarDentro(card.closest('.pw-col-lista'), card);
      }
    }
    if (st.kitchenAberta) renderCozinha();
    aplicarAlvo();
  }

  function renderCozinha() {
    var soma = {}, ordem = [];
    st.pedidos.forEach(function (p) {
      if (p.falta.length || (p.etapa !== 'novo' && p.etapa !== 'preparo')) return;
      p.leitura.ordem.forEach(function (id) { if (!soma[id]) { soma[id] = 0; ordem.push(id); } soma[id] += p.leitura.itens[id]; });
    });
    var corpo = ordem.length ? '<ul class="pw-cozinha-lista">' + ordem.map(function (id) {
      return '<li><b>' + soma[id] + '×</b> ' + esc(nomeItem(id)) + '</li>';
    }).join('') + '</ul>' : '<p>' + esc(t.kitchen_empty) + '</p>';
    var obs = [];
    st.pedidos.forEach(function (p) { if (p.leitura.obs.length && (p.etapa === 'novo' || p.etapa === 'preparo')) obs.push('#' + p.n + ': ' + p.leitura.obs.join(', ')); });
    q('.pw-cozinha-corpo').innerHTML = '<p class="pw-cozinha-nota">' + esc(t.kitchen_note) + '</p>' + corpo +
      (obs.length ? '<p class="pw-obs">⚠ ' + esc(obs.join(' · ')) + '</p>' : '');
  }
  function abrirCozinha(abrir) {
    st.kitchenAberta = abrir !== false;
    var m = q('.pw-cozinha'); m.hidden = !st.kitchenAberta;
    if (st.kitchenAberta) { renderCozinha(); evento('cozinha'); }
  }

  function rolarDentro(box, el) {
    if (!box || !el) return;
    var top = el.offsetTop - box.offsetTop;
    if (top < box.scrollTop || top + el.offsetHeight > box.scrollTop + box.clientHeight) {
      box.scrollTo({ top: Math.max(0, top - 12), behavior: 'smooth' });
    }
  }

  /* ---------------- Montagem ---------------- */
  function montar() {
    raiz.innerHTML =
      '<div class="ausb-tour" data-tour>' +
        '<div class="ausb-tour-top">' +
          '<p class="ausb-agora"><span class="ausb-agora-n" data-tour-n></span><strong data-tour-t></strong><span class="ausb-agora-d" data-tour-d></span></p>' +
          '<div class="ausb-progresso"><div class="ausb-barra"><span data-tour-barra></span></div></div>' +
          '<div class="ausb-tour-acoes">' +
            '<button type="button" class="ausb-mini sec" data-acao="pausar" hidden>' + esc(t.pause) + '</button>' +
            '<button type="button" class="ausb-mini sec" data-acao="mostrar" hidden>' + esc(t.show_me) + '</button>' +
            '<button type="button" class="ausb-mini sec" data-acao="recomecar">' + esc(t.restart) + '</button>' +
            '<button type="button" class="ausb-mini sec" data-acao="sair">' + esc(t.exit) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="au-shell pw-shell">' +
        '<div class="au-chrome"><span class="au-dots"><i></i><i></i><i></i></span><span class="au-chrome-t">' + esc(t.shop) + '</span></div>' +
        '<div class="pw-stage">' +
          '<section class="pw-chat" aria-label="' + esc(t.inbox) + '">' +
            '<h3 class="pw-h">' + esc(t.inbox) + '</h3>' +
            '<div class="pw-feed" aria-live="polite"></div>' +
            '<div class="pw-legenda" hidden>' + esc(t.legend) + ' <mark class="pw-m pw-m-item">' + esc(t.lg_item) + '</mark><mark class="pw-m pw-m-addr">' + esc(t.lg_addr) + '</mark><mark class="pw-m pw-m-time">' + esc(t.lg_time) + '</mark><mark class="pw-m pw-m-pay">' + esc(t.lg_pay) + '</mark><mark class="pw-m pw-m-obs">' + esc(t.lg_obs) + '</mark></div>' +
            '<form class="pw-composer" data-composer><label class="au-sr" for="pw-input">' + esc(t.placeholder) + '</label>' +
              '<textarea id="pw-input" rows="2" maxlength="400" placeholder="' + esc(t.placeholder) + '"></textarea>' +
              '<button type="submit" class="pw-btn pw-send">' + esc(t.send) + '</button></form>' +
          '</section>' +
          '<section class="pw-board" aria-label="' + esc(t.board) + '">' +
            '<div class="pw-board-top"><h3 class="pw-h">' + esc(t.board) + '</h3><p class="pw-resumo-txt"></p>' +
              '<button type="button" class="pw-btn pw-btn-cozinha" data-acao="cozinha">' + esc(t.kitchen_btn) + '</button></div>' +
            '<div class="pw-colunas">' + ORDEM.map(function (e) {
              return '<div class="pw-col" data-col="' + e + '"><h4>' + esc(t['col_' + e]) + ' <span class="pw-col-n">0</span></h4><div class="pw-col-lista"></div></div>';
            }).join('') + '</div>' +
          '</section>' +
          '<div class="pw-cozinha" hidden role="dialog" aria-label="' + esc(t.kitchen_title) + '"><div class="pw-cozinha-box">' +
            '<h4>' + esc(t.kitchen_title) + '</h4><div class="pw-cozinha-corpo"></div>' +
            '<button type="button" class="pw-btn" data-acao="fechar-cozinha">' + esc(t.close) + '</button></div></div>' +
          '<div class="au-festa" hidden></div>' +
        '</div>' +
      '</div>';
    renderChat(); renderBoard();
  }

  /* ---------------- Guia (alvo pulsante) ---------------- */
  var alvoSel = null;
  function aplicarAlvo() {
    Array.prototype.forEach.call(raiz.querySelectorAll('.au-alvo'), function (e) { e.classList.remove('au-alvo'); });
    if (!alvoSel) return;
    var el = typeof alvoSel === 'function' ? alvoSel() : q(alvoSel);
    if (el) el.classList.add('au-alvo');
  }
  function alvoAtual() { return typeof alvoSel === 'function' ? alvoSel() : alvoSel ? q(alvoSel) : null; }
  function mostrarAlvo() {
    var el = alvoAtual(); if (!el) return;
    var box = el.closest('.pw-feed') || el.closest('.pw-col-lista');
    if (box) rolarDentro(box, el);
    var col = el.closest('.pw-col'); if (col) q('.pw-colunas').scrollTo({ left: col.offsetLeft - 8, behavior: 'smooth' });
    rolarPagina(el, 'centro');
  }

  function barra(n, total, titulo, desc, rotulo) {
    q('[data-tour-n]').textContent = rotulo || (t.step + ' ' + n + ' ' + t.of + ' ' + total);
    q('[data-tour-t]').textContent = titulo || '';
    q('[data-tour-d]').textContent = desc || '';
    q('[data-tour-barra]').style.width = Math.round(100 * n / total) + '%';
  }

  var PASSOS = [
    { alvo: function () { return q('[data-acao="organizar"][data-id="1"]'); } },
    { alvo: '[data-composer]', entrar: function () { var ta = q('#pw-input'); if (!ta.value) ta.value = t.suggestion; } },
    { alvo: function () { var p = st.pedidos.filter(function (x) { return x.who === TXT[L].sample[3].who; })[0]; return p ? q('[data-pedido="' + p.n + '"] [data-acao="perguntar"]') : null; },
      entrar: function () {
        var s = TXT[L].sample[3];
        agendar(function () { var m = addMsg(s.who, s.text); agendar(function () { organizar(m.id); aplicarAlvo(); mostrarAlvo(); }, 700); }, 300);
      } },
    { alvo: function () { return q('[data-col="novo"] [data-acao="avancar"]'); } },
    { alvo: '[data-acao="cozinha"]' }
  ];
  function irPasso(i) {
    st.passo = i;
    if (i >= PASSOS.length) { alvoSel = null; aplicarAlvo(); festa(); return; }
    var p = PASSOS[i], g = t.g[i];
    barra(i + 1, PASSOS.length, g.t, g.d);
    q('[data-acao="mostrar"]').hidden = false;
    alvoSel = p.alvo;
    if (p.entrar) p.entrar();
    aplicarAlvo();
    agendar(mostrarAlvo, 350);
  }
  function evento(tipo, p) {
    if (modo !== 'guiado' || st.fim) return;
    var i = st.passo;
    if (i === 0 && tipo === 'organizou') irPasso(1);
    else if (i === 1 && tipo === 'organizou' && p && p.who === t.you) irPasso(2);
    else if (i === 2 && tipo === 'completo' && p && p.who === TXT[L].sample[3].who) irPasso(3);
    else if (i === 3 && tipo === 'avancou') irPasso(4);
    else if (i === 4 && tipo === 'cozinha') { st.passo = 5; agendar(function () { abrirCozinha(false); irPasso(5); }, 2600); }
  }

  function festa() {
    st.fim = true;
    barra(5, 5, t.festa_t, '');
    q('[data-acao="mostrar"]').hidden = true;
    var f = q('.au-festa');
    f.innerHTML = '<p class="au-festa-t">🎉 ' + esc(t.festa_t) + '</p><p class="au-festa-d">' + esc(t.festa_d) + '</p>' +
      '<div class="au-festa-acoes"><button type="button" class="ausb-mini" data-acao="assistir">' + esc(t.festa_watch) + '</button>' +
      '<a class="ausb-mini sec" href="contact.html" data-barba-prevent>' + esc(t.festa_contact) + '</a>' +
      '<button type="button" class="ausb-mini sec" data-acao="fechar-festa">' + esc(t.close) + '</button></div>';
    f.hidden = false;
  }

  /* ---------------- Demonstração automática ---------------- */
  var timers = [];
  function agendar(fn, ms) { var id = setTimeout(function () { timers = timers.filter(function (x) { return x !== id; }); fn(); }, ms); timers.push(id); }
  function limparTimers() { timers.forEach(clearTimeout); timers = []; }

  function roteiro() {
    var S = TXT[L].sample, ids = {}, achar = function (who) { return st.pedidos.filter(function (p) { return p.who === who; })[0]; };
    var c = function (i) { return function () { barra(i + 1, t.cap.length, t.cap[i], '', t.demo); }; };
    return [
      [0, c(0)], [300, function () { ids.j = addMsg(S[0].who, S[0].text).id; }],
      [1500, c(1)], [200, function () { organizar(ids.j); }],
      [1600, c(2)],
      [2200, c(3)], [300, function () { ids.r = addMsg(S[1].who, S[1].text).id; }], [1400, function () { organizar(ids.r); }],
      [2200, c(4)], [300, function () { ids.c = addMsg(S[2].who, S[2].text).id; }], [1400, function () { organizar(ids.c); }],
      [2400, c(5)], [300, function () { ids.m = addMsg(S[3].who, S[3].text).id; }], [1400, function () { organizar(ids.m); }],
      [1500, function () { perguntar(achar(S[3].who).n); }],
      [1500, c(6)],
      [2600, c(7)], [400, function () { avancar(achar(S[0].who).n); }], [1300, function () { avancar(achar(S[2].who).n); }],
      [1300, function () { avancar(achar(S[1].who).n); }], [1300, function () { avancar(achar(S[0].who).n); }],
      [1300, function () { avancar(achar(S[1].who).n); }], [1300, function () { avancar(achar(S[0].who).n); }],
      [1800, c(8)], [300, function () { abrirCozinha(true); }],
      [4200, function () { abrirCozinha(false); c(9)(); fimDemo(); }]
    ];
  }
  function tocar() {
    var passos = roteiro(), i = 0;
    play = { pausado: false, prox: function () {
      if (!play || play.pausado || i >= passos.length) return;
      var p = passos[i++];
      agendar(function () { p[1](); play && play.prox(); }, p[0]);
    } };
    play.prox();
  }
  function pausar() {
    if (!play) return;
    var b = q('[data-acao="pausar"]');
    if (play.pausado) { play.pausado = false; b.textContent = t.pause; play.prox(); }
    else { play.pausado = true; limparTimers(); b.textContent = t.resume; }
  }
  function fimDemo() {
    play = null;
    q('[data-acao="pausar"]').hidden = true;
    var f = q('.au-festa');
    f.innerHTML = '<p class="au-festa-t">' + esc(t.cap[9]) + '</p><div class="au-festa-acoes">' +
      '<button type="button" class="ausb-mini" data-acao="guiado">' + esc(TXT[L] === TXT.pt ? 'Experimente você' : 'Try it yourself') + '</button>' +
      '<button type="button" class="ausb-mini sec" data-acao="fechar-festa">' + esc(t.close) + '</button></div>';
    f.hidden = false;
  }

  /* ---------------- Ciclo ---------------- */
  function sair() {
    limparTimers(); play = null; alvoSel = null;
    raiz.hidden = true; raiz.innerHTML = '';
    var esc0 = document.querySelector('[data-ausb-escolha]'); if (esc0) esc0.hidden = false;
    document.documentElement.classList.remove('ausb-aberto'); syncLoco();
    var s = document.getElementById('sandbox-showcase'); if (s) rolarPagina(s, 'topo');
  }

  function iniciar(m) {
    L = typeof window.auLang === 'function' ? window.auLang() : 'pt'; t = TXT[L];
    raiz = document.getElementById('ausb-root');
    limparTimers(); play = null; alvoSel = null;
    modo = m === 'auto' ? 'auto' : 'guiado';
    st = novoEstado();
    var escolha = document.querySelector('[data-ausb-escolha]'); if (escolha) escolha.hidden = true;
    raiz.hidden = false;
    document.documentElement.classList.add('ausb-aberto');
    montar();
    var tour = q('[data-tour]');
    tour.classList.toggle('is-auto', modo === 'auto');
    if (modo === 'auto') {
      q('[data-acao="pausar"]').hidden = false;
      tocar();
    } else {
      var S = t.sample;
      addMsg(S[0].who, S[0].text);
      irPasso(0);
    }
    rolarPagina(raiz, 'topo');
    observarAltura(raiz); syncLoco();
    if (!raiz.getAttribute('data-ligado')) { raiz.setAttribute('data-ligado', '1'); ligar(); }
  }

  function ligar() {
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-acao]'); if (!b || !raiz.contains(b)) return;
      var a = b.getAttribute('data-acao');
      if (play && /organizar|perguntar|avancar/.test(a)) return; // na demonstração automática, só assistir
      if (a === 'organizar') { var p = organizar(parseInt(b.getAttribute('data-id'), 10)); if (p) evento('organizou', p); }
      else if (a === 'perguntar') perguntar(parseInt(b.getAttribute('data-n'), 10));
      else if (a === 'avancar') avancar(parseInt(b.getAttribute('data-n'), 10));
      else if (a === 'cozinha') abrirCozinha(true);
      else if (a === 'fechar-cozinha') abrirCozinha(false);
      else if (a === 'pausar') pausar();
      else if (a === 'mostrar') mostrarAlvo();
      else if (a === 'recomecar') iniciar(modo);
      else if (a === 'sair') sair();
      else if (a === 'assistir') iniciar('auto');
      else if (a === 'guiado') iniciar('guiado');
      else if (a === 'fechar-festa') q('.au-festa').hidden = true;
    });
    raiz.addEventListener('submit', function (e) {
      if (!e.target.matches('[data-composer]')) return;
      e.preventDefault();
      if (play) return;
      var ta = q('#pw-input'), v = ta.value.trim();
      if (!v) { ta.focus(); return; }
      ta.value = '';
      var m = addMsg(t.you, v);
      agendar(function () { var p = organizar(m.id); if (p) evento('organizou', p); }, 600);
    });
    raiz.addEventListener('keydown', function (e) {
      if (e.target.id === 'pw-input' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); q('[data-composer] button').click(); }
    });
    window.addEventListener('portfolio:langchange', function () { if (!raiz.hidden && st) iniciar(modo); });
  }

  window.PedidosSandbox = { iniciar: iniciar, _ler: ler };
})();
