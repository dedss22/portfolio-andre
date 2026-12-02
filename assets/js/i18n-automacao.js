/* ==========================================================================
   Projetos de automação (Pedido Certo e Relatório no Automático):
   textos da PÁGINA ([data-au-i18n]) em PT/EN + tela de escolha do sandbox.
   Arquivo leve, sempre carregado. O sandbox grande só é baixado no clique
   ("Assistir" ou "Experimente"), pelo caminho em data-ausb-src.
   ========================================================================== */
(function () {
  'use strict';
  var DICT = {
 "pt": {
  "pw_eyebrow": "Projeto demonstrativo + Sandbox • 2026",
  "pw_hero_title": "Pedido Certo — pedidos do WhatsApp organizados",
  "pw_hero_lead": "Quem vende pelo WhatsApp conhece a cena: mensagem chegando de todo lado, pedido anotado no papel, endereço que se perde no meio da conversa. Aqui cada mensagem é lida sozinha, vira um pedido organizado num painel e o cliente recebe a confirmação na hora.",
  "pw_meta_type_label": "Tipo",
  "pw_meta_type_val": "Projeto autoral • dados fictícios",
  "pw_meta_services_val": "Automação & Painel Web",
  "pw_sb_badge": "Demo Interativa • Dados Fictícios",
  "pw_sb_heading": "Veja a bagunça virar painel",
  "pw_sb_sub": "Uma marmitaria fictícia recebe pedidos pelo WhatsApp. Assista ao dia passar sozinho ou seja você quem toca a cozinha.",
  "pw_sb_opt_auto_t": "Assistir à demonstração (40 s)",
  "pw_sb_opt_auto_d": "Quatro clientes mandam mensagem do jeito delas. O robô lê, monta os pedidos, pergunta o que faltou e responde cada um. Pause quando quiser.",
  "pw_sb_opt_auto_btn": "Assistir",
  "pw_sb_opt_do_t": "Experimente tocar a cozinha",
  "pw_sb_opt_do_d": "5 passos guiados, cerca de 2 minutos: organize uma mensagem, escreva o seu próprio pedido, resolva um pedido incompleto, mande para a cozinha e veja a lista do dia.",
  "pw_sb_opt_do_btn": "Começar",
  "pw_sb_loading": "Carregando a demonstração…",
  "pw_sb_load_error": "Não foi possível carregar a demonstração. Tente de novo.",
  "pw_ov_label": "01 • O gargalo & a solução",
  "pw_ov_title": "O WhatsApp é ótimo para vender e péssimo para organizar",
  "pw_ov_p1": "Em restaurante, marmitaria, padaria ou loja de bairro, o pedido chega em texto livre: “me vê duas de frango e uma coca, entrega aqui na rua tal, pago no pix”. Alguém precisa ler, copiar para o caderno, conferir o endereço, somar o valor e avisar o cliente. Na hora do almoço, com vinte conversas abertas, é aí que o pedido se perde.",
  "pw_ov_p2": "O Pedido Certo lê cada mensagem e separa o que importa: itens e quantidades, endereço ou retirada, horário, forma de pagamento e observações (“sem cebola”). Se faltar algo, pergunta ao cliente. O pedido cai num painel com colunas (novo, em preparo, saiu, entregue) e cada mudança gera uma resposta automática. No fim, a cozinha tem a lista somada do dia.",
  "pw_pill_1": "Texto livre → pedido",
  "pw_pill_2": "Pergunta o que faltou",
  "pw_pill_3": "Resposta automática",
  "pw_pill_4": "Lista da cozinha",
  "pw_arch_label": "02 • Como funciona",
  "pw_arch_title": "Leitura das mensagens, painel e respostas no mesmo fluxo",
  "pw_arch_intro": "O sandbox roda inteiro no seu navegador, com a mesma lógica de leitura. Num negócio real, ela é ligada ao número de WhatsApp da empresa e ao cardápio de verdade.",
  "pw_arch_c1_title": "Leitura de texto livre",
  "pw_arch_c1_desc": "Regras feitas a partir do cardápio e do jeito que os clientes escrevem: apelidos (“refri”, “veggie”), números por extenso (“duas”), endereço, horário (“meio-dia”), pix, cartão ou troco. O que não fica claro vira pergunta, nunca chute.",
  "pw_arch_c2_title": "Painel de pedidos",
  "pw_arch_c2_desc": "Colunas por etapa, total calculado, observações em destaque e a lista da cozinha somada por item. Em produção: painel web com login da equipe e dados guardados no Supabase.",
  "pw_arch_c3_title": "Respostas automáticas",
  "pw_arch_c3_desc": "Confirmação com o resumo do pedido, aviso de “em preparo” e de “saiu para entrega”. Em produção: API oficial do WhatsApp (Cloud API) e um serviço em Python que recebe e responde as mensagens.",
  "pw_flow_title": "Do “oi, queria…” ao pedido entregue",
  "pw_flow_s1_title": "1. Mensagem",
  "pw_flow_s1_desc": "O cliente escreve do jeito dele, sem formulário e sem aplicativo novo.",
  "pw_flow_s2_title": "2. Leitura",
  "pw_flow_s2_desc": "Itens, endereço, horário e pagamento são separados. Faltou algo? O robô pergunta.",
  "pw_flow_s3_title": "3. Painel",
  "pw_flow_s3_desc": "O pedido entra na coluna “Novos” já com o total. A equipe só avança as etapas.",
  "pw_flow_s4_title": "4. Aviso & lista",
  "pw_flow_s4_desc": "Cada etapa avisa o cliente; a cozinha vê a lista somada do dia.",
  "pw_cta_label": "03 • Próximo passo",
  "pw_cta_title": "Seus pedidos também chegam bagunçados?",
  "pw_cta_desc": "Cada negócio tem o seu cardápio e o seu jeito de atender. Eu entendo como os pedidos chegam hoje e monto a automação do tamanho da sua rotina.",
  "rl_eyebrow": "Projeto demonstrativo + Sandbox • 2026",
  "rl_hero_title": "Relatório no Automático — da planilha ao relatório",
  "rl_hero_lead": "Toda segunda alguém abre a planilha da semana, corrige nome de produto escrito de três jeitos, apaga linha repetida, monta gráfico e escreve o resumo para o dono. São horas que se repetem toda semana. Aqui isso acontece em menos de um segundo, e o relatório chega sozinho.",
  "rl_meta_type_label": "Tipo",
  "rl_meta_type_val": "Projeto autoral • dados fictícios",
  "rl_meta_services_val": "Automação de Relatórios",
  "rl_sb_badge": "Demo Interativa • Dados Fictícios",
  "rl_sb_heading": "Da planilha bagunçada ao relatório pronto",
  "rl_sb_sub": "Oito semanas de vendas de uma mercearia fictícia, com os erros de sempre. Assista à limpeza sozinha ou faça você mesmo, inclusive com a sua planilha (.csv). Nada sai do seu navegador.",
  "rl_sb_opt_auto_t": "Assistir à demonstração (35 s)",
  "rl_sb_opt_auto_d": "A planilha da semana entra, os erros são achados e corrigidos, o relatório se monta e o envio de toda segunda fica agendado. Pause quando quiser.",
  "rl_sb_opt_auto_btn": "Assistir",
  "rl_sb_opt_do_t": "Experimente gerar o relatório",
  "rl_sb_opt_do_d": "5 passos guiados, cerca de 2 minutos: abra a planilha (a de exemplo ou a sua), limpe os dados, gere o relatório, leia os alertas e deixe o envio no automático.",
  "rl_sb_opt_do_btn": "Começar",
  "rl_sb_loading": "Carregando a demonstração…",
  "rl_sb_load_error": "Não foi possível carregar a demonstração. Tente de novo.",
  "rl_ov_label": "01 • O gargalo & a solução",
  "rl_ov_title": "A planilha que alguém monta toda segunda, à mão",
  "rl_ov_p1": "Os dados existem: saem do caixa, do sistema de vendas ou de uma planilha preenchida pela equipe. O problema é o caminho até a decisão. Nome de produto digitado de jeitos diferentes, linha lançada duas vezes, data em dois formatos, valor com “R$” no meio. Antes de qualquer gráfico, alguém perde a manhã arrumando.",
  "rl_ov_p2": "O Relatório no Automático faz esse caminho sozinho: lê a planilha, mostra e corrige cada problema (sem esconder nada), calcula o faturamento da semana contra a anterior, aponta o produto que está acabando e o que parou de vender, escreve o resumo em português claro e envia para quem precisa, no dia e na hora marcados.",
  "rl_pill_1": "Limpeza transparente",
  "rl_pill_2": "Alertas de estoque",
  "rl_pill_3": "Resumo em texto claro",
  "rl_pill_4": "Envio agendado",
  "rl_arch_label": "02 • Como funciona",
  "rl_arch_title": "Ler, limpar, calcular e enviar, sem ninguém abrir a planilha",
  "rl_arch_intro": "O sandbox faz tudo no seu navegador com JavaScript. Num negócio real, o mesmo fluxo roda num script em Python que busca os dados onde eles já estão e envia o relatório por e-mail ou WhatsApp.",
  "rl_arch_c1_title": "Leitura & limpeza",
  "rl_arch_c1_desc": "Aceita CSV ou Excel, descobre as colunas pelo nome (data, produto, quantidade, valor), unifica datas e números no formato brasileiro, junta nomes parecidos e remove duplicadas, listando cada correção feita.",
  "rl_arch_c2_title": "Cálculos & alertas",
  "rl_arch_c2_desc": "Faturamento por semana, comparação com a anterior, ranking de produtos, dias de estoque restantes pela média de venda e produtos parados. Em produção: Python com pandas e regras combinadas com o dono.",
  "rl_arch_c3_title": "Relatório & envio",
  "rl_arch_c3_desc": "Página pronta para imprimir ou salvar em PDF, com gráfico, alertas e um resumo escrito. Em produção: agendador (cron) dispara toda semana e envia por e-mail ou WhatsApp.",
  "rl_flow_title": "De segunda de manhã a segunda de manhã",
  "rl_flow_s1_title": "1. Planilha",
  "rl_flow_s1_desc": "Os dados da semana, do jeito que a equipe já preenche hoje.",
  "rl_flow_s2_title": "2. Limpeza",
  "rl_flow_s2_desc": "Duplicadas, nomes, datas e valores corrigidos, com a lista do que mudou.",
  "rl_flow_s3_title": "3. Relatório",
  "rl_flow_s3_desc": "Números da semana, gráfico, alertas e resumo em texto claro.",
  "rl_flow_s4_title": "4. Envio",
  "rl_flow_s4_desc": "Chega sozinho para quem decide, toda semana, no mesmo horário.",
  "rl_cta_label": "03 • Próximo passo",
  "rl_cta_title": "Tem uma planilha que toma o seu dia?",
  "rl_cta_desc": "Me mostre a planilha e o relatório que você monta hoje. Eu tiro o trabalho repetitivo do caminho e deixo o resultado chegando sozinho."
 },
 "en": {
  "pw_eyebrow": "Demo project + Sandbox • 2026",
  "pw_hero_title": "Pedido Certo — WhatsApp orders, organized",
  "pw_hero_lead": "Anyone who sells through WhatsApp knows the scene: messages from everywhere, orders written on paper, an address lost in the middle of a chat. Here each message is read automatically, becomes an organized order on a board, and the customer gets a confirmation right away.",
  "pw_meta_type_label": "Type",
  "pw_meta_type_val": "Personal project • mock data",
  "pw_meta_services_val": "Automation & Web Dashboard",
  "pw_sb_badge": "Interactive Demo • Mock Data",
  "pw_sb_heading": "Watch the mess become a dashboard",
  "pw_sb_sub": "A fictional lunch-box kitchen takes orders on WhatsApp. Watch the day run on its own, or be the one running the kitchen.",
  "pw_sb_opt_auto_t": "Watch the demo (40 s)",
  "pw_sb_opt_auto_d": "Four customers write the way they always do. The bot reads, builds the orders, asks for what is missing and replies to each one. Pause any time.",
  "pw_sb_opt_auto_btn": "Watch",
  "pw_sb_opt_do_t": "Try running the kitchen",
  "pw_sb_opt_do_d": "5 guided steps, about 2 minutes: organize a message, write your own order, sort out an incomplete one, send it to the kitchen and see the day list.",
  "pw_sb_opt_do_btn": "Start",
  "pw_sb_loading": "Loading the demo…",
  "pw_sb_load_error": "The demo could not be loaded. Please try again.",
  "pw_ov_label": "01 • The bottleneck & the fix",
  "pw_ov_title": "WhatsApp is great for selling and terrible for organizing",
  "pw_ov_p1": "In restaurants, bakeries and neighbourhood shops, orders arrive as free text: “two chicken ones and a coke, deliver to such-and-such street, paying by pix”. Someone has to read it, copy it to a notebook, check the address, add up the total and reply. At lunchtime, with twenty chats open, that is where orders get lost.",
  "pw_ov_p2": "Pedido Certo reads each message and pulls out what matters: items and quantities, address or pickup, time, payment method and notes (“no onions”). If something is missing, it asks the customer. The order lands on a board (new, preparing, out, delivered) and every change sends an automatic reply. At the end, the kitchen gets the day’s summed-up list.",
  "pw_pill_1": "Free text → order",
  "pw_pill_2": "Asks for what is missing",
  "pw_pill_3": "Automatic replies",
  "pw_pill_4": "Kitchen list",
  "pw_arch_label": "02 • How it works",
  "pw_arch_title": "Message reading, board and replies in one flow",
  "pw_arch_intro": "The sandbox runs entirely in your browser with the same reading logic. In a real business it is connected to the company’s WhatsApp number and its actual menu.",
  "pw_arch_c1_title": "Free-text reading",
  "pw_arch_c1_desc": "Rules built from the menu and from how customers actually write: nicknames (“soda”, “veggie”), spelled-out numbers (“two”), address, time (“noon”), pix, card or change. Anything unclear becomes a question, never a guess.",
  "pw_arch_c2_title": "Order board",
  "pw_arch_c2_desc": "Columns per stage, computed totals, highlighted notes and a kitchen list summed by item. In production: a web dashboard with team login and data stored in Supabase.",
  "pw_arch_c3_title": "Automatic replies",
  "pw_arch_c3_desc": "Confirmation with the order summary, “preparing” and “out for delivery” notices. In production: the official WhatsApp Cloud API and a Python service that receives and answers messages.",
  "pw_flow_title": "From “hi, I’d like…” to a delivered order",
  "pw_flow_s1_title": "1. Message",
  "pw_flow_s1_desc": "The customer writes their own way, with no form and no new app.",
  "pw_flow_s2_title": "2. Reading",
  "pw_flow_s2_desc": "Items, address, time and payment are pulled out. Something missing? The bot asks.",
  "pw_flow_s3_title": "3. Board",
  "pw_flow_s3_desc": "The order lands in “New” with its total. The team only moves it along.",
  "pw_flow_s4_title": "4. Notice & list",
  "pw_flow_s4_desc": "Each stage notifies the customer; the kitchen sees the day’s summed list.",
  "pw_cta_label": "03 • Next step",
  "pw_cta_title": "Do your orders arrive messy too?",
  "pw_cta_desc": "Every business has its own menu and way of serving. I learn how orders arrive today and build an automation sized to your routine.",
  "rl_eyebrow": "Demo project + Sandbox • 2026",
  "rl_hero_title": "Auto Report — from spreadsheet to report",
  "rl_hero_lead": "Every Monday someone opens the week’s spreadsheet, fixes product names written three different ways, deletes duplicate rows, builds a chart and writes the summary for the owner. Hours, every single week. Here it happens in under a second, and the report arrives on its own.",
  "rl_meta_type_label": "Type",
  "rl_meta_type_val": "Personal project • mock data",
  "rl_meta_services_val": "Report Automation",
  "rl_sb_badge": "Interactive Demo • Mock Data",
  "rl_sb_heading": "From messy spreadsheet to finished report",
  "rl_sb_sub": "Eight weeks of sales from a fictional grocery, with the usual mistakes. Watch the clean-up on its own or do it yourself, even with your own spreadsheet (.csv). Nothing leaves your browser.",
  "rl_sb_opt_auto_t": "Watch the demo (35 s)",
  "rl_sb_opt_auto_d": "The week’s spreadsheet comes in, the mistakes are found and fixed, the report builds itself and the Monday send is scheduled. Pause any time.",
  "rl_sb_opt_auto_btn": "Watch",
  "rl_sb_opt_do_t": "Try generating the report",
  "rl_sb_opt_do_d": "5 guided steps, about 2 minutes: open the spreadsheet (the sample or yours), clean the data, generate the report, read the alerts and put the send on autopilot.",
  "rl_sb_opt_do_btn": "Start",
  "rl_sb_loading": "Loading the demo…",
  "rl_sb_load_error": "The demo could not be loaded. Please try again.",
  "rl_ov_label": "01 • The bottleneck & the fix",
  "rl_ov_title": "The spreadsheet someone rebuilds by hand every Monday",
  "rl_ov_p1": "The data exists: it comes from the till, the sales system or a sheet the team fills in. The problem is the path to a decision. Product names typed different ways, rows entered twice, dates in two formats, values with “R$” in them. Before any chart, someone loses the morning tidying up.",
  "rl_ov_p2": "Auto Report walks that path on its own: it reads the spreadsheet, shows and fixes every problem (hiding nothing), compares this week’s revenue to last week’s, flags the product that is running out and the one that stopped selling, writes the summary in plain language and sends it to whoever needs it, on the set day and time.",
  "rl_pill_1": "Transparent clean-up",
  "rl_pill_2": "Stock alerts",
  "rl_pill_3": "Plain-language summary",
  "rl_pill_4": "Scheduled delivery",
  "rl_arch_label": "02 • How it works",
  "rl_arch_title": "Read, clean, compute and send, with nobody opening the sheet",
  "rl_arch_intro": "The sandbox does everything in your browser with JavaScript. In a real business the same flow runs as a Python script that pulls the data from wherever it already lives and sends the report by email or WhatsApp.",
  "rl_arch_c1_title": "Reading & cleaning",
  "rl_arch_c1_desc": "Takes CSV or Excel, finds the columns by name (date, product, quantity, value), unifies dates and Brazilian-style numbers, merges look-alike names and removes duplicates, listing every fix it makes.",
  "rl_arch_c2_title": "Numbers & alerts",
  "rl_arch_c2_desc": "Revenue per week, comparison with the previous one, product ranking, days of stock left at the current sales pace and stalled products. In production: Python with pandas and rules agreed with the owner.",
  "rl_arch_c3_title": "Report & delivery",
  "rl_arch_c3_desc": "A page ready to print or save as PDF, with a chart, alerts and a written summary. In production: a scheduler (cron) runs it weekly and sends it by email or WhatsApp.",
  "rl_flow_title": "From Monday morning to Monday morning",
  "rl_flow_s1_title": "1. Spreadsheet",
  "rl_flow_s1_desc": "The week’s data, the way the team already fills it in today.",
  "rl_flow_s2_title": "2. Clean-up",
  "rl_flow_s2_desc": "Duplicates, names, dates and values fixed, with a list of what changed.",
  "rl_flow_s3_title": "3. Report",
  "rl_flow_s3_desc": "The week’s numbers, a chart, alerts and a plain-language summary.",
  "rl_flow_s4_title": "4. Delivery",
  "rl_flow_s4_desc": "It lands on its own with whoever decides, every week, same time.",
  "rl_cta_label": "03 • Next step",
  "rl_cta_title": "Got a spreadsheet that eats your day?",
  "rl_cta_desc": "Show me the spreadsheet and the report you build today. I take the repetitive work out of the way and leave the result arriving on its own."
 }
};

  function lang() {
    if (typeof window.portfolioGetLanguage === 'function') return window.portfolioGetLanguage() === 'en' ? 'en' : 'pt';
    try { return localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'pt'; } catch (e) { return 'pt'; }
  }
  function aplicar(l) {
    var d = DICT[l === 'en' ? 'en' : 'pt'];
    Array.prototype.forEach.call(document.querySelectorAll('[data-au-i18n]'), function (el) {
      var k = el.getAttribute('data-au-i18n');
      if (d[k] !== undefined) el.textContent = d[k];
    });
  }
  window.auPageText = function (key) { var d = DICT[lang()]; return d[key] !== undefined ? d[key] : key; };
  window.auLang = lang;

  var fila = null;
  function carregar(src, glob, pronto, falhou) {
    if (window[glob]) { pronto(); return; }
    if (fila) { fila.push(pronto); return; }
    fila = [pronto];
    var s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = function () { var l = fila || []; fila = null; l.forEach(function (f) { f(); }); };
    s.onerror = function () { fila = null; if (s.parentNode) s.parentNode.removeChild(s); falhou(); };
    document.body.appendChild(s);
  }

  function escolha() {
    var raiz = document.getElementById('sandbox-showcase');
    if (!raiz || raiz.getAttribute('data-ausb-pronto')) return;
    raiz.setAttribute('data-ausb-pronto', '1');
    var src = raiz.getAttribute('data-ausb-src'), glob = raiz.getAttribute('data-ausb-global');
    var pre = glob === 'PedidosSandbox' ? 'pw_' : 'rl_';
    var status = raiz.querySelector('[data-ausb-status]');
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-ausb-modo]');
      if (!b || b.getAttribute('aria-busy') === 'true') return;
      var modo = b.getAttribute('data-ausb-modo') === 'auto' ? 'auto' : 'guiado';
      b.setAttribute('aria-busy', 'true');
      if (!window[glob] && status) status.textContent = window.auPageText(pre + 'sb_loading');
      carregar(src, glob, function () {
        b.removeAttribute('aria-busy');
        if (status) status.textContent = '';
        window[glob].iniciar(modo);
      }, function () {
        b.removeAttribute('aria-busy');
        if (status) status.textContent = window.auPageText(pre + 'sb_load_error');
      });
    });
  }

  function iniciar() { aplicar(lang()); escolha(); }
  window.addEventListener('portfolio:langchange', function (e) { aplicar(e && e.detail && e.detail.lang); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.addEventListener('load', function () { aplicar(lang()); });
})();
