/* ==========================================================================
   Gestão de Compras — textos da PÁGINA (elementos [data-gc-i18n]) em PT/EN.
   Carregado sempre (é leve). O sandbox (compras-sandbox.js) só é baixado quando o
   visitante escolhe "Assistir" ou "Experimente ser o Concierge" (ver compras-escolha.js).
   ========================================================================== */
(function () {
  "use strict";
  var DICT = {
  pt: {
    gc_eyebrow: 'Estudo de Caso + Sandbox • Paralelo 17 • 2026',
    gc_hero_title: 'Sistema de Gestão de Compras — Paralelo 17',
    gc_hero_lead:
      'Na rotina diária da Paralelo 17, percebi o gargalo das compras de estadias feitas por áudios e mensagens soltas no WhatsApp. Desenhei todo o fluxo ponta a ponta — do painel da equipe (/admin) ao cardápio sem login para a cozinheira (/e/:codigo) e fechamento com notas fiscais — e construí a plataforma completa em produção.',
    gc_meta_client_val: 'Paralelo 17 (Concierge) • Sul da Bahia',
    gc_meta_services_val: 'Desenho de Fluxo & Engenharia Full-Stack',
    gc_sb_badge: 'Demo Interativa • Dados Fictícios',
    gc_sb_heading: 'Conheça o sistema por dentro',
    gc_sb_sub: 'Escolha um caminho: assistir ao fluxo completo sozinho ou fazer você mesmo o que o Concierge faz, com dados fictícios.',
    gc_overview_label: '01 • Origem, Fluxo & Entrega',
    gc_overview_title: 'Como identifiquei o gargalo na Paralelo 17, desenhei o fluxo e construí o sistema',
    gc_overview_p1:
      'Acompanhando de perto a rotina de Concierge das casas de temporada na Paralelo 17 (Sul da Bahia), percebi a necessidade real por trás de cada hospedagem: as listas de compras dependiam de áudios e mensagens soltas no WhatsApp entre hóspedes, cozinheira e equipe, gerando esquecimentos de unidades, retrabalho ao separar 6 fornecedores locais e horas fechando notas fiscais na mão.',
    gc_overview_p2:
      'Antes de escrever a primeira linha de código, desenhei toda a arquitetura de fluxo para unir ponta a ponta sem atrito: o Concierge cria a estadia em /admin e libera um link único sem senha (/e/:codigo); a cozinheira escolhe itens ou kits proporcionais pelo celular e envia o pedido; a equipe aprova, dispara listas formatadas por fornecedor no WhatsApp, gerencia as notas de compra separando quem pagou e fecha o pedido gerando automaticamente a planilha consolidada.',
    gc_pill_1: '172 Itens / 6 Fornecedores',
    gc_pill_2: '5 Kits Proporcionais',
    gc_pill_3: 'Link sem Login (/e/:codigo)',
    gc_pill_4: 'Storage Privado de NF-e',
    gc_arch_label: '02 • Arquitetura Técnica & Segurança',
    gc_arch_title: 'React 19, Supabase com RLS e prestação de contas em ExcelJS',
    gc_arch_intro:
      'Projetado para rodar com zero fricção no celular da cozinheira e máxima governança financeira na mão do Concierge, com dados isolados por políticas de segurança no PostgreSQL.',
    gc_arch_c1_title: 'React 19, TypeScript & Tailwind v4',
    gc_arch_c1_desc:
      'Interface responsiva construída com React 19, TypeScript estrito, Vite 8 e Tailwind CSS v4. O cardápio calcula automaticamente quantidades de kits prontos (Churrasco, Feijoada, Café da Manhã, Bar Tropical e Kids) proporcionalmente ao nº de hóspedes e dias da estadia.',
    gc_arch_c2_title: 'PostgreSQL, RPCs & Storage Privado',
    gc_arch_c2_desc:
      'Persistência no Supabase com Row Level Security (RLS), RPCs seguras (obter_estadia e criar_pedido com lock FOR UPDATE garantindo numeração sequencial) e bucket privado de comprovantes com upload comprimido e visualização por URL assinada.',
    gc_arch_c3_title: 'Relatórios .xlsx & Testes Automatizados',
    gc_arch_c3_desc:
      'Geração instantânea de planilhas ExcelJS com aba geral consolidada e abas coloridas por fornecedor, além de disparo formatado para WhatsApp e suíte de qualidade com 4 módulos de testes em Vitest e lint com Oxlint.',
    gc_flow_title: 'Fluxo Operacional de Ponta a Ponta',
    gc_flow_s1_title: '1. Estadia (/admin)',
    gc_flow_s1_desc: 'Concierge cadastra casa, datas e hóspedes, gerando o código único da hospedagem.',
    gc_flow_s2_title: '2. Cardápio (/e/:codigo)',
    gc_flow_s2_desc: 'Cozinheira acessa sem senha, escolhe setores ou kits e envia o pedido em segundos.',
    gc_flow_s3_title: '3. Fornecedores & WhatsApp',
    gc_flow_s3_desc: 'Painel agrupa os itens por setor e gera listas prontas para disparo aos 6 parceiros.',
    gc_flow_s4_title: '4. Notas & Excel .xlsx',
    gc_flow_s4_desc: 'Equipe anexa NF-es, separa pagador (hóspede vs. concierge) e fecha a planilha final.',
    gc_cta_label: '03 • Próximo Passo',
    gc_cta_title: 'Quer transformar uma operação manual em um sistema sob medida?',
    gc_cta_desc:
      'Desenvolvo aplicações web completas, painéis operacionais e automações de ponta a ponta para eliminar gargalos reais no seu negócio.',
    gc_sb_opt_auto_t: "Assistir à demonstração (47 s)",
    gc_sb_opt_auto_d: "O pedido de um Macarrão à Carbonara de ponta a ponta, sozinho: da estadia ao cardápio da cozinheira, à aprovação e à planilha final. Pause quando quiser.",
    gc_sb_opt_auto_btn: "Assistir",
    gc_sb_opt_conc_t: "Experimente ser o Concierge",
    gc_sb_opt_conc_d: "7 passos guiados, cerca de 2 minutos: crie a estadia, monte o pedido no celular da cozinheira, aprove, lance a nota e veja a planilha. Dados fictícios: nada é ligado a um sistema real.",
    gc_sb_opt_conc_btn: "Começar",
    gc_sb_now_you: "Agora faça você",
    gc_sb_loading: "Carregando a demonstração…",
    gc_sb_load_error: "Não foi possível carregar a demonstração. Tente de novo."
  },
  en: {
    gc_eyebrow: 'Case Study + Sandbox • Paralelo 17 • 2026',
    gc_hero_title: 'Purchasing Management System — Paralelo 17',
    gc_hero_lead:
      'Working inside Paralelo 17\u2019s day-to-day Concierge operation, I spotted the bottleneck of managing stay groceries through scattered WhatsApp voice notes. I designed the entire end-to-end flow—from the team admin panel (/admin) to a passwordless cook menu (/e/:codigo) and invoice settlement—and built the full system into production.',
    gc_meta_client_val: 'Paralelo 17 (Concierge) • Southern Bahia',
    gc_meta_services_val: 'Workflow Design & Full-Stack Engineering',
    gc_sb_badge: 'Interactive Demo • Mock Data',
    gc_sb_heading: 'See the system from the inside',
    gc_sb_sub: 'Pick a path: watch the full flow on its own, or do what the Concierge does yourself, with mock data.',
    gc_overview_label: '01 • Origin, Workflow & Build',
    gc_overview_title: 'How I spotted the bottleneck at Paralelo 17, designed the flow, and built it end to end',
    gc_overview_p1:
      'Observing Paralelo 17\u2019s luxury vacation rental Concierge routine in Southern Bahia, I noticed a clear operational need: every stay turned into scattered WhatsApp audios and improvised lists between guests, house cooks, and staff—causing missed quantities, manual supplier splits across 6 partners, and hours reconciling receipts by hand.',
    gc_overview_p2:
      'Starting from that real-world pain point, I mapped and designed the complete architecture before writing the first line of code: the Concierge creates a stay in /admin and shares a zero-login link (/e/:codigo); the cook picks items or proportional kits on mobile and submits the order; the team approves, dispatches supplier-formatted WhatsApp messages, logs invoices by payer, and closes the order with an automated .xlsx workbook.',
    gc_pill_1: '172 Items / 6 Suppliers',
    gc_pill_2: '5 Proportional Kits',
    gc_pill_3: 'No-Login Link (/e/:codigo)',
    gc_pill_4: 'Private Receipt Storage',
    gc_arch_label: '02 • Technical Architecture & Security',
    gc_arch_title: 'React 19, Supabase with RLS, and ExcelJS financial settlement',
    gc_arch_intro:
      'Engineered for zero friction on the cook\u2019s phone and strict financial governance for the Concierge team, backed by PostgreSQL Row Level Security.',
    gc_arch_c1_title: 'React 19, TypeScript & Tailwind v4',
    gc_arch_c1_desc:
      'Responsive interface built with React 19, strict TypeScript, Vite 8, and Tailwind CSS v4. The menu automatically scales 5 preset kits (BBQ, Feijoada, Breakfast, Tropical Bar, Kids) based on guest count and stay duration.',
    gc_arch_c2_title: 'PostgreSQL, RPCs & Private Storage',
    gc_arch_c2_desc:
      'Supabase persistence with Row Level Security (RLS), hardened RPCs (obter_estadia and criar_pedido using FOR UPDATE locks for sequential numbering), and a private receipt bucket with compression and signed URLs.',
    gc_arch_c3_title: '.xlsx Reports & Automated Tests',
    gc_arch_c3_desc:
      'Instant ExcelJS workbook generation with a consolidated summary tab plus color-coded supplier sheets, formatted WhatsApp dispatch messages, and 4 Vitest test suites alongside Oxlint.',
    gc_flow_title: 'End-to-End Operational Flow',
    gc_flow_s1_title: '1. Stay (/admin)',
    gc_flow_s1_desc: 'Concierge registers the house, dates, and guests, generating a unique stay code.',
    gc_flow_s2_title: '2. Menu (/e/:codigo)',
    gc_flow_s2_desc: 'Cook opens the link without login, picks categories or kits, and submits the order.',
    gc_flow_s3_title: '3. Suppliers & WhatsApp',
    gc_flow_s3_desc: 'Dashboard groups items by supplier and formats WhatsApp messages for 6 partners.',
    gc_flow_s4_title: '4. Invoices & Excel .xlsx',
    gc_flow_s4_desc: 'Team attaches receipts, tracks payer (guest vs. concierge), and exports the .xlsx sheet.',
    gc_cta_label: '03 • Next Step',
    gc_cta_title: 'Want to turn manual operations into a custom web platform?',
    gc_cta_desc:
      'I build end-to-end web applications, operational dashboards, and data automations designed to remove real business bottlenecks.',
    gc_sb_opt_auto_t: "Watch the demo (47 s)",
    gc_sb_opt_auto_d: "A Carbonara order end to end, on its own: from the stay to the cook’s menu, the approval and the final spreadsheet. Pause any time.",
    gc_sb_opt_auto_btn: "Watch",
    gc_sb_opt_conc_t: "Try being the Concierge",
    gc_sb_opt_conc_d: "7 guided steps, about 2 minutes: create the stay, build the order on the cook’s phone, approve it, log the invoice and see the spreadsheet. Mock data: nothing is connected to a real system.",
    gc_sb_opt_conc_btn: "Start",
    gc_sb_now_you: "Now you try it",
    gc_sb_loading: "Loading the demo…",
    gc_sb_load_error: "The demo could not be loaded. Please try again."
  }
  };
  function lang() {
    if (typeof window.portfolioGetLanguage === "function") return window.portfolioGetLanguage() === "en" ? "en" : "pt";
    try { return localStorage.getItem("portfolio_lang") === "en" ? "en" : "pt"; } catch (e) { return "pt"; }
  }
  function aplicar(l) {
    var d = DICT[l === "en" ? "en" : "pt"];
    Array.prototype.forEach.call(document.querySelectorAll("[data-gc-i18n]"), function (el) {
      var k = el.getAttribute("data-gc-i18n");
      if (d[k] !== undefined) el.textContent = d[k];
    });
  }
  window.gcPageText = function (key) { var d = DICT[lang()]; return d[key] !== undefined ? d[key] : key; };
  function iniciar() { aplicar(lang()); }
  window.addEventListener("portfolio:langchange", function (e) { aplicar(e && e.detail && e.detail.lang); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
  window.addEventListener("load", iniciar);
})();
