/* ==========================================================================
   Relatório no Automático — sandbox (PT|EN). Tudo roda no navegador.
   Planilha bagunçada (exemplo fictício ou CSV do visitante) -> limpeza com a
   lista do que mudou -> relatório (números, gráfico, alertas, resumo) -> envio
   agendado (simulado). Modos: "auto" (roda sozinho) e "guiado" (5 passos).
   Carregado sob demanda por i18n-automacao.js -> window.RelatorioSandbox.iniciar(modo)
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
      shop: 'Mercearia Serra Azul (fictícia) — vendas.csv',
      e1: 'Planilha', e2: 'Limpeza', e3: 'Relatório', e4: 'Envio',
      p1_t: 'A planilha da semana', p1_d: 'Oito semanas de vendas, uma linha por produto por dia, preenchida à mão pela equipe. Repare nas linhas marcadas: é aqui que a manhã de segunda se perde.',
      load_sample: 'Carregar planilha de exemplo', upload: 'Usar a minha planilha (.csv)', dl_sample: 'Baixar o exemplo (.csv)',
      upload_note: 'Sua planilha é lida só no seu navegador: nada é enviado. Precisa ter colunas de data, produto, quantidade e valor.',
      rows: 'linhas', problems: 'com problema', more_rows: function (n) { return '… e mais ' + n + ' linhas'; },
      only_bad: 'Mostrar só as linhas com problema', show_all: 'Mostrar todas',
      h_data: 'Data', h_prod: 'Produto', h_cat: 'Categoria', h_qtd: 'Qtd', h_val: 'Valor',
      clean: 'Limpar dados →', p2_t: 'O que foi corrigido', p2_d: 'Nada é escondido: cada correção fica listada, com exemplos.',
      fx_dup: function (n) { return '<b>' + n + '</b> linhas repetidas removidas'; }, fx_dup_s: 'mesma data, produto, quantidade e valor lançados duas vezes',
      fx_nome: function (n, g) { return '<b>' + n + '</b> nomes de produto padronizados em ' + g + ' produtos'; },
      fx_data: function (n) { return '<b>' + n + '</b> datas convertidas para o mesmo formato'; }, fx_data_s: 'ex.: 2026-11-24 → 24/11/2026',
      fx_val: function (n) { return '<b>' + n + '</b> valores ajustados (R$, vírgula e ponto)'; }, fx_val_s: 'ex.: “R$ 18,90” e “18.9” → 18,90',
      fx_vazio: function (n) { return '<b>' + n + '</b> linhas sem quantidade deixadas de fora'; }, fx_vazio_s: 'aparecem no relatório como aviso, para alguém conferir',
      fx_none: 'Nenhum problema encontrado: a planilha já estava limpa.',
      gen: 'Gerar relatório →', dl_clean: 'Baixar planilha limpa (.csv)',
      week_of: function (a, b) { return 'Semana de ' + a + ' a ' + b; },
      k_rev: 'Faturamento', k_items: 'Itens vendidos', k_top: 'Campeão', k_day: 'Média por dia', vs_prev: 'vs. semana anterior',
      chart_t: 'Faturamento por semana', top_t: 'Top 5 produtos da semana', alerts_t: 'Alertas', summary_t: 'Resumo para o dono',
      th_prod: 'Produto', th_qtd: 'Qtd', th_rev: 'Faturamento', th_var: 'Var.',
      a_stock_crit: function (p, d) { return p + ': estoque para ~' + d + (d === 1 ? ' dia' : ' dias') + '. Pedir hoje.'; },
      a_stock_warn: function (p, d) { return p + ': estoque para ~' + d + ' dias.'; },
      a_stock_d: function (e, m) { return 'Estoque atual ' + e + ' un.; vende em média ' + m + ' por dia nas últimas 2 semanas.'; },
      a_stop: function (p) { return p + ': nenhuma venda há 2 semanas.'; },
      a_stop_d: function (m) { return 'Vendia em média ' + m + ' por semana antes. Vale conferir preço, validade ou se está na prateleira.'; },
      a_drop: function (p, v) { return p + ': vendas ' + v + '% abaixo da média.'; },
      a_drop_d: 'Comparado com a média das 4 semanas anteriores.',
      a_up: function (p, v) { return p + ': vendas ' + v + '% acima da média.'; },
      a_up_d: 'Boa notícia: vale garantir estoque para a próxima semana.',
      a_empty: function (n) { return n + ' linhas sem quantidade na planilha.'; }, a_empty_d: 'Ficaram fora das contas. Vale pedir para quem lançou conferir.',
      a_none: 'Nenhum alerta nesta semana.',
      sum: function (o) {
        return o.semana + ', a loja faturou ' + o.rev + ' (' + o.varTxt + ' em relação à semana anterior), com ' + o.items + ' itens vendidos. ' +
          'O produto que mais trouxe dinheiro foi ' + o.top + '. ' + (o.alerta ? 'Ponto de atenção: ' + o.alerta : 'Nenhum ponto de atenção nesta semana.');
      },
      up: 'alta de ', down: 'queda de ', flat: 'estável',
      time_manual: 'Feito à mão: ~2 h toda segunda', time_auto: function (ms) { return 'Aqui: ' + ms + ' (limpeza + cálculos)'; },
      print: 'Imprimir / salvar PDF', schedule_go: 'Programar envio automático →',
      p4_t: 'Deixe no automático', p4_d: 'Escolha quando o relatório chega e para quem. Nesta demonstração nada é enviado de verdade.',
      f_day: 'Dia', f_hour: 'Horário', f_to: 'Enviar para', f_to_ph: 'dono@exemplo.com',
      days: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
      schedule: 'Agendar envio', scheduled: function (d, h, to) { return '✅ Agendado: toda ' + d.toLowerCase() + ' às ' + h + ' para ' + to + '. (Simulação: nenhum e-mail é enviado.)'; },
      mail_from: 'De', mail_subject: 'Assunto', mail_subj: function (s) { return 'Relatório semanal — ' + s; }, mail_bot: 'Relatório no Automático',
      err_cols: function (f) { return 'Não encontrei as colunas: ' + f + '. Use nomes como Data, Produto, Quantidade e Valor.'; },
      err_read: 'Não consegui ler esse arquivo. Salve como CSV (separado por vírgula ou ponto e vírgula) e tente de novo.',
      err_big: 'Arquivo grande demais para a demonstração (máx. 5 MB).',
      err_empty: 'Não sobrou nenhuma linha válida depois da limpeza.',
      restart: 'Recomeçar', exit: 'Sair', pause: 'Pausar', resume: 'Continuar', show_me: 'Me mostre', close: 'Fechar',
      step: 'Passo', of: 'de', demo: 'Demonstração',
      g: [
        { t: 'Abra a planilha da semana', d: 'Toque em “Carregar planilha de exemplo” (ou use a sua, em .csv).' },
        { t: 'Limpe os dados', d: 'Veja as linhas marcadas e toque em “Limpar dados”.' },
        { t: 'Gere o relatório', d: 'Cada correção está listada. Agora toque em “Gerar relatório”.' },
        { t: 'Leia um alerta', d: 'Toque em um dos alertas para ver o porquê.' },
        { t: 'Deixe no automático', d: 'Toque em “Programar envio automático” e depois em “Agendar envio”.' }
      ],
      festa_t: 'Pronto! O relatório de segunda agora chega sozinho.',
      festa_d: 'A planilha foi limpa sem esconder nada, os números foram calculados e os alertas apontam o que fazer. Teste com a sua planilha (.csv) se quiser: nada sai do seu navegador.',
      festa_watch: 'Assistir à demonstração', festa_contact: 'Quero isso no meu negócio', try_it: 'Experimente você',
      cap: [
        'Segunda de manhã: chega a planilha da semana.',
        'Linhas repetidas, nomes escritos de vários jeitos, datas e valores misturados.',
        'A limpeza corrige tudo e lista cada mudança.',
        'O relatório se monta: números, gráfico e comparação com a semana anterior.',
        'Os alertas dizem o que fazer, como pedir leite antes de faltar.',
        'E o resumo vem escrito, pronto para o dono ler no celular.',
        'Por fim, o envio fica agendado para toda segunda às 8h.',
        'Fim da demonstração. Que tal tentar você mesmo, até com a sua planilha?'
      ]
    },
    en: {
      shop: 'Serra Azul Grocery (fictional) — sales.csv',
      e1: 'Spreadsheet', e2: 'Clean-up', e3: 'Report', e4: 'Delivery',
      p1_t: 'This week’s spreadsheet', p1_d: 'Eight weeks of sales, one row per product per day, typed in by hand by the team. Look at the highlighted rows: this is where Monday morning goes.',
      load_sample: 'Load the sample spreadsheet', upload: 'Use my own spreadsheet (.csv)', dl_sample: 'Download the sample (.csv)',
      upload_note: 'Your spreadsheet is read only in your browser: nothing is uploaded. It needs date, product, quantity and value columns.',
      rows: 'rows', problems: 'with problems', more_rows: function (n) { return '… and ' + n + ' more rows'; },
      only_bad: 'Show only rows with problems', show_all: 'Show all',
      h_data: 'Date', h_prod: 'Product', h_cat: 'Category', h_qtd: 'Qty', h_val: 'Value',
      clean: 'Clean the data →', p2_t: 'What was fixed', p2_d: 'Nothing is hidden: every fix is listed, with examples.',
      fx_dup: function (n) { return '<b>' + n + '</b> duplicate rows removed'; }, fx_dup_s: 'same date, product, quantity and value entered twice',
      fx_nome: function (n, g) { return '<b>' + n + '</b> product names standardized into ' + g + ' products'; },
      fx_data: function (n) { return '<b>' + n + '</b> dates converted to one format'; }, fx_data_s: 'e.g. 2026-11-24 → 24/11/2026',
      fx_val: function (n) { return '<b>' + n + '</b> values fixed (R$, commas and dots)'; }, fx_val_s: 'e.g. “R$ 18,90” and “18.9” → 18,90',
      fx_vazio: function (n) { return '<b>' + n + '</b> rows without quantity left out'; }, fx_vazio_s: 'they show up in the report as a warning, for someone to check',
      fx_none: 'No problems found: the spreadsheet was already clean.',
      gen: 'Generate report →', dl_clean: 'Download clean spreadsheet (.csv)',
      week_of: function (a, b) { return 'Week of ' + a + ' to ' + b; },
      k_rev: 'Revenue', k_items: 'Items sold', k_top: 'Top seller', k_day: 'Daily average', vs_prev: 'vs. previous week',
      chart_t: 'Revenue per week', top_t: 'Top 5 products this week', alerts_t: 'Alerts', summary_t: 'Summary for the owner',
      th_prod: 'Product', th_qtd: 'Qty', th_rev: 'Revenue', th_var: 'Chg.',
      a_stock_crit: function (p, d) { return p + ': stock for ~' + d + (d === 1 ? ' day' : ' days') + '. Order today.'; },
      a_stock_warn: function (p, d) { return p + ': stock for ~' + d + ' days.'; },
      a_stock_d: function (e, m) { return 'Current stock ' + e + ' units; selling ' + m + ' a day on average over the last 2 weeks.'; },
      a_stop: function (p) { return p + ': no sales in 2 weeks.'; },
      a_stop_d: function (m) { return 'It used to sell ' + m + ' a week. Worth checking price, expiry date or whether it is on the shelf.'; },
      a_drop: function (p, v) { return p + ': sales ' + v + '% below average.'; },
      a_drop_d: 'Compared with the average of the previous 4 weeks.',
      a_up: function (p, v) { return p + ': sales ' + v + '% above average.'; },
      a_up_d: 'Good news: make sure there is stock for next week.',
      a_empty: function (n) { return n + ' rows without quantity in the spreadsheet.'; }, a_empty_d: 'They were left out of the numbers. Ask whoever entered them to check.',
      a_none: 'No alerts this week.',
      sum: function (o) {
        return o.semana + ', the shop made ' + o.rev + ' (' + o.varTxt + ' compared with the previous week), with ' + o.items + ' items sold. ' +
          'The product that brought in the most was ' + o.top + '. ' + (o.alerta ? 'Watch out: ' + o.alerta : 'Nothing to watch out for this week.');
      },
      up: 'up ', down: 'down ', flat: 'flat',
      time_manual: 'By hand: ~2 h every Monday', time_auto: function (ms) { return 'Here: ' + ms + ' (clean-up + numbers)'; },
      print: 'Print / save as PDF', schedule_go: 'Schedule automatic delivery →',
      p4_t: 'Put it on autopilot', p4_d: 'Choose when the report arrives and who gets it. Nothing is actually sent in this demo.',
      f_day: 'Day', f_hour: 'Time', f_to: 'Send to', f_to_ph: 'owner@example.com',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      schedule: 'Schedule delivery', scheduled: function (d, h, to) { return '✅ Scheduled: every ' + d + ' at ' + h + ' to ' + to + '. (Simulation: no email is sent.)'; },
      mail_from: 'From', mail_subject: 'Subject', mail_subj: function (s) { return 'Weekly report — ' + s; }, mail_bot: 'Auto Report',
      err_cols: function (f) { return 'Could not find the columns: ' + f + '. Use names like Date, Product, Quantity and Value.'; },
      err_read: 'Could not read this file. Save it as CSV (comma or semicolon separated) and try again.',
      err_big: 'File too large for the demo (max 5 MB).',
      err_empty: 'No valid rows were left after the clean-up.',
      restart: 'Restart', exit: 'Exit', pause: 'Pause', resume: 'Resume', show_me: 'Show me', close: 'Close',
      step: 'Step', of: 'of', demo: 'Demo',
      g: [
        { t: 'Open this week’s spreadsheet', d: 'Tap “Load the sample spreadsheet” (or use yours, as .csv).' },
        { t: 'Clean the data', d: 'Look at the highlighted rows and tap “Clean the data”.' },
        { t: 'Generate the report', d: 'Every fix is listed. Now tap “Generate report”.' },
        { t: 'Read an alert', d: 'Tap one of the alerts to see why.' },
        { t: 'Put it on autopilot', d: 'Tap “Schedule automatic delivery” and then “Schedule delivery”.' }
      ],
      festa_t: 'Done! The Monday report now arrives on its own.',
      festa_d: 'The spreadsheet was cleaned without hiding anything, the numbers were computed and the alerts say what to do. Try it with your own spreadsheet (.csv) if you like: nothing leaves your browser.',
      festa_watch: 'Watch the demo', festa_contact: 'I want this in my business', try_it: 'Try it yourself',
      cap: [
        'Monday morning: the week’s spreadsheet arrives.',
        'Duplicate rows, names spelled many ways, mixed dates and values.',
        'The clean-up fixes everything and lists each change.',
        'The report builds itself: numbers, a chart and a comparison with last week.',
        'The alerts say what to do, like ordering milk before it runs out.',
        'And the summary comes written, ready for the owner to read on their phone.',
        'Finally, delivery is scheduled for every Monday at 8 am.',
        'End of the demo. Why not try it yourself, even with your own spreadsheet?'
      ]
    }
  };

  /* ---------------- Dados fictícios (determinísticos) ---------------- */
  var PRODUTOS = [
    { n: 'Café 500g', c: 'Mercearia', p: 18.9, b: 9, est: 120 },
    { n: 'Arroz 5kg', c: 'Mercearia', p: 27.5, b: 6, est: 90 },
    { n: 'Feijão 1kg', c: 'Mercearia', p: 8.9, b: 8, est: 110 },
    { n: 'Leite 1L', c: 'Laticínios', p: 5.2, b: 22, est: 30 },
    { n: 'Pão de forma', c: 'Padaria', p: 9.5, b: 10, est: 26 },
    { n: 'Queijo minas 500g', c: 'Laticínios', p: 24.9, b: 4, est: 40 },
    { n: 'Azeite 500ml', c: 'Mercearia', p: 32, b: 2, est: 35 },
    { n: 'Biscoito recheado', c: 'Mercearia', p: 3.5, b: 15, est: 200 },
    { n: 'Sabão em pó 1kg', c: 'Limpeza', p: 14.9, b: 3, est: 45, para: true },
    { n: 'Água mineral 1,5L', c: 'Bebidas', p: 3.2, b: 18, est: 260, sobe: true }
  ];
  var ESTOQUE = {}; PRODUTOS.forEach(function (p) { ESTOQUE[chaveNome(p.n)] = p.est; });
  var FIM = new Date(2026, 10, 29); // domingo 29/11/2026
  var SEMANAS = 8;

  function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
  function dd(n) { return (n < 10 ? '0' : '') + n; }
  function fmtData(d) { return dd(d.getDate()) + '/' + dd(d.getMonth() + 1) + '/' + d.getFullYear(); }
  function isoData(d) { return d.getFullYear() + '-' + dd(d.getMonth() + 1) + '-' + dd(d.getDate()); }
  function brNum(v) { return v.toFixed(2).replace('.', ','); }

  function gerarExemplo() {
    var r = rng(20261129), linhas = [];
    var dias = SEMANAS * 7;
    for (var i = dias - 1; i >= 0; i--) {
      var d = new Date(FIM.getFullYear(), FIM.getMonth(), FIM.getDate() - i);
      var semana = Math.floor((dias - 1 - i) / 7); // 0..7
      var fds = d.getDay() === 0 || d.getDay() === 6 ? 1.35 : 1;
      PRODUTOS.forEach(function (p) {
        var base = p.b * fds * (0.75 + r() * 0.5) * (1 + semana * 0.015);
        if (p.para && semana >= SEMANAS - 2) base = 0;
        if (p.sobe && semana === SEMANAS - 1) base *= 1.6;
        if (p.n === 'Queijo minas 500g' && semana === SEMANAS - 1) base *= 0.45;
        var qtd = Math.round(base);
        if (qtd <= 0) return;
        linhas.push([fmtData(d), p.n, p.c, String(qtd), brNum(p.p)]);
      });
    }
    // mais recentes primeiro, como a equipe costuma ver
    linhas.reverse();
    // sujeira, concentrada na semana mais recente (topo da planilha)
    var variantes = { 'Café 500g': ['cafe 500 g', 'CAFÉ 500G', 'Cafe 500g '], 'Leite 1L': ['leite 1l', 'Leite 1 L'], 'Pão de forma': ['pao de forma'], 'Água mineral 1,5L': ['Agua mineral 1.5L', 'água mineral 1,5 L'] };
    var cont = {};
    for (var k = 0; k < 70 && k < linhas.length; k++) {
      var L0 = linhas[k], v = variantes[L0[1]];
      if (v) { cont[L0[1]] = (cont[L0[1]] || 0) + 1; if (cont[L0[1]] % 2 === 1) L0[1] = v[(cont[L0[1]] >> 1) % v.length]; }
      if (k % 9 === 4) { var p = L0[0].split('/'); L0[0] = p[2] + '-' + p[1] + '-' + p[0]; }
      if (k % 11 === 3) L0[4] = 'R$ ' + L0[4];
      else if (k % 13 === 6) L0[4] = L0[4].replace(',', '.').replace(/0$/, '');
    }
    [8, 27, 51].forEach(function (k) { linhas[k][3] = ''; });
    [2, 15, 33, 46, 60].forEach(function (k, j) { linhas.splice(k + j + 1, 0, linhas[k + j].slice()); });
    return { cab: ['Data', 'Produto', 'Categoria', 'Quantidade', 'Valor unitário'], linhas: linhas, exemplo: true };
  }

  /* ---------------- CSV ---------------- */
  function lerCSV(txt) {
    txt = txt.replace(/^﻿/, '');
    var primeira = txt.split(/\r?\n/)[0] || '';
    var sep = [';', ',', '\t'].map(function (s) { return [s, primeira.split(s).length]; }).sort(function (a, b) { return b[1] - a[1]; })[0][0];
    var linhas = [], campo = '', linha = [], aspas = false;
    for (var i = 0; i < txt.length; i++) {
      var c = txt[i];
      if (aspas) { if (c === '"') { if (txt[i + 1] === '"') { campo += '"'; i++; } else aspas = false; } else campo += c; }
      else if (c === '"') aspas = true;
      else if (c === sep) { linha.push(campo); campo = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && txt[i + 1] === '\n') i++; linha.push(campo); campo = ''; if (linha.join('').trim()) linhas.push(linha); linha = []; }
      else campo += c;
    }
    linha.push(campo); if (linha.join('').trim()) linhas.push(linha);
    if (linhas.length < 2) return null;
    return { cab: linhas[0].map(function (h) { return h.trim(); }), linhas: linhas.slice(1), exemplo: false };
  }
  function paraCSV(cab, linhas) {
    var q = function (v) { v = String(v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return '﻿' + [cab].concat(linhas).map(function (l) { return l.map(q).join(';'); }).join('\r\n');
  }
  function baixar(nome, conteudo) {
    var b = new Blob([conteudo], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------------- Limpeza ---------------- */
  function semAcento(s) { return s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s; }
  function chaveNome(s) { return semAcento(String(s)).toLowerCase().replace(/,/g, '.').replace(/\s+/g, ''); }
  function acharColunas(cab) {
    var n = cab.map(function (h) { return semAcento(h).toLowerCase().trim(); });
    function ach(re) { for (var i = 0; i < n.length; i++) if (re.test(n[i])) return i; return -1; }
    var col = {
      data: ach(/^(data|date|dia|day)\b|data da venda|^dt/),
      prod: ach(/produto|product|item|descri|nome|name/),
      qtd: ach(/^(qtd|qtde|quant|qty|unid|units)|quantidade|quantity/),
      val: ach(/valor|preco|price|total|value|amount|vlr/),
      cat: ach(/categ|grupo|setor|category/)
    };
    col.valTotal = col.val >= 0 && /total|amount/.test(n[col.val]) && !/unit/.test(n[col.val]);
    return col;
  }
  function lerData(s) {
    s = String(s || '').trim(); var m;
    if ((m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/.exec(s))) { var y = +m[3]; if (y < 100) y += 2000; return { d: new Date(y, +m[2] - 1, +m[1]), fmt: 'br' }; }
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s))) return { d: new Date(+m[1], +m[2] - 1, +m[3]), fmt: 'iso' };
    return null;
  }
  function lerNum(s) {
    var o = String(s == null ? '' : s).trim(), x = o.replace(/r\$|\s/gi, '');
    if (!x) return null;
    if (x.indexOf(',') >= 0 && x.indexOf('.') >= 0) x = x.replace(/\./g, '').replace(',', '.');
    else if (x.indexOf(',') >= 0) x = x.replace(',', '.');
    var v = parseFloat(x); if (isNaN(v)) return null;
    return { v: v, mexeu: /r\$/i.test(o) || (o.indexOf('.') >= 0 && o.indexOf(',') < 0) };
  }

  function limpar(bruto) {
    var t0 = performance.now(), col = acharColunas(bruto.cab), falta = [];
    if (col.data < 0) falta.push('data'); if (col.prod < 0) falta.push('produto'); if (col.qtd < 0) falta.push('quantidade'); if (col.val < 0) falta.push('valor');
    if (falta.length) return { erro: 'cols', falta: falta };
    var res = { dup: 0, nomes: 0, grupos: 0, exNomes: [], datas: 0, vals: 0, vazios: 0, linhas: [], ruins: {} };
    // nomes: a grafia mais comum vira a oficial
    var freq = {};
    bruto.linhas.forEach(function (l) { var nm = String(l[col.prod] || '').trim(), k = chaveNome(nm); if (!k) return; freq[k] = freq[k] || {}; freq[k][nm] = (freq[k][nm] || 0) + 1; });
    var oficial = {};
    Object.keys(freq).forEach(function (k) {
      var vs = Object.keys(freq[k]).sort(function (a, b) { return freq[k][b] - freq[k][a]; });
      oficial[k] = vs[0];
      if (vs.length > 1) { res.grupos++; res.exNomes.push(vs.slice(1, 3).map(function (v) { return '“' + v.trim() + '”'; }).join(', ') + ' → ' + vs[0]); }
    });
    var vistos = {};
    bruto.linhas.forEach(function (l, i) {
      var ruim = [];
      var nm0 = String(l[col.prod] || '').trim(), k = chaveNome(nm0);
      var dt = lerData(l[col.data]), q = lerNum(l[col.qtd]), v = lerNum(l[col.val]);
      if (!k || !dt || !v) { res.vazios++; ruim.push('vazio'); res.ruins[i] = ruim; return; }
      if (!q || q.v <= 0) { res.vazios++; res.ruins[i] = ['qtd']; return; }
      var nome = oficial[k];
      if (nome !== l[col.prod]) { res.nomes++; ruim.push('prod'); }
      if (dt.fmt !== 'br') { res.datas++; ruim.push('data'); }
      if (v.mexeu) { res.vals++; ruim.push('val'); }
      var total = col.valTotal ? v.v : v.v * q.v;
      var assin = fmtData(dt.d) + '|' + k + '|' + q.v + '|' + v.v;
      if (vistos[assin]) { res.dup++; res.ruins[i] = ['dup']; return; }
      vistos[assin] = 1;
      if (ruim.length) res.ruins[i] = ruim;
      res.linhas.push({ d: dt.d, prod: nome, k: k, cat: col.cat >= 0 ? String(l[col.cat] || '').trim() : '', qtd: q.v, total: total, unit: col.valTotal ? v.v / q.v : v.v });
    });
    res.ms = performance.now() - t0;
    return res;
  }

  /* ---------------- Relatório ---------------- */
  function inicioSemana(d) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var w = (x.getDay() + 6) % 7; x.setDate(x.getDate() - w); return x; }
  function calcular(limpo, exemplo) {
    var t0 = performance.now(), linhas = limpo.linhas;
    var max = linhas.reduce(function (m, l) { return l.d > m ? l.d : m; }, linhas[0].d);
    var ini = inicioSemana(max), sem = [];
    for (var i = SEMANAS - 1; i >= 0; i--) { var a = new Date(ini); a.setDate(a.getDate() - 7 * i); sem.push({ a: a, rev: 0, qtd: 0, prod: {} }); }
    var primeira = sem[0].a.getTime(), um = 7 * 864e5;
    linhas.forEach(function (l) {
      var idx = Math.floor((inicioSemana(l.d).getTime() - primeira + 36e5) / um);
      if (idx < 0 || idx >= SEMANAS) return;
      var s = sem[idx]; s.rev += l.total; s.qtd += l.qtd;
      var p = s.prod[l.k] || (s.prod[l.k] = { nome: l.prod, rev: 0, qtd: 0 }); p.rev += l.total; p.qtd += l.qtd;
    });
    var at = sem[SEMANAS - 1], ant = sem[SEMANAS - 2];
    var top = Object.keys(at.prod).map(function (k) { var p = at.prod[k], pa = ant.prod[k]; return { k: k, nome: p.nome, qtd: p.qtd, rev: p.rev, varp: pa && pa.rev ? (p.rev / pa.rev - 1) * 100 : null }; })
      .sort(function (a, b) { return b.rev - a.rev; });
    var alertas = [], tx = t;
    // estoque (só no exemplo, que tem a coluna de estoque à parte)
    if (exemplo) {
      Object.keys(ESTOQUE).forEach(function (k) {
        var q14 = (at.prod[k] ? at.prod[k].qtd : 0) + (ant.prod[k] ? ant.prod[k].qtd : 0), media = q14 / 14;
        if (media <= 0) return;
        var dias = Math.max(1, Math.floor(ESTOQUE[k] / media)), nome = (at.prod[k] || ant.prod[k]).nome;
        if (dias <= 3) alertas.push({ tipo: 'crit', t: tx.a_stock_crit(nome, dias), d: tx.a_stock_d(ESTOQUE[k], Math.round(media)), ord: 0 });
        else if (dias <= 7) alertas.push({ tipo: 'warn', t: tx.a_stock_warn(nome, dias), d: tx.a_stock_d(ESTOQUE[k], Math.round(media)), ord: 1 });
      });
    }
    var todas = {};
    sem.forEach(function (s) { Object.keys(s.prod).forEach(function (k) { todas[k] = s.prod[k].nome; }); });
    Object.keys(todas).forEach(function (k) {
      var antes = sem.slice(SEMANAS - 6, SEMANAS - 2).map(function (s) { return s.prod[k] ? s.prod[k].qtd : 0; });
      var mediaQ = antes.reduce(function (a, b) { return a + b; }, 0) / 4;
      var ult2 = (at.prod[k] ? at.prod[k].qtd : 0) + (ant.prod[k] ? ant.prod[k].qtd : 0);
      if (mediaQ >= 3 && ult2 === 0) { alertas.push({ tipo: 'warn', t: tx.a_stop(todas[k]), d: tx.a_stop_d(Math.round(mediaQ)), ord: 2 }); return; }
      var revAntes = sem.slice(SEMANAS - 5, SEMANAS - 1).map(function (s) { return s.prod[k] ? s.prod[k].rev : 0; });
      var mRev = revAntes.reduce(function (a, b) { return a + b; }, 0) / 4, rAt = at.prod[k] ? at.prod[k].rev : 0;
      if (mRev > 50 && rAt > 0) {
        var v = (rAt / mRev - 1) * 100;
        if (v <= -30) alertas.push({ tipo: 'warn', t: tx.a_drop(todas[k], Math.round(-v)), d: tx.a_drop_d, ord: 3 });
        else if (v >= 30) alertas.push({ tipo: 'bom', t: tx.a_up(todas[k], Math.round(v)), d: tx.a_up_d, ord: 4 });
      }
    });
    if (limpo.vazios) alertas.push({ tipo: 'warn', t: tx.a_empty(limpo.vazios), d: tx.a_empty_d, ord: 5 });
    alertas.sort(function (a, b) { return a.ord - b.ord; });
    var fimSem = new Date(at.a); fimSem.setDate(fimSem.getDate() + 6);
    var diasComVenda = {}; linhas.forEach(function (l) { if (l.d >= at.a) diasComVenda[l.d.toDateString()] = 1; });
    return { sem: sem, at: at, ant: ant, top: top, alertas: alertas, ini: at.a, fim: fimSem, dias: Math.max(1, Object.keys(diasComVenda).length), ms: performance.now() - t0 };
  }

  /* ---------------- Estado & render ---------------- */
  var L = 'pt', t = TXT.pt, raiz = null, modo = null, st = null, play = null, timers = [], alvoSel = null;
  function esc(x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function q(s) { return raiz.querySelector(s); }
  function brl(v) { return 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function curta(d) { return dd(d.getDate()) + '/' + dd(d.getMonth() + 1); }
  function pct(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(0) + '%'; }
  function agendar(fn, ms) { var id = setTimeout(function () { timers = timers.filter(function (x) { return x !== id; }); fn(); }, ms); timers.push(id); }
  function limparTimers() { timers.forEach(clearTimeout); timers = []; }

  function montar() {
    raiz.innerHTML =
      '<div class="ausb-tour" data-tour><div class="ausb-tour-top">' +
        '<p class="ausb-agora"><span class="ausb-agora-n" data-tour-n></span><strong data-tour-t></strong><span class="ausb-agora-d" data-tour-d></span></p>' +
        '<div class="ausb-progresso"><div class="ausb-barra"><span data-tour-barra></span></div></div>' +
        '<div class="ausb-tour-acoes">' +
          '<button type="button" class="ausb-mini sec" data-acao="pausar" hidden>' + esc(t.pause) + '</button>' +
          '<button type="button" class="ausb-mini sec" data-acao="mostrar" hidden>' + esc(t.show_me) + '</button>' +
          '<button type="button" class="ausb-mini sec" data-acao="recomecar">' + esc(t.restart) + '</button>' +
          '<button type="button" class="ausb-mini sec" data-acao="sair">' + esc(t.exit) + '</button>' +
        '</div></div></div>' +
      '<div class="au-shell rl-shell">' +
        '<div class="au-chrome"><span class="au-dots"><i></i><i></i><i></i></span><span class="au-chrome-t" data-nome-arq>' + esc(t.shop) + '</span></div>' +
        '<div class="rl-stage">' +
          '<div class="rl-etapas">' + [1, 2, 3, 4].map(function (i) { return '<div class="rl-etapa" data-etapa="' + i + '"><b>' + i + '</b>' + esc(t['e' + i]) + '</div>'; }).join('') + '</div>' +
          '<div class="rl-corpo">' +
            '<section class="rl-painel" data-painel="1">' +
              '<h3 class="rl-titulo">' + esc(t.p1_t) + '</h3><p class="rl-nota">' + esc(t.p1_d) + '</p>' +
              '<div class="rl-acoes"><button type="button" class="rl-btn" data-acao="exemplo">' + esc(t.load_sample) + '</button>' +
                '<label class="rl-btn sec" data-upload>' + esc(t.upload) + '<input type="file" accept=".csv,.txt,text/csv" class="au-sr" data-arquivo></label>' +
                '<button type="button" class="rl-btn sec" data-acao="baixar-exemplo">' + esc(t.dl_sample) + '</button></div>' +
              '<p class="rl-nota">' + esc(t.upload_note) + '</p><p class="rl-erro" data-erro role="alert"></p>' +
              '<div data-tabela></div>' +
            '</section>' +
            '<section class="rl-painel" data-painel="2" hidden></section>' +
            '<section class="rl-painel" data-painel="3" hidden></section>' +
            '<section class="rl-painel" data-painel="4" hidden></section>' +
          '</div>' +
          '<div class="au-festa" hidden></div>' +
        '</div>' +
      '</div>';
    etapa(1);
  }

  function etapa(n) {
    st.etapa = n;
    [1, 2, 3, 4].forEach(function (i) {
      var e = q('[data-etapa="' + i + '"]'); e.classList.toggle('is-on', i === n); e.classList.toggle('is-ok', i < n);
      q('[data-painel="' + i + '"]').hidden = i !== n;
    });
    q('.rl-corpo').scrollTop = 0;
    aplicarAlvo();
  }

  function renderTabela() {
    var b = st.bruto, col = acharColunas(b.cab), sujo = st.previaRuins || {};
    var idx = b.linhas.map(function (_, i) { return i; });
    if (st.soRuins) idx = idx.filter(function (i) { return sujo[i]; });
    var mostrar = idx.slice(0, 80);
    var nRuins = Object.keys(sujo).length;
    var classe = function (i, c) {
      var r = sujo[i]; if (!r) return '';
      if (r[0] === 'dup') return '';
      if (r.indexOf('vazio') >= 0 || r.indexOf('qtd') >= 0) return c === col.qtd ? ' class="is-vazio num"' : '';
      if ((c === col.prod && r.indexOf('prod') >= 0) || (c === col.data && r.indexOf('data') >= 0) || (c === col.val && r.indexOf('val') >= 0)) return ' class="is-ruim' + (c === col.val ? ' num' : '') + '"';
      return '';
    };
    var html = '<p class="rl-nota"><b>' + b.linhas.length + '</b> ' + esc(t.rows) + ' · <b>' + nRuins + '</b> ' + esc(t.problems) +
      ' · <button type="button" class="rl-btn sec" data-acao="filtro" style="min-height:32px;padding:.25rem .7rem;font-size:.78rem">' + esc(st.soRuins ? t.show_all : t.only_bad) + '</button></p>' +
      '<div class="rl-tabela-wrap"><table class="rl-tabela"><thead><tr>' + b.cab.map(function (h, c) { return '<th' + (c === col.qtd || c === col.val ? ' class="num"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      mostrar.map(function (i) {
        var l = b.linhas[i], r = sujo[i];
        return '<tr' + (r && r[0] === 'dup' ? ' class="is-dup"' : '') + '>' + b.cab.map(function (_, c) {
          var cl = classe(i, c); if (!cl && (c === col.qtd || c === col.val)) cl = ' class="num"';
          return '<td' + cl + '>' + esc(l[c] == null ? '' : l[c]) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>' +
      (idx.length > mostrar.length ? '<p class="rl-nota">' + esc(t.more_rows(idx.length - mostrar.length)) + '</p>' : '') +
      '<div class="rl-acoes"><button type="button" class="rl-btn" data-acao="limpar">' + esc(t.clean) + '</button></div>';
    q('[data-tabela]').innerHTML = html;
    aplicarAlvo();
  }

  function carregar(bruto, nomeArq) {
    q('[data-erro]').textContent = '';
    var prev = limpar(bruto);
    if (prev.erro === 'cols') { q('[data-erro]').textContent = t.err_cols(prev.falta.join(', ')); return false; }
    if (!prev.linhas.length) { q('[data-erro]').textContent = t.err_empty; return false; }
    st.bruto = bruto; st.previaRuins = prev.ruins; st.soRuins = false; st.limpo = null; st.rel = null; st.agendado = false;
    if (nomeArq) q('[data-nome-arq]').textContent = nomeArq;
    renderTabela();
    evento('carregou');
    return true;
  }

  function fazerLimpeza() {
    var l = limpar(st.bruto); st.limpo = l;
    var itens = [];
    if (l.dup) itens.push([t.fx_dup(l.dup), t.fx_dup_s]);
    if (l.nomes) itens.push([t.fx_nome(l.nomes, l.grupos), l.exNomes.slice(0, 3).map(esc).join(' · ')]);
    if (l.datas) itens.push([t.fx_data(l.datas), t.fx_data_s]);
    if (l.vals) itens.push([t.fx_val(l.vals), t.fx_val_s]);
    if (l.vazios) itens.push([t.fx_vazio(l.vazios), t.fx_vazio_s]);
    q('[data-painel="2"]').innerHTML = '<h3 class="rl-titulo">' + esc(t.p2_t) + '</h3><p class="rl-nota">' + esc(t.p2_d) + '</p>' +
      (itens.length ? '<ul class="rl-fixes">' + itens.map(function (it, i) { return '<li class="rl-fix" style="animation-delay:' + (i * 0.25) + 's">✔<span>' + it[0] + '<small>' + it[1] + '</small></span></li>'; }).join('') + '</ul>'
        : '<p class="rl-ok">' + esc(t.fx_none) + '</p>') +
      '<div class="rl-acoes"><button type="button" class="rl-btn" data-acao="gerar">' + esc(t.gen) + '</button>' +
      '<button type="button" class="rl-btn sec" data-acao="baixar-limpa">' + esc(t.dl_clean) + '</button></div>';
    etapa(2);
    evento('limpou');
  }

  function grafico(sem) {
    var W = 420, H = 190, pb = 26, pt = 18, max = Math.max.apply(null, sem.map(function (s) { return s.rev; })) || 1;
    var bw = (W - 20) / sem.length;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t.chart_t) + '">' +
      sem.map(function (s, i) {
        var h = Math.max(2, (H - pb - pt) * s.rev / max), x = 10 + i * bw + bw * 0.18, w = bw * 0.64, y = H - pb - h, ult = i === sem.length - 1;
        return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="4" fill="' + (ult ? '#0284C7' : '#BAE6FD') + '"><title>' + curta(s.a) + ': ' + brl(s.rev) + '</title></rect>' +
          (ult ? '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0F172A">' + (s.rev / 1000).toFixed(1).replace('.', ',') + ' mil</text>' : '') +
          '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="#64748B">' + curta(s.a) + '</text>';
      }).join('') + '</svg>';
  }

  function textoResumo(r) {
    var v = r.ant.rev ? (r.at.rev / r.ant.rev - 1) * 100 : 0;
    var varTxt = Math.abs(v) < 1 ? t.flat : (v > 0 ? t.up : t.down) + Math.abs(v).toFixed(0) + '%';
    return t.sum({ semana: t.week_of(curta(r.ini), curta(r.fim)), rev: brl(r.at.rev), varTxt: varTxt, items: Math.round(r.at.qtd), top: r.top[0] ? r.top[0].nome : '—', alerta: r.alertas[0] ? r.alertas[0].t : '' });
  }

  function gerar() {
    var r = calcular(st.limpo, st.bruto.exemplo); st.rel = r;
    var vRev = r.ant.rev ? (r.at.rev / r.ant.rev - 1) * 100 : 0, vQ = r.ant.qtd ? (r.at.qtd / r.ant.qtd - 1) * 100 : 0;
    var ms = st.limpo.ms + r.ms, msTxt = ms < 1000 ? (ms < 1 ? '< 1 ms' : Math.round(ms) + ' ms') : (ms / 1000).toFixed(1).replace('.', ',') + ' s';
    var kpi = function (rot, val, varp) { return '<div class="rl-kpi"><span>' + esc(rot) + '</span><strong>' + esc(val) + '</strong>' + (varp != null ? '<em class="' + (varp >= 0 ? 'rl-up' : 'rl-down') + '">' + pct(varp) + ' ' + esc(t.vs_prev) + '</em>' : '') + '</div>'; };
    q('[data-painel="3"]').innerHTML =
      '<h3 class="rl-titulo">' + esc(t.week_of(curta(r.ini), curta(r.fim))) + '</h3>' +
      '<div class="rl-kpis">' + kpi(t.k_rev, brl(r.at.rev), vRev) + kpi(t.k_items, String(Math.round(r.at.qtd)), vQ) + kpi(t.k_top, r.top[0] ? r.top[0].nome : '—') + kpi(t.k_day, brl(r.at.rev / r.dias)) + '</div>' +
      '<div class="rl-grid2">' +
        '<div class="rl-box rl-graf"><h4>' + esc(t.chart_t) + '</h4>' + grafico(r.sem) + '</div>' +
        '<div class="rl-box"><h4>' + esc(t.alerts_t) + '</h4>' + (r.alertas.length ? '<ul class="rl-alertas">' + r.alertas.slice(0, 5).map(function (a, i) {
          return '<li class="rl-alerta is-' + a.tipo + '"><button type="button" data-acao="alerta" data-i="' + i + '" aria-expanded="false">' + (a.tipo === 'crit' ? '🔴' : a.tipo === 'bom' ? '🟢' : '🟡') + '<span>' + esc(a.t) + '</span></button><p hidden>' + esc(a.d) + '</p></li>';
        }).join('') + '</ul>' : '<p class="rl-nota">' + esc(t.a_none) + '</p>') + '</div>' +
      '</div>' +
      '<div class="rl-grid2">' +
        '<div class="rl-box"><h4>' + esc(t.top_t) + '</h4><div class="rl-tabela-wrap" style="max-height:none;border:0"><table class="rl-tabela"><thead><tr><th>' + esc(t.th_prod) + '</th><th class="num">' + esc(t.th_qtd) + '</th><th class="num">' + esc(t.th_rev) + '</th><th class="num">' + esc(t.th_var) + '</th></tr></thead><tbody>' +
          r.top.slice(0, 5).map(function (p) { return '<tr><td>' + esc(p.nome) + '</td><td class="num">' + Math.round(p.qtd) + '</td><td class="num">' + brl(p.rev) + '</td><td class="num ' + (p.varp == null ? '' : p.varp >= 0 ? 'rl-up' : 'rl-down') + '">' + (p.varp == null ? '—' : pct(p.varp)) + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>' +
        '<div class="rl-box"><h4>' + esc(t.summary_t) + '</h4><p class="rl-resumo">' + esc(textoResumo(r)) + '</p></div>' +
      '</div>' +
      '<div class="rl-tempo"><span>⏱ ' + esc(t.time_manual) + '</span><span>⚡ <b>' + esc(t.time_auto(msTxt)) + '</b></span></div>' +
      '<div class="rl-acoes"><button type="button" class="rl-btn" data-acao="ir-envio">' + esc(t.schedule_go) + '</button>' +
        '<button type="button" class="rl-btn sec" data-acao="imprimir">' + esc(t.print) + '</button></div>';
    montarEnvio();
    etapa(3);
    evento('gerou');
  }

  function montarEnvio() {
    var r = st.rel;
    q('[data-painel="4"]').innerHTML =
      '<h3 class="rl-titulo">' + esc(t.p4_t) + '</h3><p class="rl-nota">' + esc(t.p4_d) + '</p>' +
      '<div class="rl-agenda" style="margin-top:.75rem"><form data-form-envio>' +
        '<label class="rl-campo">' + esc(t.f_day) + '<select data-dia>' + t.days.map(function (d, i) { return '<option' + (i === 0 ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select></label>' +
        '<label class="rl-campo">' + esc(t.f_hour) + '<select data-hora>' + ['07:00', '08:00', '09:00', '18:00'].map(function (h) { return '<option' + (h === '08:00' ? ' selected' : '') + '>' + h + '</option>'; }).join('') + '</select></label>' +
        '<label class="rl-campo">' + esc(t.f_to) + '<input type="text" data-para value="' + esc(t.f_to_ph) + '" maxlength="80" autocomplete="off"></label>' +
        '<button type="submit" class="rl-btn" data-acao-agendar>' + esc(t.schedule) + '</button>' +
        '<p class="rl-ok" data-ok hidden role="status"></p>' +
      '</form>' +
      '<div class="rl-email"><div class="rl-email-top">' + esc(t.mail_from) + ': <b>' + esc(t.mail_bot) + '</b><br>' + esc(t.mail_subject) + ': <b>' + esc(t.mail_subj(curta(r.ini) + '–' + curta(r.fim))) + '</b></div>' +
        '<div class="rl-email-corpo"><p>' + esc(textoResumo(r)) + '</p>' +
        (r.alertas.length ? '<p style="margin-top:.5rem">' + r.alertas.slice(0, 3).map(function (a) { return (a.tipo === 'crit' ? '🔴 ' : a.tipo === 'bom' ? '🟢 ' : '🟡 ') + esc(a.t); }).join('<br>') + '</p>' : '') +
        '</div></div></div>';
  }

  function agendarEnvio() {
    var d = q('[data-dia]').value, h = q('[data-hora]').value, para = q('[data-para]').value.trim() || t.f_to_ph;
    var ok = q('[data-ok]'); ok.textContent = t.scheduled(d, h, para); ok.hidden = false;
    st.agendado = true;
    q('.rl-etapa[data-etapa="4"]').classList.add('is-ok');
    evento('agendou');
  }

  function imprimir() {
    var corpo = q('[data-painel="3"]').cloneNode(true);
    Array.prototype.forEach.call(corpo.querySelectorAll('.rl-acoes'), function (e) { e.remove(); });
    Array.prototype.forEach.call(corpo.querySelectorAll('.rl-alerta p'), function (e) { e.hidden = false; });
    var css = Array.prototype.map.call(document.styleSheets, function (s) { try { return s.href && /automacao-sandbox/.test(s.href) ? s.href : null; } catch (e) { return null; } }).filter(Boolean)[0];
    var w = window.open('', '_blank'); if (!w) return;
    w.document.write('<!doctype html><html lang="' + (L === 'en' ? 'en' : 'pt-BR') + '"><head><meta charset="utf-8"><title>' + esc(t.mail_subj(curta(st.rel.ini) + '–' + curta(st.rel.fim))) + '</title>' +
      (css ? '<link rel="stylesheet" href="' + css + '">' : '') + '<style>body{margin:24px;background:#fff}.au-shell{box-shadow:none;border:0;background:#fff}</style></head><body><div class="au-shell"><div class="rl-corpo" style="max-height:none">' + corpo.innerHTML + '</div></div>' +
      '<script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>');
    w.document.close();
  }

  /* ---------------- Guia ---------------- */
  function aplicarAlvo() {
    Array.prototype.forEach.call(raiz.querySelectorAll('.au-alvo'), function (e) { e.classList.remove('au-alvo'); });
    var el = alvoAtual(); if (el) el.classList.add('au-alvo');
  }
  function alvoAtual() { if (!alvoSel) return null; var el = alvoSel(); return el && el.offsetParent !== null ? el : null; }
  function mostrarAlvo() { var el = alvoAtual(); if (el) rolarPagina(el, 'centro'); }
  function barra(n, total, titulo, desc, rotulo) {
    q('[data-tour-n]').textContent = rotulo || (t.step + ' ' + n + ' ' + t.of + ' ' + total);
    q('[data-tour-t]').textContent = titulo || ''; q('[data-tour-d]').textContent = desc || '';
    q('[data-tour-barra]').style.width = Math.round(100 * n / total) + '%';
  }
  var PASSOS = [
    function () { return q('[data-acao="exemplo"]'); },
    function () { return q('[data-acao="limpar"]'); },
    function () { return q('[data-acao="gerar"]'); },
    function () { return q('[data-acao="alerta"]'); },
    function () { return st.etapa === 4 ? q('[data-acao-agendar]') : q('[data-acao="ir-envio"]'); }
  ];
  function irPasso(i) {
    st.passo = i;
    if (i >= PASSOS.length) { alvoSel = null; aplicarAlvo(); festa(); return; }
    barra(i + 1, PASSOS.length, t.g[i].t, t.g[i].d);
    q('[data-acao="mostrar"]').hidden = false;
    alvoSel = PASSOS[i]; aplicarAlvo(); agendar(mostrarAlvo, 350);
  }
  function evento(tipo) {
    if (modo !== 'guiado' || st.fim) return;
    var ordem = ['carregou', 'limpou', 'gerou', 'alerta', 'agendou'], i = ordem.indexOf(tipo);
    if (i === st.passo) irPasso(i + 1);
    else if (i > st.passo) irPasso(i + 1); // visitante adiantou-se
    else aplicarAlvo();
  }
  function festa() {
    st.fim = true; barra(5, 5, t.festa_t, ''); q('[data-acao="mostrar"]').hidden = true;
    var f = q('.au-festa');
    f.innerHTML = '<p class="au-festa-t">🎉 ' + esc(t.festa_t) + '</p><p class="au-festa-d">' + esc(t.festa_d) + '</p><div class="au-festa-acoes">' +
      '<button type="button" class="ausb-mini" data-acao="assistir">' + esc(t.festa_watch) + '</button>' +
      '<a class="ausb-mini sec" href="contact.html" data-barba-prevent>' + esc(t.festa_contact) + '</a>' +
      '<button type="button" class="ausb-mini sec" data-acao="fechar-festa">' + esc(t.close) + '</button></div>';
    f.hidden = false;
  }

  /* ---------------- Demonstração ---------------- */
  function roteiro() {
    var c = function (i) { return function () { barra(i + 1, t.cap.length, t.cap[i], '', t.demo); }; };
    return [
      [0, c(0)], [500, function () { carregar(gerarExemplo()); }],
      [2600, c(1)], [300, function () { st.soRuins = true; renderTabela(); }],
      [3200, c(2)], [300, fazerLimpeza],
      [3600, c(3)], [300, gerar],
      [3000, c(4)], [300, function () { abrirAlerta(q('[data-acao="alerta"]')); }],
      [3200, c(5)], [300, function () { var r = q('.rl-resumo'); if (r) rolarPagina(r, 'centro'); }],
      [3400, c(6)], [300, function () { etapa(4); }], [1500, agendarEnvio],
      [2600, function () { c(7)(); fimDemo(); }]
    ];
  }
  function tocar() {
    var passos = roteiro(), i = 0;
    play = { pausado: false, prox: function () {
      if (!play || play.pausado || i >= passos.length) return;
      var p = passos[i++]; agendar(function () { p[1](); if (play) play.prox(); }, p[0]);
    } };
    play.prox();
  }
  function pausar() {
    if (!play) return; var b = q('[data-acao="pausar"]');
    if (play.pausado) { play.pausado = false; b.textContent = t.pause; play.prox(); } else { play.pausado = true; limparTimers(); b.textContent = t.resume; }
  }
  function fimDemo() {
    play = null; q('[data-acao="pausar"]').hidden = true;
    var f = q('.au-festa');
    f.innerHTML = '<p class="au-festa-t">' + esc(t.cap[7]) + '</p><div class="au-festa-acoes"><button type="button" class="ausb-mini" data-acao="guiado">' + esc(t.try_it) + '</button>' +
      '<button type="button" class="ausb-mini sec" data-acao="fechar-festa">' + esc(t.close) + '</button></div>';
    f.hidden = false;
  }

  function abrirAlerta(b) {
    if (!b) return; var p = b.nextElementSibling, ab = p.hidden;
    p.hidden = !ab; b.setAttribute('aria-expanded', ab ? 'true' : 'false');
    if (ab) evento('alerta');
  }

  /* ---------------- Ciclo ---------------- */
  function sair() {
    limparTimers(); play = null; alvoSel = null; raiz.hidden = true; raiz.innerHTML = '';
    var e = document.querySelector('[data-ausb-escolha]'); if (e) e.hidden = false;
    document.documentElement.classList.remove('ausb-aberto'); syncLoco();
    var s = document.getElementById('sandbox-showcase'); if (s) rolarPagina(s, 'topo');
  }
  function iniciar(m) {
    L = typeof window.auLang === 'function' ? window.auLang() : 'pt'; t = TXT[L];
    raiz = document.getElementById('ausb-root');
    limparTimers(); play = null; alvoSel = null;
    modo = m === 'auto' ? 'auto' : 'guiado';
    st = { etapa: 1, passo: 0, fim: false };
    var e = document.querySelector('[data-ausb-escolha]'); if (e) e.hidden = true;
    raiz.hidden = false; document.documentElement.classList.add('ausb-aberto');
    montar();
    q('[data-tour]').classList.toggle('is-auto', modo === 'auto');
    if (modo === 'auto') { q('[data-acao="pausar"]').hidden = false; tocar(); } else irPasso(0);
    rolarPagina(raiz, 'topo');
    observarAltura(raiz); syncLoco();
    if (!raiz.getAttribute('data-ligado')) { raiz.setAttribute('data-ligado', '1'); ligar(); }
  }
  function ligar() {
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-acao]'); if (!b || !raiz.contains(b)) return;
      var a = b.getAttribute('data-acao');
      if (play && !/pausar|recomecar|sair|fechar-festa/.test(a)) return;
      if (a === 'exemplo') carregar(gerarExemplo(), t.shop);
      else if (a === 'baixar-exemplo') { var ex = gerarExemplo(); baixar(L === 'en' ? 'sample-sales.csv' : 'vendas-exemplo.csv', paraCSV(ex.cab, ex.linhas)); }
      else if (a === 'filtro') { st.soRuins = !st.soRuins; renderTabela(); }
      else if (a === 'limpar') fazerLimpeza();
      else if (a === 'gerar') gerar();
      else if (a === 'baixar-limpa') baixar(L === 'en' ? 'clean-sales.csv' : 'vendas-limpa.csv', paraCSV([t.h_data, t.h_prod, t.h_cat, t.h_qtd, t.h_val], st.limpo.linhas.map(function (l) { return [fmtData(l.d), l.prod, l.cat, String(l.qtd), brNum(l.unit)]; })));
      else if (a === 'alerta') abrirAlerta(b);
      else if (a === 'ir-envio') { etapa(4); aplicarAlvo(); agendar(mostrarAlvo, 200); }
      else if (a === 'imprimir') imprimir();
      else if (a === 'pausar') pausar();
      else if (a === 'mostrar') mostrarAlvo();
      else if (a === 'recomecar') iniciar(modo);
      else if (a === 'sair') sair();
      else if (a === 'assistir') iniciar('auto');
      else if (a === 'guiado') iniciar('guiado');
      else if (a === 'fechar-festa') q('.au-festa').hidden = true;
    });
    raiz.addEventListener('click', function (e) {
      var et = e.target.closest('.rl-etapa'); if (!et || play) return;
      var n = +et.getAttribute('data-etapa');
      if ((n === 1) || (n === 2 && st.limpo) || (n >= 3 && st.rel)) etapa(n);
    });
    raiz.addEventListener('submit', function (e) { if (e.target.matches('[data-form-envio]')) { e.preventDefault(); if (!play) agendarEnvio(); } });
    raiz.addEventListener('change', function (e) {
      if (!e.target.matches('[data-arquivo]') || play) return;
      var f = e.target.files && e.target.files[0]; e.target.value = '';
      if (!f) return;
      if (f.size > 5 * 1024 * 1024) { q('[data-erro]').textContent = t.err_big; return; }
      var fr = new FileReader();
      fr.onload = function () {
        var b = null; try { b = lerCSV(String(fr.result)); } catch (x) { b = null; }
        if (!b) { q('[data-erro]').textContent = t.err_read; return; }
        if (b.linhas.length > 50000) b.linhas = b.linhas.slice(0, 50000);
        carregar(b, f.name);
      };
      fr.onerror = function () { q('[data-erro]').textContent = t.err_read; };
      fr.readAsText(f, 'utf-8');
    });
    window.addEventListener('portfolio:langchange', function () { if (!raiz.hidden && st) iniciar(modo); });
  }

  window.RelatorioSandbox = { iniciar: iniciar, _limpar: limpar, _gerar: gerarExemplo, _calc: calcular };
})();
