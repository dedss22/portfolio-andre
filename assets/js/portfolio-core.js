/* ==========================================================================
   Portfolio Core — André Carvalho
   Unified i18n (PT | EN), BRT Clock, InteractiveFluidSphere, Scroll Rescue,
   Preloader Fallback, FormSubmit AJAX Handler & Adaptive WhatsApp Button
   ========================================================================== */
(function () {
  'use strict';

  if (window.__portfolioCoreInit) return;
  window.__portfolioCoreInit = true;

  /**
   * Número público oficial de WhatsApp (DDI+DDD+número, apenas dígitos).
   */
  const WHATSAPP_NUMBER = '5531984996219';

  const STORAGE_KEY = 'portfolio_lang';
  let currentLang = 'pt';
  let clockIntervalId = null;

  const PAGE_TITLES = {
    home: {
      pt: 'André Carvalho • Desenvolvedor Web & Automações',
      en: 'André Carvalho • Web Developer & Automation'
    },
    work: {
      pt: 'Projetos — André Carvalho',
      en: 'Work — André Carvalho'
    },
    about: {
      pt: 'Sobre — André Carvalho',
      en: 'About — André Carvalho'
    },
    contact: {
      pt: 'Contato — André Carvalho',
      en: 'Contact — André Carvalho'
    },
    cassiano: {
      pt: 'Cassiano Imóveis — Site e Painel Administrativo | André Carvalho',
      en: 'Cassiano Imóveis — Website & Admin Panel | André Carvalho'
    },
    compras: {
      pt: 'Sistema de Gestão de Compras — Paralelo 17 | André Carvalho',
      en: 'Purchasing Management System — Paralelo 17 | André Carvalho'
    },
    iamigo: {
      pt: 'I.Amigo — Sua I.A Amiga! | André Carvalho',
      en: 'I.Amigo — Your Friendly A.I! | André Carvalho'
    },
    pedidos: {
      pt: 'Pedido Certo — pedidos do WhatsApp organizados | André Carvalho',
      en: 'Pedido Certo — WhatsApp orders, organized | André Carvalho'
    },
    relatorio: {
      pt: 'Relatório no Automático — da planilha ao relatório | André Carvalho',
      en: 'Auto Report — from spreadsheet to report | André Carvalho'
    },
    ichess: {
      pt: 'i.chess — Xadrez gratuito com a I.Amigo | André Carvalho',
      en: 'i.chess — Free Chess with I.Amigo | André Carvalho'
    },
    notfound: {
      pt: 'Página não encontrada — André Carvalho',
      en: 'Page not found — André Carvalho'
    }
  };

  const DICT = {
    pt: {
      // Common / Navigation / Footer
      code_by: 'Feito por ',
      menu_label: 'Menu',
      nav_home: 'Início',
      nav_work: 'Projetos',
      work: 'Projetos',
      nav_about: 'Sobre',
      about: 'Sobre',
      nav_contact: 'Contato',
      contact: 'Contato',
      nav_compras: 'Compras — Paralelo 17',
      nav_iamigo: 'I.Amigo',
      nav_ichess: 'i.chess',
      nav_success: 'Sucesso',
      nav_archive: 'Arquivo',
      nav_error: 'Erro',
      nav_title: 'Navegação',
      socials_title: 'Redes Sociais',
      contact_socials_title: 'Redes Sociais',
      about_me: 'Sobre mim',
      get_in_touch: 'Entrar em contato',
      lets_work: 'Vamos trabalhar',
      together: 'juntos',
      local_time: 'Horário local',
      version_title: 'Versão',
      version_edition: '2026 © Edição',
      located_l1: 'Localizado',
      located_l2: 'no Brasil',
      footer_location: 'Brasil • 100% remoto',

      // Index
      hero_role_1: 'Desenvolvedor Web',
      hero_role_2: '& Automações',
      intro_title: 'Resolvo gargalos digitais: sites rápidos, sistemas sob medida e automações que tiram o trabalho manual e repetitivo do seu dia.',
      intro_desc: 'Planilha que ninguém aguenta mais, pedido perdido no WhatsApp, cadastro feito duas vezes, processo que trava tudo. Eu entendo como o seu dia funciona e construo a ferramenta certa, 100% remoto.',
      recent_work: 'Projetos Recentes',
      cassiano_subtitle_home: 'Plataforma imobiliária + painel administrativo',
      compras_subtitle_home: 'Paralelo 17 (Concierge) • Da dor real e desenho do fluxo ao sistema',
      iamigo_subtitle_home: 'Chat com I.A amigável • Groq AI + Cloudflare Worker',
      ichess_subtitle_home: 'Xadrez gratuito com Stockfish WASM + Coach I.Amigo',
      view_project: 'Ver projeto',
      view_all_work: 'Ver todos os projetos',
      view_all_projects: 'Ver todos os projetos',

      // Work
      work_hero_1: 'Sites, sistemas',
      work_hero_2: '& automações sob medida',
      filter_all: 'Todos',
      filter_sites: 'Sites & Plataformas',
      filter_systems: 'Sistemas & Automações',
      table_client: 'Projeto / Cliente',
      table_location: 'Localização',
      table_services: 'Serviços',
      table_year: 'Ano',
      cassiano_location: 'Brasil (Porto Seguro / Trancoso, BA)',
      cassiano_services: 'Site + painel administrativo',
      cassiano_client_value: 'Imobiliária • Trancoso / Porto Seguro, BA',
      cassiano_year_value: '2024 — hoje (em evolução)',
      cassiano_hero_alt: 'Cassiano Imóveis — site imobiliário com painel administrativo',
      cassiano_overview_p3: 'E havia uma condição: não abrir mão do que já funcionava. O site precisava continuar rápido, fácil de encontrar no Google e, acima de tudo, sempre no ar.',
      cassiano_pill_admin: 'Painel administrativo',
      cassiano_hl_label: '03 • Destaques',
      cassiano_hl_title: 'O que vai além de um site de vitrine',
      cassiano_hl_intro: 'Além do fluxo de publicação, o projeto resolve rotinas do dia a dia da imobiliária e cuida do que o visitante não vê, mas sente.',
      cassiano_hl_c1_title: 'Gestão de temporada',
      cassiano_hl_c1_desc: 'Agenda geral por período com todas as casas, exportação para planilha no mesmo modelo que o cliente já usava e pré-reservas com prazo de validade.',
      cassiano_hl_c2_title: 'Fotos e características',
      cassiano_hl_c2_desc: 'Fotos enviadas direto do painel para o Supabase Storage, com limite de tamanho, e otimizadas para ficarem mais leves no site. As características do imóvel são escolhidas num seletor visual de ícones.',
      cassiano_hl_c3_title: 'Base de contatos (CRM)',
      cassiano_hl_c3_desc: 'Uma base de CRM para os contatos (leads) está em construção, para que os interessados fiquem organizados num só lugar, dentro do mesmo painel.',
      cassiano_hl_c4_title: 'Compartilhamento e SEO',
      cassiano_hl_c4_desc: 'Prévia de link bonita no WhatsApp com Open Graph e SEO técnico com sitemap e canonical, para o imóvel ser bem apresentado onde é compartilhado e encontrado.',
      cassiano_hl_c5_title: 'Infraestrutura enxuta',
      cassiano_hl_c5_desc: 'Quando o plano gratuito da Netlify acabou, a hospedagem foi migrada para o Cloudflare. Uma tarefa agendada no GitHub Actions mantém ativo o banco do plano gratuito.',
      cassiano_hl_c6_title: 'Qualidade e testes',
      cassiano_hl_c6_desc: 'Mais de 330 testes automatizados (node:test + Playwright) e desenvolvimento em PRs pequenos e revisados, para cada mudança chegar ao ar sem surpresas.',
      cassiano_result_label: '04 • O Que Mudou',
      cassiano_result_title: 'O dono publica sozinho, e o site não quebra',
      cassiano_result_p1: 'Hoje o dono cadastra, edita e publica os imóveis de venda sem depender de ninguém. Os 11 imóveis de venda iniciais já foram todos importados para o painel, e uma alteração chega ao site com um clique em “Publicar no site”.',
      cassiano_result_p2: 'A temporada ganhou uma visão de todas as casas por período, e a planilha continua no formato de sempre, agora gerada pelo sistema. Com perfis separados, o assistente ajuda na operação sem poder exportar ou apagar dados.',
      cassiano_result_p3: 'O projeto segue em evolução desde 2024, com a base de CRM como próximo passo, sempre em entregas pequenas, revisadas e testadas.',
      cassiano_sb_badge: 'Demo interativa • Dados fictícios',
      cassiano_sb_title: 'Experimente ser o dono',
      cassiano_sb_sub: 'Entre no painel do Cassiano, cadastre um imóvel, publique no site, faça uma pré-reserva como visitante e veja tudo chegar na planilha da agenda. É o mesmo painel do projeto, rodando aqui com dados de exemplo.',
      cassiano_sb_btn_tour: 'Começar o tour',
      cassiano_sb_btn_live: 'Ver site no ar ↗',
      cassiano_sb_safe: 'Você está no lugar do dono: teste à vontade, nada aqui afeta o site real. Os dados são fictícios e ficam só no seu navegador.',
      cassiano_sb_tour_title: 'Tour em 7 passos (opcional)',
      cassiano_sb_done: 'concluídos',
      cassiano_sb_s1: 'Entre no painel',
      cassiano_sb_s2: 'Cadastre um imóvel',
      cassiano_sb_s3: 'Publique no site',
      cassiano_sb_s4: 'Veja no site',
      cassiano_sb_s5: 'Faça uma pré-reserva',
      cassiano_sb_s6: 'Confira na agenda',
      cassiano_sb_s7: 'Abra a planilha',
      cassiano_sb_choose_title: 'Conheça o projeto',
      cassiano_sb_choose_sub: 'Escolha um caminho: ver o site como o cliente final vê, ou entrar no painel e fazer o que o dono faz.',
      cassiano_sb_opt_site_t: 'Ver o site',
      cassiano_sb_opt_site_d: 'O site no ar, como o cliente final vê: imóveis à venda, temporada e contato.',
      cassiano_sb_opt_site_btn: 'Abrir o site ↗',
      cassiano_sb_opt_site_gal: 'Ver as telas aqui',
      cassiano_sb_opt_dono_d: '7 passos guiados, cerca de 3 minutos: entre no painel, cadastre um imóvel, publique e receba uma pré-reserva. Dados fictícios: nada afeta o site real.',
      cassiano_sb_opt_dono_btn: 'Começar',
      cassiano_sb_exit: 'Sair da demonstração',
      cassiano_sb_next: 'Próximo passo',
      cassiano_sb_end: 'Encerrar tour',
      cassiano_sb_tab_panel: 'Painel do Cassiano',
      cassiano_sb_tab_house: 'Página da casa (visitante)',
      cassiano_sb_tab_sheet: 'Planilha da agenda',
      cassiano_sb_tab_site: 'Site (prévia)',
      cassiano_sb_reset: 'Restaurar dados',
      cassiano_sb_newtab: 'Abrir em nova aba',
      cassiano_sb_loading: 'Carregando a demonstração…',
      cassiano_sb_note: 'O painel e a planilha são os do projeto, com os textos em português. A API foi trocada por uma simulação no navegador: não há login real, banco de dados nem envio de fotos.',
      cassiano_sb_note_mobile: 'No celular, o painel aparece como no telefone do dono. Role dentro da moldura para ver tudo.',
      cassiano_sb_gal_label: 'Galeria • O site no ar',
      cassiano_sb_gal_title: 'Como o site ficou, página por página',
      cassiano_sb_gal_intro: 'Telas reais do site público, no computador e no celular, e duas telas do painel na versão de demonstração. Clique em uma imagem para ampliar.',
      cassiano_sb_gal_fict: 'Sandbox • dados fictícios',
      cassiano_sb_g1_t: 'Página inicial',
      cassiano_sb_g1_d: 'A chegada mostra o posicionamento e leva direto aos imóveis à venda, com busca rápida por destino logo abaixo.',
      cassiano_sb_g1_a: 'Página inicial do site Cassiano Imóveis com o título Propriedades Exclusivas no Sul da Bahia',
      cassiano_sb_g2_t: 'Lista de imóveis à venda',
      cassiano_sb_g2_d: 'Cartões com foto, referência, preço e características. Tudo vem do painel: quando o dono publica, a lista se atualiza sozinha.',
      cassiano_sb_g2_a: 'Catálogo com cartões de imóveis à venda, cada um com foto, referência e valor',
      cassiano_sb_g3_t: 'Página do imóvel',
      cassiano_sb_g3_d: 'Título, valor e fotos em destaque. O texto, as fotos e os ícones das características são editados pelo dono no painel.',
      cassiano_sb_g3_a: 'Página de um imóvel de alto padrão com título, valor de venda e foto aérea',
      cassiano_sb_g4_t: 'Temporada',
      cassiano_sb_g4_d: 'Casas para alugar por temporada, com filtro por destino. Cada casa tem uma página com calendário de datas livres e ocupadas.',
      cassiano_sb_g4_a: 'Página de temporada com filtro por destino e cartão de uma casa',
      cassiano_sb_g5_t: 'Celular: página inicial',
      cassiano_sb_g5_d: 'Pensado para quem chega pelo celular: botões grandes e textos legíveis sem zoom.',
      cassiano_sb_g5_a: 'Página inicial do site vista no celular',
      cassiano_sb_g6_t: 'Celular: página do imóvel',
      cassiano_sb_g6_d: 'O valor e a referência aparecem logo no topo, para quem decide rápido pelo telefone.',
      cassiano_sb_g6_a: 'Página de um imóvel vista no celular, com título e valor de venda',
      cassiano_sb_g7_t: 'Painel: gerenciar imóveis',
      cassiano_sb_g7_d: 'Onde o dono cria, edita e publica. O botão “Publicar no site” avisa quantas alterações ainda não foram para o ar.',
      cassiano_sb_g7_a: 'Painel administrativo com a lista de imóveis e o botão Publicar no site',
      cassiano_sb_g8_t: 'Painel: agenda geral da temporada',
      cassiano_sb_g8_d: 'Todas as casas no mesmo período, coloridas pela origem da reserva (direta, Airbnb, Booking), com as pré-reservas tracejadas.',
      cassiano_sb_g8_a: 'Agenda geral com uma linha por casa e reservas coloridas por origem',
      cassiano_sb_info_label: 'Em resumo',
      cassiano_sb_info_title: 'O projeto em números',
      cassiano_sb_n1: 'imóveis de venda iniciais importados para o painel',
      cassiano_sb_n2: 'testes automatizados (node:test + Playwright)',
      cassiano_sb_n3_v: 'clique',
      cassiano_sb_n3: 'para publicar o site, sem desenvolvedor',
      cassiano_sb_n4: 'de validade de uma pré-reserva antes de as datas voltarem a ficar livres',
      cassiano_sb_n5: 'origens de reserva na agenda: direta, Airbnb, Booking e o motor do site (em breve)',
      cassiano_sb_n6: 'perfis de acesso: administrador e assistente',
      cassiano_sb_solo_title: 'O que o dono faz sozinho',
      cassiano_sb_solo1: 'Cadastra e edita imóveis de venda e aluguel, com ícones das características',
      cassiano_sb_solo2: 'Envia fotos pelo celular, já reduzidas e sem dados de localização',
      cassiano_sb_solo3: 'Publica o site com um botão; se algo falhar, a versão anterior continua no ar',
      cassiano_sb_solo4: 'Marca reservas, bloqueios e épocas de preço de cada casa de temporada',
      cassiano_sb_solo5: 'Vê todas as casas na agenda geral e acha os períodos livres',
      cassiano_sb_solo6: 'Baixa a planilha da agenda no mesmo modelo que já usava',
      cassiano_sb_stack_title: 'Stack',
      pedidos_title: 'Pedido Certo — pedidos do WhatsApp organizados',
      pedidos_location: 'Projeto autoral • dados fictícios',
      pedidos_services: 'Automação & Painel Web',
      relatorio_title: 'Relatório no Automático — da planilha ao relatório',
      relatorio_location: 'Projeto autoral • dados fictícios',
      relatorio_services: 'Automação de Relatórios',
      nav_pedidos: 'Pedido Certo',
      nav_relatorio: 'Relatório no Automático',
      compras_title: 'Sistema de Gestão de Compras — Paralelo 17',
      compras_location: 'Brasil (Sul da Bahia • Paralelo 17)',
      compras_services: 'Desenho de Fluxo & Full-Stack',
      iamigo_title: 'I.Amigo — Sua I.A Amiga!',
      iamigo_location: 'Web • Cloudflare Worker & Groq',
      iamigo_services: 'IA Conversacional & Web App',
      ichess_title: 'i.chess — Xadrez gratuito com a I.Amigo',
      ichess_location: 'Web • GitHub Pages & Cloudflare Worker',
      ichess_services: 'Web App, WASM & IA Coach',
      ichess_eyebrow: 'Projeto Paralelo • 100% Gratuito',
      ichess_page_heading: 'i.chess — Xadrez gratuito com a I.Amigo',
      ichess_hero_sub: 'Jogue contra 3 níveis do Stockfish 19 WASM rodando direto no navegador, peça a melhor jogada a qualquer momento e receba explicações táticas da I.Amigo — sem cadastro, anúncios ou paywall.',
      ichess_pill_coach: 'Coach IA (Worker POST /chess)',
      ichess_pill_free: '100% gratuito',
      ichess_btn_fullscreen: 'Abrir em tela cheia ↗',
      ichess_btn_repo: 'Repositório GitHub ↗',
      ichess_embed_note: 'Dica: o seletor PT | EN do portfólio sincroniza o idioma do tabuleiro ao vivo sem reiniciar sua partida.',
      ichess_sec1_label: '01 • Experiência & Motor no Navegador',
      ichess_sec1_title: '100% gratuito, completo e rodando no seu próprio dispositivo',
      ichess_sec1_intro: 'O i.chess une um motor de xadrez de alto nível em WebAssembly com uma interface leve e didática — pensada para jogar, treinar aberturas e entender cada erro tático sem atrito.',
      ichess_c1_num: '01 / ACESSO LIVRE',
      ichess_c1_title: '100% gratuito e completo',
      ichess_c1_desc: 'Todas as funções liberadas desde o primeiro lance: três níveis (~600, ~1200 e ~1800+), barra de avaliação em tempo real, histórico SAN, navegação de análise (|< < > >|), promoção de peão e sons sintetizados via Web Audio.',
      ichess_c2_num: '02 / MOTOR WASM',
      ichess_c2_title: 'Stockfish 19 WASM (lite-single)',
      ichess_c2_desc: 'Executa o Stockfish 19 em Web Worker com o build single-thread lite-single, 100% compatível com GitHub Pages sem depender de SharedArrayBuffer ou headers COOP/COEP — com fallback automático para stockfish-19-asm.js.',
      ichess_c3_num: '03 / TABULEIRO & REGRAS',
      ichess_c3_title: 'chess.js + Chessground',
      ichess_c3_desc: 'Validação estrita de lances legais, roque, en passant, empates e FEN/SAN via chess.js, combinada ao tabuleiro Chessground com clique-para-mover, arraste fluido, setas SVG e dock na zona do polegar no celular.',
      ichess_sec2_label: '02 • Coach I.Amigo & Resiliência',
      ichess_sec2_title: 'Dicas táticas na borda e fallback inteligente em qualquer cenário',
      ichess_sec2_intro: 'O Stockfish calcula a matemática exata da posição; o Cloudflare Worker da I.Amigo transforma linhas UCI, ameaças e centipawns em orientação clara — sem expor chaves e sem travar quando a rede oscila.',
      ichess_c4_num: '04 / MODO DICAS & MELHOR LANCE',
      ichess_c4_title: 'Worker da I.Amigo (POST /chess)',
      ichess_c4_desc: 'No Modo Dicas ou ao tocar em “Qual o melhor lance?”, o cliente envia FEN, lances SAN e linha principal do Stockfish para POST /chess no Cloudflare Worker da I.Amigo, desenhando setas SVG no tabuleiro e explicando o porquê tático.',
      ichess_c5_num: '05 / CONTINUIDADE OFFLINE / 429',
      ichess_c5_title: 'Fallback tático determinístico',
      ichess_c5_desc: 'Se a API gratuita atingir o limite (HTTP 429) ou o visitante estiver offline, o Coach entra em modo local/soninho e gera explicações táticas determinísticas com chess.js (capturas, xeques, centro e linhas SAN), mantendo setas e dicas ativas.',
      ichess_c6_num: '06 / ARQUITETURA ENXUTA',
      ichess_c6_title: 'Vanilla ES Modules & Sync PT | EN',
      ichess_c6_desc: 'Zero bundler pesado: HTML, CSS e ES Modules puros publicados no GitHub Pages. No portfólio, o iframe sincroniza ?lang= e recebe postMessage (ichess:setLang) para alternar PT e EN em tempo real.',
      ichess_repo_link: 'Ver código-fonte no GitHub (dedss22/i-chess) ↗',
      ichess_cta_label: '03 • Próximo Passo',
      ichess_cta_title: 'Quer construir uma aplicação interativa, IA na borda ou ferramenta sob medida?',
      ichess_cta_desc: 'Desenvolvo aplicações web rápidas, integrações seguras com Workers e experiências digitais completas do zero à produção.',

      // About
      about_hero_1: 'Resolvendo gargalos digitais',
      about_hero_2: '& tirando o trabalho repetitivo do caminho',
      about_bio_main: 'Ajudo empresas e pessoas a resolver o que trava o dia a dia no digital: o site lento, a planilha que virou sistema, o atendimento que depende de copiar e colar no WhatsApp, o mesmo cadastro feito em três lugares. Primeiro entendo o processo; depois construo a solução, seja um site, um sistema sob medida ou uma automação.',
      about_bio_sub: 'Trabalho 100% digital e remoto.',
      about_services_title: 'Como posso ajudar',
      service_1_title: 'Sites rápidos',
      service_1_desc: 'Sites que abrem rápido, funcionam bem no celular e estão preparados para o Google. Mostram o seu trabalho com clareza e levam o visitante direto ao contato. Feitos em Astro, com código enxuto.',
      service_2_title: 'Sistemas sob medida',
      service_2_desc: 'Quando a planilha não dá mais conta: painéis e sistemas feitos para o seu processo, com um cadastro só, histórico e acesso pelo navegador. Você não precisa adaptar o seu jeito de trabalhar a um programa genérico. Dados guardados no Supabase.',
      service_3_title: 'Automações',
      service_3_desc: 'Tarefas que alguém repete todo dia, como copiar dados, montar relatórios, organizar pedidos que chegam pelo WhatsApp ou atualizar cadastros, passam a rodar sozinhas. Menos erro de digitação e mais tempo livre. Scripts em Python e integrações com as ferramentas que você já usa.',
      about_track_title: 'Primeiro o problema,<br>depois o código',
      about_track_desc: 'Antes de escrever qualquer linha, entendo como o trabalho acontece hoje: onde se perde tempo, onde os dados se repetem, onde as coisas travam. A solução nasce daí, do tamanho da necessidade, sem complicar o que pode ser simples.',
      about_img_alt: 'André Carvalho — Desenvolvedor Web & Automações',

      // Contact
      contact_hero_1: 'Vamos destravar',
      contact_hero_2: 'o seu processo',
      contact_label_name: 'Qual é o seu nome?',
      contact_label_email: 'Qual é o seu e-mail?',
      contact_label_tel: 'Telefone',
      contact_label_org: 'Qual é a sua empresa ou projeto?',
      contact_label_services: 'O que você quer resolver?',
      contact_label_message: 'Sua mensagem',
      contact_btn_send: 'Enviar mensagem',
      contact_details_title: 'Detalhes de Contato',
      contact_business_title: 'Dados Profissionais',
      biz_role: 'Desenvolvedor Web & Automações',
      biz_location: 'Brasil • Atendimento 100% remoto',
      ph_name: 'João Silva *',
      ph_email: 'joao@empresa.com *',
      ph_company: 'Sua empresa ou projeto pessoal',
      ph_service: 'Automatizar uma planilha, criar um site, integrar o WhatsApp...',
      ph_message: 'Olá André, hoje eu perco tempo com ... *',

      // Case Study: Cassiano Imóveis
      case_back_work: 'Voltar para Projetos',
      case_eyebrow: 'Estudo de Caso • 2024 — hoje',
      case_hero_lead: 'Site imobiliário com painel administrativo próprio: o dono cadastra, edita e publica os imóveis sozinho, com um botão, sem depender de desenvolvedor e sem risco de derrubar o site.',
      meta_client_label: 'Cliente / Contexto',
      meta_services_label: 'Serviços',
      meta_services_value: 'Site, painel administrativo & publicação',
      meta_stack_label: 'Stack',
      meta_year_label: 'Ano',
      overview_label: '01 • O Problema',
      overview_title: 'Um catálogo que só mudava quando o desenvolvedor mexia',
      overview_p1: 'Uma imobiliária vive de anúncios atualizados. Quando cada imóvel novo, foto trocada ou descrição corrigida precisa passar por um desenvolvedor, o site fica para trás e vira um gargalo: o imóvel já está disponível, mas ainda não aparece.',
      overview_p2: 'Na temporada, o desafio era outro: enxergar a ocupação de todas as casas no mesmo período e continuar entregando a planilha no modelo com que o cliente já trabalhava.',
      arch_label: '02 • A Solução & Como Funciona',
      arch_title: 'Site estático, painel próprio e publicação com um botão',
      arch_intro: 'A solução separa o que o visitante vê do que o dono administra. O site continua estático e leve; o conteúdo passa a morar num banco de dados que o dono controla pelo painel, e um botão transforma esse conteúdo em site novo.',
      arch_c1_title: 'Site em Astro no Cloudflare Pages',
      arch_c1_desc: 'As páginas são geradas de forma estática em Astro e servidas pelo Cloudflare Pages, com domínio próprio. O visitante recebe HTML pronto e leve, sem um servidor montando a página a cada acesso.',
      arch_c2_title: 'Painel administrativo próprio',
      arch_c2_desc: 'Painel em /admin feito em HTML, CSS e JavaScript puros, com Content Security Policy estrita. A API é uma Cloudflare Pages Function sobre Supabase (Postgres + Auth, região São Paulo), conectada via Hyperdrive. Perfis admin e assistente têm permissões diferentes: o assistente não exporta nem apaga.',
      arch_c3_title: 'Publicação segura',
      arch_c3_desc: 'O botão “Publicar no site” dispara um novo build, que gera o site a partir do banco. Se a leitura do banco falhar, o build falha de propósito e o site anterior continua no ar. Publicar nunca quebra o site.',
      flow_title: 'Como funciona a publicação',
      flow_s1_title: '1. Cadastro no painel',
      flow_s1_desc: 'O dono cria ou edita o imóvel, envia as fotos e escolhe os ícones das características.',
      flow_s2_title: '2. Banco de dados',
      flow_s2_desc: 'Os dados ficam no Supabase (Postgres) e as fotos no Supabase Storage.',
      flow_s3_title: '3. Publicar no site',
      flow_s3_desc: 'Um clique dispara o build, que lê o banco e gera as páginas estáticas.',
      flow_s4_title: '4. Site atualizado',
      flow_s4_desc: 'Se tudo deu certo, a nova versão entra no ar; se algo falhou, a anterior continua.',
      cta_label: '05 • Próximo Passo',
      cta_title: 'Sua empresa depende de alguém para cada atualização?',
      cta_desc: 'Se um processo digital está travando o seu dia a dia, vamos conversar. Eu encontro o gargalo e construo a ferramenta certa para resolvê-lo.',
      cta_btn_start: 'Iniciar um projeto',
      cta_btn_work: 'Ver todos os projetos',

      // Adaptive WhatsApp Button
      wa_aria: 'Conversar pelo WhatsApp',
      wa_title: 'Falar no WhatsApp',
      wa_prefill: 'Olá André! Vi seu portfólio e gostaria de conversar sobre um projeto.',

      // Adaptive I.Amigo Floating Button & Callout
      ia_fab_aria_open: 'Abrir chat com a I.Amigo',
      ia_fab_aria_close: 'Fechar chat da I.Amigo',
      ia_fab_title: 'Conversar com a I.Amigo',
      ia_callout_text: 'Oi! Sou a I.Amigo :) Bora papear?',
      ia_callout_close: 'Fechar convite',

      // 404 page
      nf_title: 'Página não encontrada',
      nf_desc: 'O endereço que você acessou não existe ou foi movido.',
      nf_btn_home: 'Voltar ao início'
    },
    en: {
      // Common / Navigation / Footer
      code_by: 'Code by ',
      menu_label: 'Menu',
      nav_home: 'Home',
      nav_work: 'Work',
      work: 'Work',
      nav_about: 'About',
      about: 'About',
      nav_contact: 'Contact',
      contact: 'Contact',
      nav_compras: 'Purchasing — Paralelo 17',
      nav_iamigo: 'I.Amigo',
      nav_ichess: 'i.chess',
      nav_success: 'Success',
      nav_archive: 'Archive',
      nav_error: 'Error',
      nav_title: 'Navigation',
      socials_title: 'Socials',
      contact_socials_title: 'Socials',
      about_me: 'About me',
      get_in_touch: 'Get in touch',
      lets_work: 'Let’s work',
      together: 'together',
      local_time: 'Local time',
      version_title: 'Version',
      version_edition: '2026 © Edition',
      located_l1: 'Located',
      located_l2: 'in Brazil',
      footer_location: 'Brazil • 100% remote',

      // Index
      hero_role_1: 'Web Developer',
      hero_role_2: '& Automation',
      intro_title: 'I fix digital bottlenecks: fast websites, custom systems and automations that take manual, repetitive work off your plate.',
      intro_desc: 'A spreadsheet nobody can keep up with, orders lost in WhatsApp, the same data typed in twice, a process that holds everything up. I learn how your day really works and build the right tool, fully remote.',
      recent_work: 'Recent Work',
      cassiano_subtitle_home: 'Real estate platform + admin panel',
      compras_subtitle_home: 'Paralelo 17 (Concierge) • Workflow design to production system',
      iamigo_subtitle_home: 'Friendly A.I chat • Groq AI + Cloudflare Worker',
      ichess_subtitle_home: 'Free chess with Stockfish WASM + I.Amigo Coach',
      view_project: 'View project',
      view_all_work: 'View all work',
      view_all_projects: 'View all work',

      // Work
      work_hero_1: 'Websites, systems',
      work_hero_2: '& custom automations',
      filter_all: 'All',
      filter_sites: 'Websites & Platforms',
      filter_systems: 'Systems & Automation',
      table_client: 'Project / Client',
      table_location: 'Location',
      table_services: 'Services',
      table_year: 'Year',
      cassiano_location: 'Brazil (Porto Seguro / Trancoso, BA)',
      cassiano_services: 'Website + admin panel',
      cassiano_client_value: 'Real estate agency • Trancoso / Porto Seguro, Brazil',
      cassiano_year_value: '2024 — present (ongoing)',
      cassiano_hero_alt: 'Cassiano Imóveis — real estate website with an admin panel',
      cassiano_overview_p3: 'And there was one condition: keep everything that already worked. The website had to stay fast, easy to find on Google and, above all, always online.',
      cassiano_pill_admin: 'Admin panel',
      cassiano_hl_label: '03 • Highlights',
      cassiano_hl_title: 'What goes beyond a listings website',
      cassiano_hl_intro: 'Beyond the publishing flow, the project handles the agency’s day-to-day routines and takes care of what visitors don’t see, but do feel.',
      cassiano_hl_c1_title: 'Seasonal rentals',
      cassiano_hl_c1_desc: 'A combined calendar of every house by period, spreadsheet export in the same format the client already used, and pre-bookings with an expiry date.',
      cassiano_hl_c2_title: 'Photos and features',
      cassiano_hl_c2_desc: 'Photos are uploaded from the panel straight to Supabase Storage, with a size limit, and optimized to load lighter on the website. Property features are chosen from a visual icon picker.',
      cassiano_hl_c3_title: 'Contacts base (CRM)',
      cassiano_hl_c3_desc: 'A CRM base for contacts (leads) is under construction, so every prospect is organized in one place, inside the same panel.',
      cassiano_hl_c4_title: 'Sharing and SEO',
      cassiano_hl_c4_desc: 'Clean WhatsApp link previews with Open Graph, plus technical SEO with a sitemap and canonical URLs, so each listing looks good where it is shared and found.',
      cassiano_hl_c5_title: 'Lean infrastructure',
      cassiano_hl_c5_desc: 'When the Netlify free plan ran out, hosting was migrated to Cloudflare. A scheduled GitHub Actions task keeps the free-tier database active.',
      cassiano_hl_c6_title: 'Quality and testing',
      cassiano_hl_c6_desc: 'More than 330 automated tests (node:test + Playwright) and development in small, reviewed PRs, so every change goes live without surprises.',
      cassiano_result_label: '04 • What Changed',
      cassiano_result_title: 'The owner publishes independently, and the site never breaks',
      cassiano_result_p1: 'Today the owner adds, edits and publishes sale listings without depending on anyone. All 11 initial sale listings have been imported into the panel, and any change reaches the website with a click on “Publish to site”.',
      cassiano_result_p2: 'Seasonal rentals gained a view of every house by period, and the spreadsheet keeps its familiar format, now generated by the system. With separate roles, the assistant helps run operations without being able to export or delete data.',
      cassiano_result_p3: 'The project has kept evolving since 2024, with the CRM base as the next step, always shipped in small, reviewed and tested increments.',
      cassiano_sb_badge: 'Interactive demo • Fictional data',
      cassiano_sb_title: 'Try being the owner',
      cassiano_sb_sub: 'Sign in to Cassiano’s panel, add a listing, publish it to the website, pre-book a house as a guest and watch it all land in the agenda spreadsheet. It is the project’s real panel, running here with sample data.',
      cassiano_sb_btn_tour: 'Start the tour',
      cassiano_sb_btn_live: 'See the live site ↗',
      cassiano_sb_safe: 'You are in the owner’s seat: try anything, nothing here touches the real website. The data is fictional and stays in your browser only.',
      cassiano_sb_tour_title: '7-step tour (optional)',
      cassiano_sb_done: 'completed',
      cassiano_sb_s1: 'Sign in',
      cassiano_sb_s2: 'Add a listing',
      cassiano_sb_s3: 'Publish to the site',
      cassiano_sb_s4: 'See it on the site',
      cassiano_sb_s5: 'Pre-book a house',
      cassiano_sb_s6: 'Check the agenda',
      cassiano_sb_s7: 'Open the spreadsheet',
      cassiano_sb_choose_title: 'Explore the project',
      cassiano_sb_choose_sub: 'Pick a path: see the website as a customer does, or step into the admin panel and do what the owner does.',
      cassiano_sb_opt_site_t: 'See the website',
      cassiano_sb_opt_site_d: 'The live website, as customers see it: listings for sale, vacation rentals and contact.',
      cassiano_sb_opt_site_btn: 'Open the website ↗',
      cassiano_sb_opt_site_gal: 'See the screens here',
      cassiano_sb_opt_dono_d: '7 guided steps, about 3 minutes: sign in, add a listing, publish it and receive a pre-booking. Sample data: nothing touches the real website.',
      cassiano_sb_opt_dono_btn: 'Start',
      cassiano_sb_exit: 'Leave the demo',
      cassiano_sb_next: 'Next step',
      cassiano_sb_end: 'End tour',
      cassiano_sb_tab_panel: 'Cassiano’s panel',
      cassiano_sb_tab_house: 'House page (guest)',
      cassiano_sb_tab_sheet: 'Agenda spreadsheet',
      cassiano_sb_tab_site: 'Website (preview)',
      cassiano_sb_reset: 'Reset data',
      cassiano_sb_newtab: 'Open in new tab',
      cassiano_sb_loading: 'Loading the demo…',
      cassiano_sb_note: 'The panel and spreadsheet are the project’s own, with texts in Portuguese. The API was replaced by an in-browser simulation: no real login, database or photo upload.',
      cassiano_sb_note_mobile: 'On a phone, the panel looks just like on the owner’s phone. Scroll inside the frame to see everything.',
      cassiano_sb_gal_label: 'Gallery • The live site',
      cassiano_sb_gal_title: 'What the site looks like, page by page',
      cassiano_sb_gal_intro: 'Real screens from the public website, on desktop and mobile, plus two panel screens from the demo version. Click any image to enlarge.',
      cassiano_sb_gal_fict: 'Sandbox • fictional data',
      cassiano_sb_g1_t: 'Home page',
      cassiano_sb_g1_d: 'The landing states the positioning and leads straight to the listings for sale, with a quick search by destination right below.',
      cassiano_sb_g1_a: 'Cassiano Imóveis home page with the headline Exclusive Properties in Southern Bahia',
      cassiano_sb_g2_t: 'Listings for sale',
      cassiano_sb_g2_d: 'Cards with photo, reference, price and features. Everything comes from the panel: when the owner publishes, the list updates itself.',
      cassiano_sb_g2_a: 'Catalog of listings for sale, each card with photo, reference and price',
      cassiano_sb_g3_t: 'Listing page',
      cassiano_sb_g3_d: 'Title, price and photos up front. The text, photos and feature icons are edited by the owner in the panel.',
      cassiano_sb_g3_a: 'High-end listing page with title, sale price and aerial photo',
      cassiano_sb_g4_t: 'Seasonal rentals',
      cassiano_sb_g4_d: 'Houses for seasonal rent, filtered by destination. Each house has a page with a calendar of free and booked dates.',
      cassiano_sb_g4_a: 'Seasonal rentals page with destination filter and a house card',
      cassiano_sb_g5_t: 'Mobile: home page',
      cassiano_sb_g5_d: 'Built for people arriving on their phones: large buttons and text you can read without zooming.',
      cassiano_sb_g5_a: 'Website home page on a phone',
      cassiano_sb_g6_t: 'Mobile: listing page',
      cassiano_sb_g6_d: 'Price and reference sit right at the top, for people who decide quickly on their phone.',
      cassiano_sb_g6_a: 'Listing page on a phone, with title and sale price',
      cassiano_sb_g7_t: 'Panel: manage listings',
      cassiano_sb_g7_d: 'Where the owner creates, edits and publishes. The “Publish to site” button shows how many changes are not live yet.',
      cassiano_sb_g7_a: 'Admin panel with the listings table and the Publish to site button',
      cassiano_sb_g8_t: 'Panel: combined seasonal calendar',
      cassiano_sb_g8_d: 'Every house over the same period, colored by booking source (direct, Airbnb, Booking), with dashed pre-bookings.',
      cassiano_sb_g8_a: 'Combined calendar with one row per house and bookings colored by source',
      cassiano_sb_info_label: 'At a glance',
      cassiano_sb_info_title: 'The project in numbers',
      cassiano_sb_n1: 'initial sale listings imported into the panel',
      cassiano_sb_n2: 'automated tests (node:test + Playwright)',
      cassiano_sb_n3_v: 'click',
      cassiano_sb_n3: 'to publish the site, no developer needed',
      cassiano_sb_n4: 'pre-booking validity before the dates are released again',
      cassiano_sb_n5: 'booking sources in the agenda: direct, Airbnb, Booking and the site’s booking engine (coming soon)',
      cassiano_sb_n6: 'access roles: administrator and assistant',
      cassiano_sb_solo_title: 'What the owner does on his own',
      cassiano_sb_solo1: 'Adds and edits sale and rental listings, with feature icons',
      cassiano_sb_solo2: 'Uploads photos from his phone, already resized and stripped of location data',
      cassiano_sb_solo3: 'Publishes the site with one button; if anything fails, the previous version stays live',
      cassiano_sb_solo4: 'Records bookings, blocks and seasonal prices for each rental house',
      cassiano_sb_solo5: 'Sees every house in the combined calendar and finds free periods',
      cassiano_sb_solo6: 'Downloads the agenda spreadsheet in the same format he already used',
      cassiano_sb_stack_title: 'Stack',
      pedidos_title: 'Pedido Certo — WhatsApp orders, organized',
      pedidos_location: 'Personal project • mock data',
      pedidos_services: 'Automation & Web Dashboard',
      relatorio_title: 'Auto Report — from spreadsheet to report',
      relatorio_location: 'Personal project • mock data',
      relatorio_services: 'Report Automation',
      nav_pedidos: 'Pedido Certo',
      nav_relatorio: 'Auto Report',
      compras_title: 'Purchasing Management System — Paralelo 17',
      compras_location: 'Brazil (Southern Bahia • Paralelo 17)',
      compras_services: 'Workflow Design & Full-Stack',
      iamigo_title: 'I.Amigo — Your Friendly A.I!',
      iamigo_location: 'Web • Cloudflare Worker & Groq',
      iamigo_services: 'Conversational AI & Web App',
      ichess_title: 'i.chess — Free Chess with I.Amigo',
      ichess_location: 'Web • GitHub Pages & Cloudflare Worker',
      ichess_services: 'Web App, WASM & AI Coach',
      ichess_eyebrow: 'Side Project • 100% Free',
      ichess_page_heading: 'i.chess — Free Chess with I.Amigo',
      ichess_hero_sub: 'Play against 3 levels of Stockfish 19 WASM running right in your browser, ask for the best move anytime and get tactical coaching from I.Amigo — no sign-up, ads or paywalls.',
      ichess_pill_coach: 'AI Coach (Worker POST /chess)',
      ichess_pill_free: '100% free',
      ichess_btn_fullscreen: 'Open fullscreen ↗',
      ichess_btn_repo: 'GitHub Repository ↗',
      ichess_embed_note: 'Tip: the portfolio PT | EN switcher syncs the chessboard language live without restarting your game.',
      ichess_sec1_label: '01 • Experience & In-Browser Engine',
      ichess_sec1_title: '100% free, complete and running on your own device',
      ichess_sec1_intro: 'i.chess pairs a grandmaster-strength WebAssembly chess engine with a clean, educational UI — built for playing, practicing openings and understanding tactical mistakes with zero friction.',
      ichess_c1_num: '01 / OPEN ACCESS',
      ichess_c1_title: '100% free and complete',
      ichess_c1_desc: 'Every feature unlocked from move one: three difficulty levels (~600, ~1200 and ~1800+), live evaluation bar, SAN move history, review navigation (|< < > >|), pawn promotion and synthesized Web Audio sound effects.',
      ichess_c2_num: '02 / WASM ENGINE',
      ichess_c2_title: 'Stockfish 19 WASM (lite-single)',
      ichess_c2_desc: 'Runs Stockfish 19 inside a Web Worker using the single-threaded lite-single build, 100% compatible with GitHub Pages without SharedArrayBuffer or COOP/COEP headers — plus automatic fallback to stockfish-19-asm.js.',
      ichess_c3_num: '03 / BOARD & RULES',
      ichess_c3_title: 'chess.js + Chessground',
      ichess_c3_desc: 'Strict legal move, castling, en passant, draw and FEN/SAN validation via chess.js, combined with Chessground for smooth click-to-move, drag-and-drop, SVG arrows and a mobile thumb-zone dock.',
      ichess_sec2_label: '02 • I.Amigo Coach & Resilience',
      ichess_sec2_title: 'Edge-powered tactical hints and smart fallback in every scenario',
      ichess_sec2_intro: 'Stockfish computes the exact math of the position; I.Amigo’s Cloudflare Worker turns UCI lines, threats and centipawns into human coaching — with secrets safe at the edge and zero downtime if the network hiccups.',
      ichess_c4_num: '04 / COACH & BEST MOVE',
      ichess_c4_title: 'I.Amigo Worker (POST /chess)',
      ichess_c4_desc: 'In Coach Mode or when clicking “What is the best move?”, the client sends FEN, SAN moves and Stockfish’s principal variation to POST /chess on I.Amigo’s Cloudflare Worker, drawing SVG arrows and explaining the tactical idea.',
      ichess_c5_num: '05 / OFFLINE & 429 CONTINUITY',
      ichess_c5_title: 'Deterministic tactical fallback',
      ichess_c5_desc: 'If the free-tier API hits rate limits (HTTP 429) or the user goes offline, Coach transitions to resting/local mode and builds deterministic tactical explanations with chess.js (captures, checks, center control and SAN lines), keeping arrows and hints working.',
      ichess_c6_num: '06 / LEAN ARCHITECTURE',
      ichess_c6_title: 'Vanilla ES Modules & PT | EN Sync',
      ichess_c6_desc: 'Zero heavy bundler: plain HTML, CSS and ES Modules hosted on GitHub Pages. Inside the portfolio, the iframe syncs ?lang= and listens to postMessage (ichess:setLang) to toggle PT and EN live.',
      ichess_repo_link: 'View source code on GitHub (dedss22/i-chess) ↗',
      ichess_cta_label: '03 • Next Step',
      ichess_cta_title: 'Want to build an interactive web app, edge AI integration or custom tool?',
      ichess_cta_desc: 'I build fast web applications, secure edge Worker integrations and end-to-end digital experiences from concept to production.',

      // About
      about_hero_1: 'Fixing digital bottlenecks',
      about_hero_2: '& clearing repetitive work out of the way',
      about_bio_main: 'I help businesses and individuals fix what slows their day down online: the sluggish website, the spreadsheet that turned into a system, customer service that runs on copy and paste into WhatsApp, the same record entered in three places. I understand the process first, then build the fix: a website, a custom system or an automation.',
      about_bio_sub: 'Fully digital, fully remote.',
      about_services_title: 'How I can help',
      service_1_title: 'Fast websites',
      service_1_desc: 'Websites that load fast, work well on phones and are ready for Google. They show your work clearly and take visitors straight to getting in touch. Built with Astro and lean code.',
      service_2_title: 'Custom systems',
      service_2_desc: 'For when the spreadsheet can’t keep up: dashboards and systems built around your process, with one shared record, a full history and access from any browser. No bending the way you work to fit generic software. Data stored in Supabase.',
      service_3_title: 'Automations',
      service_3_desc: 'Tasks someone repeats every day, like copying data, putting reports together, sorting orders that arrive on WhatsApp or updating records, start running on their own. Fewer typos, more free time. Python scripts and integrations with the tools you already use.',
      about_track_title: 'Problem first,<br>code second',
      about_track_desc: 'Before writing a single line, I look at how the work gets done today: where time is lost, where data gets duplicated, where things get stuck. The solution comes from there, sized to the need, without complicating what can stay simple.',
      about_img_alt: 'André Carvalho — Web Developer & Automation',

      // Contact
      contact_hero_1: 'Let’s fix what’s',
      contact_hero_2: 'slowing you down',
      contact_label_name: "What's your name?",
      contact_label_email: "What's your email?",
      contact_label_tel: 'Phone number',
      contact_label_org: "What's your company or project?",
      contact_label_services: 'What do you want to solve?',
      contact_label_message: 'Your message',
      contact_btn_send: 'Send message',
      contact_details_title: 'Contact Details',
      contact_business_title: 'Business Details',
      biz_role: 'Web Developer & Automation',
      biz_location: 'Brazil • Working 100% remotely',
      ph_name: 'John Doe *',
      ph_email: 'john@doe.com *',
      ph_company: 'Your company or personal project',
      ph_service: 'Automate a spreadsheet, build a website, connect WhatsApp...',
      ph_message: 'Hi André, right now I lose time on ... *',

      // Case Study: Cassiano Imóveis
      case_back_work: 'Back to Work',
      case_eyebrow: 'Case Study • 2024 — present',
      case_hero_lead: 'A real estate website with its own admin panel: the owner adds, edits and publishes listings independently, with a single button, without waiting on a developer and without any risk of taking the site down.',
      meta_client_label: 'Client / Context',
      meta_services_label: 'Services',
      meta_services_value: 'Website, admin panel & publishing',
      meta_stack_label: 'Stack',
      meta_year_label: 'Year',
      overview_label: '01 • The Problem',
      overview_title: 'A catalog that only changed when the developer touched it',
      overview_p1: 'A real estate agency runs on up-to-date listings. When every new property, swapped photo or corrected description has to go through a developer, the website falls behind and becomes a bottleneck: the property is already available, but it is not online yet.',
      overview_p2: 'For seasonal rentals, the challenge was different: seeing the occupancy of every house over the same period while still delivering the spreadsheet in the format the client already worked with.',
      arch_label: '02 • The Solution & How It Works',
      arch_title: 'Static website, custom admin panel and one-click publishing',
      arch_intro: 'The solution separates what visitors see from what the owner manages. The website stays static and lightweight; the content now lives in a database the owner controls through the panel, and a single button turns that content into a fresh version of the site.',
      arch_c1_title: 'Astro website on Cloudflare Pages',
      arch_c1_desc: 'Pages are statically generated with Astro and served by Cloudflare Pages on a custom domain. Visitors get ready-made, lightweight HTML, with no server assembling the page on every request.',
      arch_c2_title: 'Custom admin panel',
      arch_c2_desc: 'An /admin panel built with plain HTML, CSS and JavaScript under a strict Content Security Policy. The API is a Cloudflare Pages Function on top of Supabase (Postgres + Auth, São Paulo region), connected through Hyperdrive. Admin and assistant roles have different permissions: the assistant cannot export or delete.',
      arch_c3_title: 'Safe publishing',
      arch_c3_desc: 'The “Publish to site” button triggers a new build that generates the website from the database. If reading the database fails, the build fails on purpose and the previous version stays online. Publishing never breaks the site.',
      flow_title: 'How publishing works',
      flow_s1_title: '1. Edit in the panel',
      flow_s1_desc: 'The owner creates or edits a listing, uploads photos and picks the feature icons.',
      flow_s2_title: '2. Database',
      flow_s2_desc: 'Data lives in Supabase (Postgres) and photos in Supabase Storage.',
      flow_s3_title: '3. Publish to site',
      flow_s3_desc: 'One click triggers the build, which reads the database and generates the static pages.',
      flow_s4_title: '4. Site updated',
      flow_s4_desc: 'If everything works, the new version goes live; if something fails, the previous one stays up.',
      cta_label: '05 • Next Step',
      cta_title: 'Does your business depend on someone for every update?',
      cta_desc: 'If a digital process is slowing down your day-to-day, let’s talk. I find the bottleneck and build the right tool to remove it.',
      cta_btn_start: 'Start a project',
      cta_btn_work: 'View all projects',

      // Adaptive WhatsApp Button
      wa_aria: 'Chat on WhatsApp',
      wa_title: 'Message on WhatsApp',
      wa_prefill: 'Hi André! I saw your portfolio and would like to discuss a project.',

      // Adaptive I.Amigo Floating Button & Callout
      ia_fab_aria_open: 'Open chat with I.Amigo',
      ia_fab_aria_close: 'Close I.Amigo chat',
      ia_fab_title: 'Chat with I.Amigo',
      ia_callout_text: "Hi! I'm I.Amigo :) Want to chat?",
      ia_callout_close: 'Dismiss invitation',

      // 404 page
      nf_title: 'Page not found',
      nf_desc: 'The address you visited does not exist or has moved.',
      nf_btn_home: 'Back to home'
    }
  };

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'pt';
    } catch (e) {
      return 'pt';
    }
  }

  function detectPageKey() {
    const bodyKey = document.body && document.body.dataset ? document.body.dataset.pageKey : '';
    if (bodyKey) {
      if (PAGE_TITLES[bodyKey]) return bodyKey;
      if (bodyKey === 'gestao-de-compras') return 'compras';
    }

    const main = document.querySelector('main[data-barba-namespace]');
    const ns = main ? main.getAttribute('data-barba-namespace') : '';
    if (ns) {
      if (PAGE_TITLES[ns]) return ns;
      if (ns === 'gestao-de-compras') return 'compras';
    }

    const path = (window.location.pathname || '').toLowerCase();
    if (path.includes('cassiano-imoveis')) return 'cassiano';
    if (path.includes('gestao-de-compras')) return 'compras';
    if (path.includes('pedidos-whatsapp')) return 'pedidos';
    if (path.includes('relatorio-automatico')) return 'relatorio';
    if (path.includes('i-amigo')) return 'iamigo';
    if (path.includes('i-chess')) return 'ichess';
    if (path.includes('work')) return 'work';
    if (path.includes('about')) return 'about';
    if (path.includes('contact')) return 'contact';
    return 'home';
  }

  function normalizeText(str) {
    return (str || '').replace(/\s+/g, ' ').trim();
  }

  /* ------------------------------------------------------------------------
     Unified BRT Clock (no Intl.DateTimeFormat prototype mutation)
     ------------------------------------------------------------------------ */
  function updateBrazilClock() {
    const timeSpan = document.getElementById('timeSpan');
    if (!timeSpan) return;

    try {
      const now = new Date();
      let formatted = '';
      if (currentLang === 'pt') {
        formatted = new Intl.DateTimeFormat('pt-BR', {
          timeZone: 'America/Sao_Paulo',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23'
        }).format(now);
      } else {
        formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Sao_Paulo',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        }).format(now);
      }
      timeSpan.textContent = formatted + ' BRT';
    } catch (e) {
      // Ignore environments missing ICU timezone data
    }
  }

  function startBrazilClock() {
    updateBrazilClock();
    if (clockIntervalId !== null) {
      clearInterval(clockIntervalId);
    }
    clockIntervalId = setInterval(updateBrazilClock, 1000);
  }

  window.updateBrazilClock = updateBrazilClock;

  /* ------------------------------------------------------------------------
     Bilingual i18n Engine
     ------------------------------------------------------------------------ */
  function updateLanguage(newLang) {
    currentLang = newLang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';

    const pageKey = detectPageKey();
    if (PAGE_TITLES[pageKey] && PAGE_TITLES[pageKey][currentLang]) {
      document.title = PAGE_TITLES[pageKey][currentLang];
    }

    document.querySelectorAll('.lang-btn.btn-pt, .btn-pt').forEach(function (el) {
      el.classList.toggle('active', currentLang === 'pt');
      el.setAttribute('aria-pressed', currentLang === 'pt' ? 'true' : 'false');
    });
    document.querySelectorAll('.lang-btn.btn-en, .btn-en').forEach(function (el) {
      el.classList.toggle('active', currentLang === 'en');
      el.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');
    });

    const t = DICT[currentLang];
    if (t) {
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        const val = t[key];
        if (val === undefined) return;

        if (el.tagName === 'INPUT' && (el.type === 'submit' || el.type === 'button')) {
          if (!el.disabled) {
            el.value = val;
          }
          return;
        }

        if (el.classList.contains('span-lines')) {
          const currentPlain = normalizeText(el.textContent);
          const nextPlain = normalizeText(val.replace(/<br\s*\/?>/gi, ' '));
          // Preserve existing .span-line DOM & ScrollTrigger timeline if text already matches
          if (currentPlain === nextPlain && el.querySelector('.span-line')) {
            return;
          }
          if (val.indexOf('<br>') !== -1) {
            el.innerHTML = val;
          } else {
            el.textContent = val;
          }
          if (typeof window.reinitTextSpans === 'function') {
            window.reinitTextSpans(el);
          }
          return;
        }

        if (val.indexOf('<br>') !== -1 || (el.innerHTML && el.innerHTML.indexOf('<br>') !== -1)) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key] !== undefined) {
          el.placeholder = t[key];
        }
      });

      document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        const key = el.getAttribute('data-i18n-alt');
        if (t[key] !== undefined) {
          el.alt = t[key];
        }
      });
    }

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {}

    updateBrazilClock();
    syncWhatsAppButtonAttrs();
    syncIAmigoButtonAttrs();
    syncIAmigoCalloutText();
    syncIChessLanguage(currentLang);

    try {
      window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}

    if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
      setTimeout(function () {
        if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
          scroll.update();
        }
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 60);
    }
  }

  function syncIChessLanguage(lang) {
    const targetLang = lang === 'en' ? 'en' : 'pt';
    const targetOrigin = 'https://dedss22.github.io';

    if (!window.__ichessBridgeBound) {
      window.__ichessBridgeBound = true;
      window.addEventListener('message', function (event) {
        if (event.origin !== targetOrigin) return;
        const data = event.data;
        if (!data || typeof data !== 'object') return;
        if (data.type === 'ichess:ready') {
          document.querySelectorAll('iframe[data-ichess-frame="true"]').forEach(function (frame) {
            if (frame.contentWindow && event.source === frame.contentWindow) {
              frame._ichessLoaded = true;
              try {
                frame.contentWindow.postMessage({ type: 'ichess:setLang', lang: currentLang }, targetOrigin);
              } catch (e) {}
            }
          });
        }
      });
    }

    document.querySelectorAll('a[data-ichess-fullscreen="true"]').forEach(function (link) {
      try {
        const u = new URL(link.getAttribute('href') || 'https://dedss22.github.io/i-chess/', targetOrigin);
        u.searchParams.set('lang', targetLang);
        link.setAttribute('href', u.toString());
      } catch (e) {}
    });

    document.querySelectorAll('iframe[data-ichess-frame="true"]').forEach(function (frame) {
      if (!frame._ichessLoadBound) {
        frame._ichessLoadBound = true;
        frame.addEventListener('load', function () {
          frame._ichessLoaded = true;
          try {
            if (frame.contentWindow) {
              frame.contentWindow.postMessage({ type: 'ichess:setLang', lang: currentLang }, targetOrigin);
            }
          } catch (e) {}
        });
      }

      try {
        const rawSrc = frame.getAttribute('src') || 'https://dedss22.github.io/i-chess/?lang=pt';
        const url = new URL(rawSrc, targetOrigin);
        if (!frame._ichessLoaded && url.searchParams.get('lang') !== targetLang) {
          url.searchParams.set('lang', targetLang);
          frame.setAttribute('src', url.toString());
        }
      } catch (e) {}

      try {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'ichess:setLang', lang: targetLang }, targetOrigin);
        }
      } catch (e) {}
    });
  }

  function syncLoadingWordForHref(href) {
    if (!href) return;
    const lower = href.toLowerCase();
    let targetPage = null;
    if (lower.includes('cassiano-imoveis.html')) targetPage = 'cassiano';
    else if (lower.includes('gestao-de-compras.html')) targetPage = 'compras';
    else if (lower.includes('pedidos-whatsapp.html')) targetPage = 'pedidos';
    else if (lower.includes('relatorio-automatico.html')) targetPage = 'relatorio';
    else if (lower.includes('i-amigo.html')) targetPage = 'iamigo';
    else if (lower.includes('i-chess.html')) targetPage = 'ichess';
    else if (lower.includes('work.html')) targetPage = 'work';
    else if (lower.includes('about.html')) targetPage = 'about';
    else if (lower.includes('contact.html')) targetPage = 'contact';
    else if (lower.includes('index.html') || lower === '/' || lower.endsWith('/')) targetPage = 'home';

    if (!targetPage) return;

    const loadingWords = document.querySelector('.loading-words');
    if (!loadingWords) return;

    const t = DICT[currentLang] || DICT.pt;
    loadingWords.querySelectorAll('h2:not(.home-active):not(.home-active-last)').forEach(function (h2) {
      const dp = h2.getAttribute('data-page');
      const isMatch = dp === targetPage || (targetPage === 'compras' && dp === 'gestao-de-compras');
      if (isMatch) {
        h2.classList.add('active');
        const span = h2.querySelector('[data-i18n]');
        if (span) {
          const key = span.getAttribute('data-i18n');
          if (t[key] !== undefined) {
            span.textContent = t[key];
          }
        }
      } else {
        h2.classList.remove('active');
      }
    });
  }

  function observeLoadingWords() {
    const lw = document.querySelector('.loading-words');
    if (!lw || lw._observed) return;
    lw._observed = true;

    const observer = new MutationObserver(function () {
      const t = DICT[currentLang];
      if (!t) return;
      lw.querySelectorAll('[data-i18n]').forEach(function (el) {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined && el.textContent !== t[key]) {
          el.textContent = t[key];
        }
      });
    });
    observer.observe(lw, { childList: true, subtree: true });
  }

  function bindLanguageSwitchers() {
    document.querySelectorAll('.lang-switch, .lang-switcher-wrap').forEach(function (switcher) {
      if (switcher._langBound) return;
      switcher._langBound = true;
      switcher.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const target = e.target.closest('.lang-btn');
        let next = currentLang === 'pt' ? 'en' : 'pt';
        if (target) {
          if (target.classList.contains('btn-pt')) next = 'pt';
          else if (target.classList.contains('btn-en')) next = 'en';
        }
        updateLanguage(next);
      });
    });
  }

  function initLang() {
    updateLanguage(getSavedLang());
    observeLoadingWords();
    bindLanguageSwitchers();
  }

  window.portfolioSetLanguage = updateLanguage;
  window.portfolioGetLanguage = function () { return currentLang; };

  /* ------------------------------------------------------------------------
     Scroll Rescue (respects open nav drawer) & Preloader Safety Fallback
     ------------------------------------------------------------------------ */
  function isNavOpen() {
    const main = document.querySelector('main');
    return !!(main && main.classList.contains('nav-active'));
  }

  function ensureScrollActive() {
    if (isNavOpen()) return;
    if (typeof scroll !== 'undefined' && scroll) {
      if (typeof scroll.start === 'function') scroll.start();
      if (typeof scroll.update === 'function') scroll.update();
    }
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
    bindLocomotiveScrollForFloating();
    scheduleAdaptiveUpdate();
  }

  function schedulePreloaderFallback() {
    setTimeout(function () {
      const lc = document.querySelector('.loading-container');
      if (!lc) return;
      const ls = lc.querySelector('.loading-screen');
      const rect = ls ? ls.getBoundingClientRect() : lc.getBoundingClientRect();
      const stillVisible =
        window.getComputedStyle(lc).display !== 'none' &&
        (typeof gsap === 'undefined' || (rect && rect.bottom > 10));

      if (stillVisible) {
        lc.style.opacity = '0';
        lc.style.pointerEvents = 'none';
        lc.style.transition = 'opacity 0.45s ease';
        document.documentElement.style.cursor = 'auto';
        setTimeout(function () {
          lc.style.display = 'none';
        }, 460);
        ensureScrollActive();
      }
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Optimized InteractiveFluidSphere (Touch + IntersectionObserver +
     prefers-reduced-motion + idle decay sleep + debounced resize)
     ------------------------------------------------------------------------ */
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  class InteractiveFluidSphere {
    constructor(container, canvas) {
      this.container = container;
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      if (!this.ctx) return;

      this.numPoints = 28;
      this.points = [];
      this.k = 0.038;
      this.d = 0.048;
      this.spread = 0.22;

      this.baseLevel = 0.52;
      this.targetLevel = 0.52;
      this.currentLevel = 0.52;

      this.tilt = 0;
      this.tiltTarget = 0;
      this.tiltVel = 0;

      this.isHovered = false;
      this.isInView = true;
      this.rafId = null;
      this.idleAmp = 1.0;
      this.lastActiveTime = performance.now();
      this.mouse = { x: 0, y: 0, prevX: 0, prevY: 0, speed: 0 };

      this.initSize();
      this.initPoints();
      this.bindEvents();
      this.observeVisibility();

      if (this.prefersReducedMotion()) {
        this.idleAmp = 0;
        this.draw(performance.now());
      } else {
        this.wake();
      }
    }

    prefersReducedMotion() {
      return !!(reducedMotionQuery && reducedMotionQuery.matches);
    }

    initSize() {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = this.container.offsetWidth || 160;
      this.h = this.container.offsetHeight || 160;
      this.canvas.width = this.w * this.dpr;
      this.canvas.height = this.h * this.dpr;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.radius = this.w / 2;
    }

    initPoints() {
      this.points = [];
      for (let i = 0; i <= this.numPoints; i++) {
        this.points.push({
          x: (i / this.numPoints) * this.w,
          y: this.h * this.baseLevel,
          targetY: this.h * this.baseLevel,
          vel: 0
        });
      }
    }

    handlePointerMove(clientX, clientY) {
      const rect = this.container.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;

      const vx = mx - this.mouse.prevX;
      const vy = my - this.mouse.prevY;
      const speed = Math.sqrt(vx * vx + vy * vy);

      this.mouse.x = mx;
      this.mouse.y = my;
      this.mouse.prevX = mx;
      this.mouse.prevY = my;
      this.mouse.speed = speed;

      this.tiltTarget = Math.max(-0.45, Math.min(0.45, -vx * 0.028));

      const idx = Math.round((mx / this.w) * this.numPoints);
      if (idx >= 0 && idx <= this.numPoints) {
        const force = Math.min(20, speed * 0.5);
        this.points[idx].vel += (vy > 0 ? force : -force * 0.7);
        if (idx > 0) this.points[idx - 1].vel += force * 0.4;
        if (idx < this.numPoints) this.points[idx + 1].vel += force * 0.4;
      }
      this.wake();
    }

    handlePointerStart(clientX, clientY) {
      this.isHovered = true;
      this.targetLevel = 0.42;
      const rect = this.container.getBoundingClientRect();
      this.mouse.prevX = clientX - rect.left;
      this.mouse.prevY = clientY - rect.top;
      this.mouse.x = this.mouse.prevX;
      this.mouse.y = this.mouse.prevY;
      this.splash(this.mouse.prevX, 22);
      this.wake();
    }

    handlePointerEnd() {
      this.isHovered = false;
      this.targetLevel = this.baseLevel;
      this.tiltTarget = 0;
      this.lastActiveTime = performance.now();
      this.wake();
    }

    bindEvents() {
      this.container.addEventListener('mouseenter', (e) => {
        this.handlePointerStart(e.clientX, e.clientY);
      });

      this.container.addEventListener('mouseleave', () => {
        this.handlePointerEnd();
      });

      this.container.addEventListener('mousemove', (e) => {
        this.handlePointerMove(e.clientX, e.clientY);
      });

      this.container.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length) {
          this.handlePointerStart(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      this.container.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length) {
          this.handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      this.container.addEventListener('touchend', () => {
        this.handlePointerEnd();
      }, { passive: true });

      this.container.addEventListener('touchcancel', () => {
        this.handlePointerEnd();
      }, { passive: true });

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          this.initSize();
          this.initPoints();
          if (this.prefersReducedMotion()) {
            this.draw(performance.now());
          } else {
            this.wake();
          }
        }, 150);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stop();
        } else if (this.isInView && !this.prefersReducedMotion() && (this.isHovered || this.idleAmp > 0.02)) {
          this.wake();
        }
      });

      if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', () => {
          if (this.prefersReducedMotion()) {
            this.stop();
            this.idleAmp = 0;
            this.draw(performance.now());
          } else {
            this.wake();
          }
        });
      }
    }

    observeVisibility() {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          this.isInView = entry.isIntersecting;
          if (!this.isInView) {
            this.stop();
          } else if (!this.prefersReducedMotion()) {
            this.wake();
          } else {
            this.draw(performance.now());
          }
        });
      }, { threshold: 0.01 });
      observer.observe(this.container);
    }

    splash(x, strength) {
      const idx = Math.round((x / this.w) * this.numPoints);
      if (idx >= 0 && idx <= this.numPoints) {
        this.points[idx].vel += strength;
      }
    }

    wake() {
      this.idleAmp = 1.0;
      this.lastActiveTime = performance.now();
      if (this.prefersReducedMotion()) {
        this.idleAmp = 0;
        this.draw(performance.now());
        return;
      }
      if (!this.isInView || document.hidden) return;
      if (this.rafId === null) {
        this.rafId = requestAnimationFrame((t) => this.animate(t));
      }
    }

    stop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    updatePhysics(time) {
      if (!this.isHovered && time - this.lastActiveTime > 2200) {
        this.idleAmp *= 0.96;
        if (this.idleAmp < 0.015) this.idleAmp = 0;
      } else {
        this.idleAmp = 1.0;
      }

      this.currentLevel += (this.targetLevel - this.currentLevel) * 0.08;
      const baseTargetY = this.h * this.currentLevel;

      const tiltSpring = -0.16 * (this.tilt - this.tiltTarget) - 0.76 * this.tiltVel;
      this.tiltVel += tiltSpring;
      this.tilt += this.tiltVel;

      const cx = this.w / 2;
      for (let i = 0; i <= this.numPoints; i++) {
        const pt = this.points[i];
        const xOffset = pt.x - cx;
        const tiltOffset = xOffset * Math.tan(this.tilt);
        const idleWave = Math.sin(time * 0.003 + i * 0.4) * 3.5 * this.idleAmp;

        pt.targetY = baseTargetY + tiltOffset + idleWave;

        const dy = pt.targetY - pt.y;
        pt.vel += dy * this.k - pt.vel * this.d;
        pt.y += pt.vel;
      }

      const leftDeltas = new Array(this.numPoints + 1).fill(0);
      const rightDeltas = new Array(this.numPoints + 1).fill(0);

      for (let j = 0; j < 4; j++) {
        for (let i = 0; i <= this.numPoints; i++) {
          if (i > 0) {
            leftDeltas[i] = this.spread * (this.points[i].y - this.points[i - 1].y);
            this.points[i - 1].vel += leftDeltas[i];
          }
          if (i < this.numPoints) {
            rightDeltas[i] = this.spread * (this.points[i].y - this.points[i + 1].y);
            this.points[i + 1].vel += rightDeltas[i];
          }
        }
        for (let i = 0; i <= this.numPoints; i++) {
          if (i > 0) this.points[i - 1].y += leftDeltas[i];
          if (i < this.numPoints) this.points[i + 1].y += rightDeltas[i];
        }
      }
    }

    isSettled() {
      if (this.isHovered || this.idleAmp > 0) return false;
      if (Math.abs(this.currentLevel - this.targetLevel) > 0.002) return false;
      if (Math.abs(this.tilt) > 0.002 || Math.abs(this.tiltVel) > 0.002) return false;

      for (let i = 0; i <= this.numPoints; i++) {
        const pt = this.points[i];
        if (Math.abs(pt.vel) > 0.03 || Math.abs(pt.targetY - pt.y) > 0.08) {
          return false;
        }
      }
      return true;
    }

    draw(time) {
      this.ctx.clearRect(0, 0, this.w, this.h);

      this.ctx.save();
      this.ctx.beginPath();
      this.ctx.arc(this.w / 2, this.h / 2, this.radius, 0, Math.PI * 2);
      this.ctx.clip();

      // 1. Deep background wave (Sapphire)
      this.ctx.beginPath();
      this.ctx.moveTo(0, this.h);
      for (let i = 0; i <= this.numPoints; i++) {
        const pt = this.points[i];
        const backOffset = Math.sin(time * 0.0025 + i * 0.35 + 1.5) * 6 * this.idleAmp - 8;
        const backY = pt.y + backOffset;
        if (i === 0) this.ctx.lineTo(pt.x, backY);
        else {
          const prev = this.points[i - 1];
          const prevBackY = prev.y + Math.sin(time * 0.0025 + (i - 1) * 0.35 + 1.5) * 6 * this.idleAmp - 8;
          const midX = (prev.x + pt.x) / 2;
          const midY = (prevBackY + backY) / 2;
          this.ctx.quadraticCurveTo(prev.x, prevBackY, midX, midY);
        }
      }
      this.ctx.lineTo(this.w, this.h);
      this.ctx.closePath();

      const backGrad = this.ctx.createLinearGradient(0, this.h * 0.3, 0, this.h);
      backGrad.addColorStop(0, 'rgba(14, 165, 233, 0.45)');
      backGrad.addColorStop(0.5, 'rgba(2, 132, 199, 0.7)');
      backGrad.addColorStop(1, 'rgba(8, 47, 73, 0.95)');
      this.ctx.fillStyle = backGrad;
      this.ctx.fill();

      // 2. Primary front wave
      this.ctx.beginPath();
      this.ctx.moveTo(0, this.h);
      for (let i = 0; i <= this.numPoints; i++) {
        const pt = this.points[i];
        if (i === 0) this.ctx.lineTo(pt.x, pt.y);
        else {
          const prev = this.points[i - 1];
          const midX = (prev.x + pt.x) / 2;
          const midY = (prev.y + pt.y) / 2;
          this.ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
        }
      }
      this.ctx.lineTo(this.w, this.h);
      this.ctx.closePath();

      const frontGrad = this.ctx.createLinearGradient(0, this.h * 0.35, 0, this.h);
      frontGrad.addColorStop(0, '#38BDF8');
      frontGrad.addColorStop(0.4, '#0284C7');
      frontGrad.addColorStop(1, '#071E3D');
      this.ctx.fillStyle = frontGrad;
      this.ctx.fill();

      // 3. Wave highlight crest
      this.ctx.beginPath();
      for (let i = 0; i <= this.numPoints; i++) {
        const pt = this.points[i];
        if (i === 0) this.ctx.moveTo(pt.x, pt.y);
        else {
          const prev = this.points[i - 1];
          const midX = (prev.x + pt.x) / 2;
          const midY = (prev.y + pt.y) / 2;
          this.ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
        }
      }
      this.ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
      this.ctx.lineWidth = 2.5;
      this.ctx.stroke();

      // 4. Bioluminescent cursor glow
      if (this.isHovered) {
        const glow = this.ctx.createRadialGradient(
          this.mouse.x, this.mouse.y, 0,
          this.mouse.x, this.mouse.y, 70
        );
        glow.addColorStop(0, 'rgba(125, 211, 252, 0.4)');
        glow.addColorStop(0.6, 'rgba(56, 189, 248, 0.15)');
        glow.addColorStop(1, 'transparent');
        this.ctx.fillStyle = glow;
        this.ctx.beginPath();
        this.ctx.arc(this.mouse.x, this.mouse.y, 70, 0, Math.PI * 2);
        this.ctx.fill();
      }

      this.ctx.restore();
    }

    animate(timestamp) {
      this.rafId = null;
      if (!this.isInView || document.hidden || this.prefersReducedMotion()) {
        return;
      }

      const time = timestamp || performance.now();
      this.updatePhysics(time);
      this.draw(time);

      if (!this.isSettled()) {
        this.rafId = requestAnimationFrame((t) => this.animate(t));
      }
    }
  }

  function initAllFluidSpheres() {
    document.querySelectorAll('.btn-round .btn-click').forEach(function (btn) {
      if (btn._fluidSphere) return;
      let canvas = btn.querySelector('canvas.fluid-canvas');
      if (canvas && canvas._fluidSphere) {
        btn._fluidSphere = canvas._fluidSphere;
        return;
      }
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'fluid-canvas';
        btn.insertBefore(canvas, btn.firstChild);
      }
      const instance = new InteractiveFluidSphere(btn, canvas);
      btn._fluidSphere = instance;
      canvas._fluidSphere = instance;
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form AJAX Handler (FormSubmit + Bilingual Validation + mailto)
     ------------------------------------------------------------------------ */
  const FORM_MESSAGES = {
    pt: {
      sendingBtn: 'Enviando...',
      defaultBtn: 'Enviar mensagem',
      sendingStatus: 'Enviando sua mensagem...',
      requiredError: 'Por favor, preencha os campos obrigatórios:',
      emailError: 'Informe um endereço de e-mail válido.',
      success: 'Mensagem enviada com sucesso! Obrigado pelo contato — responderei em breve.',
      networkError: 'Não foi possível enviar pelo formulário neste momento. Você pode escrever diretamente para',
      fields: {
        name: 'Nome',
        email: 'E-mail',
        company: 'Empresa ou organização',
        service: 'Serviços',
        message: 'Mensagem'
      }
    },
    en: {
      sendingBtn: 'Sending...',
      defaultBtn: 'Send message',
      sendingStatus: 'Sending your message...',
      requiredError: 'Please fill in the required fields:',
      emailError: 'Please enter a valid email address.',
      success: 'Message sent successfully! Thank you for reaching out — I will reply soon.',
      networkError: 'Could not send through the form right now. You can email me directly at',
      fields: {
        name: 'Name',
        email: 'Email',
        company: 'Organization',
        service: 'Services',
        message: 'Message'
      }
    }
  };

  function focusFieldSafely(el) {
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
    } catch (e) {
      el.focus();
    }
  }

  function showContactStatus(statusEl, type, htmlContent) {
    if (!statusEl) return;
    statusEl.className = 'contact-form-status is-visible is-' + type;
    statusEl.innerHTML = htmlContent;
    if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
      scroll.update();
    }
  }

  function initContactAjaxForm() {
    const form = document.getElementById('contact-form') || document.querySelector('.contact-header form');
    if (!form || form._ajaxBound) return;
    form._ajaxBound = true;

    const statusEl = document.getElementById('contact-form-status') || form.querySelector('.contact-form-status');
    const submitBtn = document.getElementById('contact-submit-btn') || form.querySelector('input[type="submit"], button[type="submit"]');

    form.querySelectorAll('.field').forEach(function (field) {
      field.addEventListener('input', function () {
        const col = field.closest('.form-col');
        if (col) col.classList.remove('has-error');
      });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const lang = currentLang === 'en' ? 'en' : 'pt';
      const t = FORM_MESSAGES[lang];

      const telInput = document.getElementById('form-tel') || form.querySelector('input[name="tel"]');
      if (telInput && telInput.value.trim() !== '') {
        form.reset();
        showContactStatus(statusEl, 'success', t.success);
        return;
      }

      const nameEl = document.getElementById('form-name') || form.querySelector('[name="name"]');
      const emailEl = document.getElementById('form-email') || form.querySelector('[name="email"]');
      const companyEl = document.getElementById('form-company') || form.querySelector('[name="company"]');
      const serviceEl = document.getElementById('form-service') || form.querySelector('[name="service"]');
      const messageEl = document.getElementById('form-message') || form.querySelector('[name="message"]');

      const entries = [
        { el: nameEl, key: 'name' },
        { el: emailEl, key: 'email' },
        { el: companyEl, key: 'company' },
        { el: serviceEl, key: 'service' },
        { el: messageEl, key: 'message' }
      ];

      const missing = [];
      let firstInvalid = null;

      entries.forEach(function (item) {
        if (!item.el) return;
        const col = item.el.closest('.form-col');
        if (col) col.classList.remove('has-error');
        if (item.el.hasAttribute('required') && item.el.value.trim() === '') {
          missing.push(t.fields[item.key]);
          if (col) col.classList.add('has-error');
          if (!firstInvalid) firstInvalid = item.el;
        }
      });

      const emailVal = emailEl ? emailEl.value.trim() : '';
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (missing.length > 0) {
        showContactStatus(statusEl, 'error', t.requiredError + ' <strong>' + missing.join(', ') + '</strong>.');
        focusFieldSafely(firstInvalid);
        return;
      }

      if (!emailValid) {
        const emailCol = emailEl ? emailEl.closest('.form-col') : null;
        if (emailCol) emailCol.classList.add('has-error');
        showContactStatus(statusEl, 'error', t.emailError);
        focusFieldSafely(emailEl);
        return;
      }

      const payload = {
        name: nameEl ? nameEl.value.trim() : '',
        email: emailVal,
        company: companyEl ? companyEl.value.trim() : '',
        service: serviceEl ? serviceEl.value.trim() : '',
        message: messageEl ? messageEl.value.trim() : '',
        _subject: 'Portfolio Contact - ' + (nameEl ? nameEl.value.trim() : ''),
        _template: 'table'
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitBtn.tagName === 'INPUT') submitBtn.value = t.sendingBtn;
        else submitBtn.textContent = t.sendingBtn;
      }
      showContactStatus(statusEl, 'sending', t.sendingStatus);

      try {
        const response = await fetch('https://formsubmit.co/ajax/andrecarvalho2@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json().catch(function () { return {}; });
        if (response.ok && (data.success === true || data.success === 'true')) {
          form.reset();
          form.querySelectorAll('.form-col').forEach(function (col) {
            col.classList.remove('not-empty', 'has-error');
          });
          showContactStatus(statusEl, 'success', t.success);
        } else {
          throw new Error(data.message || 'Request failed');
        }
      } catch (err) {
        const mailSubject = encodeURIComponent('Contato Portfólio — ' + payload.name);
        const mailBody = encodeURIComponent(
          'Nome: ' + payload.name + '\n' +
          'E-mail: ' + payload.email + '\n' +
          'Empresa: ' + payload.company + '\n' +
          'Serviços: ' + payload.service + '\n\n' +
          payload.message
        );
        const mailtoHref = 'mailto:andrecarvalho2@gmail.com?subject=' + mailSubject + '&body=' + mailBody;
        showContactStatus(
          statusEl,
          'error',
          t.networkError + ' <a href="' + mailtoHref + '">andrecarvalho2@gmail.com</a>.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          const doneLabel = FORM_MESSAGES[currentLang === 'en' ? 'en' : 'pt'].defaultBtn;
          if (submitBtn.tagName === 'INPUT') submitBtn.value = doneLabel;
          else submitBtn.textContent = doneLabel;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Floating Adaptive Buttons (Dual-Layer Pixel-Exact Clip Mask)
     ------------------------------------------------------------------------ */
  const DARK_BG_SELECTOR =
    '.theme-dark, .home-header, .hero-navy-section, #about-navy-theme .about-header, ' +
    '#about-navy-theme .about-image, .about-header, .about-image, .line-globe, ' +
    '.about-services, .about-standards, .footer, .footer-wrap, .work-navy-section, ' +
    '.case-hero-section, .case-section, .case-cta-section, .dark-section, ' +
    '.contact-header, .fixed-nav, .nav-container';

  const IAMIGO_CALLOUT_KEY = 'iamigo_callout_seen_v1';
  const IAMIGO_WIDGET_OPEN_KEY = 'iamigo_widget_open_v1';
  const FLOATING_STACK_IGNORE_SELECTOR =
    '.floating-iamigo-btn, .iamigo-callout, .iamigo-widget-root';

  const adaptiveButtons = [];
  let adaptiveRafId = null;
  let floatingGlobalHooksBound = false;

  let iaButtonEl = null;
  let iaCalloutEl = null;
  let iaCalloutTimerId = null;
  let iaWidgetLoadPromise = null;

  function registerAdaptiveFloatingButton(btnEl, layersEl, whiteLayerEl) {
    if (!btnEl || !layersEl || !whiteLayerEl) return;
    for (let i = 0; i < adaptiveButtons.length; i++) {
      if (adaptiveButtons[i].el === btnEl) {
        adaptiveButtons[i].layersEl = layersEl;
        adaptiveButtons[i].whiteLayerEl = whiteLayerEl;
        return;
      }
    }
    adaptiveButtons.push({
      el: btnEl,
      layersEl: layersEl,
      whiteLayerEl: whiteLayerEl,
      lastClipPath: ''
    });
  }

  function getCleanWhatsAppNumber() {
    return String(WHATSAPP_NUMBER || '').replace(/\D/g, '');
  }

  function syncWhatsAppButtonAttrs() {
    const socialLinks = document.querySelectorAll('a[data-wa-social="true"]');
    if (!socialLinks || !socialLinks.length) return;
    const t = DICT[currentLang] || DICT.pt;
    const cleanNum = getCleanWhatsAppNumber();
    const encodedMsg = cleanNum ? encodeURIComponent(t.wa_prefill) : '';
    const targetHref = cleanNum
      ? ('https://wa.me/' + cleanNum + '?text=' + encodedMsg)
      : 'contact.html#whatsapp';

    socialLinks.forEach(function (linkEl) {
      linkEl.setAttribute('aria-label', t.wa_aria);
      linkEl.setAttribute('title', t.wa_title);
      linkEl.setAttribute('href', targetHref);

      if (cleanNum) {
        linkEl.setAttribute('target', '_blank');
        linkEl.setAttribute('rel', 'noopener noreferrer');
        linkEl.removeAttribute('data-wa-pending');
      } else {
        linkEl.setAttribute('data-wa-pending', 'true');
        linkEl.removeAttribute('target');
        linkEl.removeAttribute('rel');
      }
    });
  }

  function parseRgbaColor(colorStr) {
    if (!colorStr || colorStr === 'transparent') return null;
    const match = colorStr.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
    if (!match) return null;
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] !== undefined ? Number(match[4]) : 1
    };
  }

  function relativeLuminance(r, g, b) {
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }

  function detectGradientDarkness(bgImage) {
    if (!bgImage || bgImage === 'none' || bgImage.indexOf('gradient(') === -1) {
      return null;
    }
    const regex = /rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/gi;
    let match;
    let sumLum = 0;
    let count = 0;
    while ((match = regex.exec(bgImage)) !== null) {
      const a = match[4] !== undefined ? Number(match[4]) : 1;
      if (a >= 0.45) {
        sumLum += relativeLuminance(Number(match[1]), Number(match[2]), Number(match[3]));
        count += 1;
      }
    }
    if (count === 0) return null;
    return (sumLum / count) < 0.35;
  }

  function isIgnoredStackElement(el) {
    if (!el || el.nodeType !== 1) return true;
    if (el.closest(FLOATING_STACK_IGNORE_SELECTOR)) return true;
    if (el.closest('.loading-container')) return true;
    if (el.matches('.custom-cursor, .mouse-pos-list-image, .mouse-pos-list-image-bounce, .mouse-pos-list-btn, .mouse-pos-list-span')) {
      return true;
    }
    return false;
  }

  function isViewportPointDark(vx, vy) {
    const maxX = Math.max(0, (window.innerWidth || document.documentElement.clientWidth || 1) - 1);
    const maxY = Math.max(0, (window.innerHeight || document.documentElement.clientHeight || 1) - 1);
    const cx = Math.max(0, Math.min(maxX, vx));
    const cy = Math.max(0, Math.min(maxY, vy));

    const stack = document.elementsFromPoint ? document.elementsFromPoint(cx, cy) : [];
    for (let i = 0; i < stack.length; i++) {
      const el = stack[i];
      if (isIgnoredStackElement(el)) continue;

      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) {
        continue;
      }

      const gradDark = detectGradientDarkness(cs.backgroundImage);
      if (gradDark !== null) {
        return gradDark;
      }

      const bg = parseRgbaColor(cs.backgroundColor);
      if (bg && bg.a >= 0.45) {
        return relativeLuminance(bg.r, bg.g, bg.b) < 0.35;
      }

      if (el.matches && el.matches(DARK_BG_SELECTOR)) {
        return true;
      }
    }

    return false;
  }

  function binarySearchVerticalEdge(vx, yTop, yBottom, topIsDark) {
    let lo = yTop;
    let hi = yBottom;
    for (let iter = 0; iter < 7; iter++) {
      const mid = (lo + hi) * 0.5;
      if (isViewportPointDark(vx, mid) === topIsDark) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return (lo + hi) * 0.5;
  }

  function binarySearchHorizontalEdge(vy, xLeft, xRight, leftIsDark) {
    let lo = xLeft;
    let hi = xRight;
    for (let iter = 0; iter < 7; iter++) {
      const mid = (lo + hi) * 0.5;
      if (isViewportPointDark(mid, vy) === leftIsDark) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return (lo + hi) * 0.5;
  }

  function fmtPx(val) {
    return val.toFixed(1) + 'px';
  }

  function computeAdaptiveClipPath(rect) {
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return 'inset(100% 0 0 0)';

    const sampleFracs = [0.02, 0.5, 0.98];
    let allDark = true;
    let allLight = true;

    for (let ix = 0; ix < sampleFracs.length; ix++) {
      const vx = rect.left + sampleFracs[ix] * w;
      for (let iy = 0; iy < sampleFracs.length; iy++) {
        const vy = rect.top + sampleFracs[iy] * h;
        const dark = isViewportPointDark(vx, vy);
        if (dark) allLight = false;
        else allDark = false;
      }
    }

    if (allDark) return 'inset(0px)';
    if (allLight) return 'inset(100% 0 0 0)';

    const cols = [0, 0.25, 0.5, 0.75, 1];
    const colInfo = [];
    let maxTransitions = 0;
    let hasTopDark = false;
    let hasTopLight = false;

    for (let j = 0; j < cols.length; j++) {
      const u = cols[j];
      const localX = u * w;
      const vx = rect.left + Math.min(w - 0.35, Math.max(0.35, localX));
      const steps = 8;
      const flags = [];
      for (let s = 0; s <= steps; s++) {
        const vy = rect.top + Math.min(h - 0.25, Math.max(0.25, (s / steps) * h));
        flags.push(isViewportPointDark(vx, vy));
      }

      const splits = [];
      for (let s = 0; s < steps; s++) {
        if (flags[s] !== flags[s + 1]) {
          const yA = rect.top + (s / steps) * h;
          const yB = rect.top + ((s + 1) / steps) * h;
          const exactY = binarySearchVerticalEdge(vx, yA, yB, flags[s]);
          splits.push(Math.max(0, Math.min(h, exactY - rect.top)));
        }
      }

      if (flags[0]) hasTopDark = true;
      else hasTopLight = true;

      if (splits.length > maxTransitions) maxTransitions = splits.length;
      colInfo.push({
        x: localX,
        topDark: flags[0],
        bottomDark: flags[steps],
        splits: splits
      });
    }

    // Purely vertical split (left vs right) with no vertical transitions in columns
    if (maxTransitions === 0 && hasTopDark && hasTopLight) {
      const rows = [0, 0.25, 0.5, 0.75, 1];
      const leftDark = colInfo[0].topDark;
      const edgePts = [];
      for (let r = 0; r < rows.length; r++) {
        const localY = rows[r] * h;
        const vy = rect.top + Math.min(h - 0.35, Math.max(0.35, localY));
        const exactX = binarySearchHorizontalEdge(vy, rect.left + 0.35, rect.right - 0.35, leftDark);
        edgePts.push({ x: Math.max(0, Math.min(w, exactX - rect.left)), y: localY });
      }
      if (leftDark) {
        const poly = ['0px 0px'];
        for (let i = 0; i < edgePts.length; i++) poly.push(fmtPx(edgePts[i].x) + ' ' + fmtPx(edgePts[i].y));
        poly.push('0px ' + fmtPx(h));
        return 'polygon(' + poly.join(', ') + ')';
      } else {
        const poly = [fmtPx(w) + ' 0px', fmtPx(w) + ' ' + fmtPx(h)];
        for (let i = edgePts.length - 1; i >= 0; i--) poly.push(fmtPx(edgePts[i].x) + ' ' + fmtPx(edgePts[i].y));
        return 'polygon(' + poly.join(', ') + ')';
      }
    }

    // Standard horizontal or curved section boundary (<= 1 transition per column)
    if (maxTransitions <= 1) {
      const topIsDark = colInfo.some(function (c) {
        return c.splits.length === 1 && c.topDark;
      }) || (!colInfo.some(function (c) { return c.splits.length === 1; }) && hasTopDark);

      if (topIsDark) {
        // Dark above boundary -> polygon from top edge down to splitY[j]
        const poly = ['0px 0px', fmtPx(w) + ' 0px'];
        for (let j = colInfo.length - 1; j >= 0; j--) {
          const c = colInfo[j];
          const yVal = c.splits.length === 1 ? c.splits[0] : (c.topDark ? h : 0);
          poly.push(fmtPx(c.x) + ' ' + fmtPx(yVal));
        }
        return 'polygon(' + poly.join(', ') + ')';
      } else {
        // Dark below boundary -> polygon from splitY[j] down to bottom edge
        const poly = [];
        for (let j = 0; j < colInfo.length; j++) {
          const c = colInfo[j];
          const yVal = c.splits.length === 1 ? c.splits[0] : (c.bottomDark ? 0 : h);
          poly.push(fmtPx(c.x) + ' ' + fmtPx(yVal));
        }
        poly.push(fmtPx(w) + ' ' + fmtPx(h));
        poly.push('0px ' + fmtPx(h));
        return 'polygon(' + poly.join(', ') + ')';
      }
    }

    // Band inside button (2 transitions: top & bottom of dark strip)
    const upper = [];
    const lower = [];
    for (let j = 0; j < colInfo.length; j++) {
      const c = colInfo[j];
      if (c.splits.length >= 2 && !c.topDark) {
        upper.push(fmtPx(c.x) + ' ' + fmtPx(c.splits[0]));
        lower.unshift(fmtPx(c.x) + ' ' + fmtPx(c.splits[1]));
      } else if (c.topDark && c.bottomDark) {
        upper.push(fmtPx(c.x) + ' 0px');
        lower.unshift(fmtPx(c.x) + ' ' + fmtPx(h));
      } else {
        const fallbackY = c.splits.length === 1 ? c.splits[0] : (c.topDark ? 0 : h);
        upper.push(fmtPx(c.x) + ' ' + fmtPx(fallbackY));
        lower.unshift(fmtPx(c.x) + ' ' + fmtPx(fallbackY));
      }
    }
    return 'polygon(' + upper.concat(lower).join(', ') + ')';
  }

  /* Celular: os botões flutuantes somem quando ficariam em cima de um controle importante
     (enviar do formulário, campo do chat, moldura do sandbox) ou com o teclado aberto. */
  const WA_COVER_TARGETS = '.btn-contact-send, .iamigo-composer, .csb-palco, .csb-opcao .csb-btn, .sb-stage, .gcsb-opcao .gcsb-btn';
  let floatingCoverBound = false;

  function applyCoverHideForButton(btnEl, isNarrow, aeIsInput) {
    if (!btnEl || !btnEl.isConnected) return false;
    let hide = false;
    if (isNarrow) {
      if (aeIsInput) {
        hide = true;
      } else {
        const b = btnEl.getBoundingClientRect();
        document.querySelectorAll(WA_COVER_TARGETS).forEach(function (el) {
          const r = el.getBoundingClientRect();
          if (r.height > 0 && r.bottom > b.top - 8 && r.top < b.bottom + 8) hide = true;
        });
      }
    }
    btnEl.classList.toggle('is-cover-hidden', hide);
    return hide;
  }

  function updateFloatingCover() {
    const isNarrow = Boolean(window.matchMedia && window.matchMedia('(max-width: 767px)').matches);
    const ae = document.activeElement;
    const aeIsInput = Boolean(ae && ae.matches && ae.matches('input, textarea, select'));

    const iaHidden = applyCoverHideForButton(iaButtonEl, isNarrow, aeIsInput);
    if (iaCalloutEl && iaCalloutEl.isConnected) {
      iaCalloutEl.classList.toggle('is-cover-hidden', iaHidden);
    }
  }

  if (!floatingCoverBound) {
    floatingCoverBound = true;
    window.addEventListener('scroll', updateFloatingCover, { passive: true, capture: true });
    window.addEventListener('resize', updateFloatingCover);
    document.addEventListener('focusin', updateFloatingCover);
    document.addEventListener('focusout', function () { setTimeout(updateFloatingCover, 50); });
    setInterval(updateFloatingCover, 800);
  }

  function updateAllAdaptiveButtons() {
    const navOpen = isNavOpen();

    if (iaCalloutEl && iaCalloutEl.isConnected) {
      iaCalloutEl.classList.toggle('is-nav-hidden', navOpen);
    }

    for (let i = adaptiveButtons.length - 1; i >= 0; i--) {
      const item = adaptiveButtons[i];
      if (!item.el || !item.el.isConnected || !item.layersEl || !item.whiteLayerEl) {
        adaptiveButtons.splice(i, 1);
        continue;
      }

      item.el.classList.toggle('is-nav-hidden', navOpen);
      item.el.setAttribute('aria-hidden', navOpen ? 'true' : 'false');
      item.el.tabIndex = navOpen ? -1 : 0;

      if (navOpen) continue;

      const rect = item.layersEl.getBoundingClientRect();
      const nextClip = computeAdaptiveClipPath(rect);
      if (nextClip !== item.lastClipPath) {
        item.lastClipPath = nextClip;
        item.whiteLayerEl.style.clipPath = nextClip;
        item.whiteLayerEl.style.webkitClipPath = nextClip;
      }
    }
  }

  function scheduleAdaptiveUpdate() {
    if (adaptiveRafId !== null) return;
    adaptiveRafId = requestAnimationFrame(function () {
      adaptiveRafId = null;
      updateAllAdaptiveButtons();
    });
  }

  function bindLocomotiveScrollForFloating() {
    if (typeof scroll !== 'undefined' && scroll && typeof scroll.on === 'function' && !scroll._floatingScrollBound) {
      scroll._floatingScrollBound = true;
      scroll.on('scroll', function () {
        if (adaptiveRafId !== null) {
          cancelAnimationFrame(adaptiveRafId);
          adaptiveRafId = null;
        }
        updateAllAdaptiveButtons();
      });
    }
  }

  function bindFloatingGlobalListeners() {
    if (floatingGlobalHooksBound) return;
    floatingGlobalHooksBound = true;

    window.addEventListener('scroll', scheduleAdaptiveUpdate, { passive: true });
    document.addEventListener('scroll', scheduleAdaptiveUpdate, { passive: true, capture: true });
    window.addEventListener('resize', scheduleAdaptiveUpdate, { passive: true });
    window.addEventListener('wheel', function () {
      bindLocomotiveScrollForFloating();
      scheduleAdaptiveUpdate();
    }, { passive: true });
    window.addEventListener('touchmove', function () {
      bindLocomotiveScrollForFloating();
      scheduleAdaptiveUpdate();
    }, { passive: true });

    if (typeof MutationObserver !== 'undefined' && document.body) {
      const observer = new MutationObserver(function (mutations) {
        let shouldUpdate = false;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.target && m.target.closest && m.target.closest(FLOATING_STACK_IGNORE_SELECTOR)) {
            continue;
          }
          shouldUpdate = true;
          break;
        }
        if (shouldUpdate) {
          bindLocomotiveScrollForFloating();
          scheduleAdaptiveUpdate();
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
      });
    }
  }

  window.portfolioRefreshFloatingContrast = scheduleAdaptiveUpdate;

  function initFloatingWhatsApp() {
    const existing = document.getElementById('floating-whatsapp-btn');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    syncWhatsAppButtonAttrs();
  }

  /* ------------------------------------------------------------------------
     Floating Adaptive I.Amigo Button, One-Time Callout & Lazy Widget Loader
     ------------------------------------------------------------------------ */
  function resolveAssetsBase() {
    const scripts = document.querySelectorAll('script[src]');
    for (let i = 0; i < scripts.length; i++) {
      const rawSrc = scripts[i].getAttribute('src') || '';
      if (rawSrc.indexOf('portfolio-core.js') !== -1) {
        const match = rawSrc.match(/^(.*\/)?assets\//i);
        if (match) return match[0];
      }
    }
    const path = (window.location.pathname || '').toLowerCase();
    return path.indexOf('/404') !== -1 || path.split('/').length > 2 ? '/assets/' : 'assets/';
  }

  function resolveRootBase() {
    return resolveAssetsBase().replace(/assets\/?$/i, '');
  }

  window.portfolioResolveAssetsBase = resolveAssetsBase;
  window.portfolioResolveRootBase = resolveRootBase;

  function loadStylesheetOnce(href, attrName) {
    return new Promise(function (resolve) {
      const existing = document.querySelector('link[' + attrName + ']') ||
        document.querySelector('link[href="' + href + '"]');
      if (existing) {
        resolve();
        return;
      }
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.setAttribute(attrName, 'true');
      let settled = false;
      const done = function () {
        if (settled) return;
        settled = true;
        resolve();
      };
      link.addEventListener('load', done, { once: true });
      link.addEventListener('error', done, { once: true });
      setTimeout(done, 1500);
      (document.head || document.documentElement).appendChild(link);
    });
  }

  function loadScriptOnce(src, globalName, attrName) {
    return new Promise(function (resolve, reject) {
      if (globalName && window[globalName]) {
        resolve(window[globalName]);
        return;
      }
      const existing = document.querySelector('script[' + attrName + ']') ||
        document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (globalName && window[globalName]) {
          resolve(window[globalName]);
          return;
        }
        existing.addEventListener('load', function () {
          resolve(globalName ? window[globalName] : true);
        }, { once: true });
        existing.addEventListener('error', function () {
          reject(new Error('Failed to load ' + src));
        }, { once: true });
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.setAttribute(attrName, 'true');
      script.addEventListener('load', function () {
        resolve(globalName ? window[globalName] : true);
      }, { once: true });
      script.addEventListener('error', function () {
        script.remove();
        reject(new Error('Failed to load ' + src));
      }, { once: true });
      (document.body || document.head || document.documentElement).appendChild(script);
    });
  }

  function ensureIAmigoWidgetLoaded() {
    if (window.IAmigoEngine && window.IAmigoWidget) {
      return Promise.resolve(window.IAmigoWidget);
    }
    if (iaWidgetLoadPromise) return iaWidgetLoadPromise;

    const assetsBase = resolveAssetsBase();
    iaWidgetLoadPromise = Promise.all([
      loadStylesheetOnce(assetsBase + 'css/iamigo-widget.css', 'data-iamigo-widget-css'),
      loadScriptOnce(assetsBase + 'js/iamigo-engine.js', 'IAmigoEngine', 'data-iamigo-engine-js')
    ])
      .then(function () {
        return loadScriptOnce(assetsBase + 'js/iamigo-widget.js', 'IAmigoWidget', 'data-iamigo-widget-js');
      })
      .then(function () {
        return window.IAmigoWidget || null;
      })
      .catch(function (err) {
        iaWidgetLoadPromise = null;
        throw err;
      });

    return iaWidgetLoadPromise;
  }

  function createIAmigoLayerSvgs() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const frag = document.createDocumentFragment();

    const chatSvg = document.createElementNS(svgNS, 'svg');
    chatSvg.setAttribute('viewBox', '0 0 32 32');
    chatSvg.setAttribute('aria-hidden', 'true');
    chatSvg.setAttribute('focusable', 'false');
    chatSvg.setAttribute('class', 'floating-iamigo-svg floating-iamigo-svg-chat');

    const bubble = document.createElementNS(svgNS, 'path');
    bubble.setAttribute(
      'd',
      'M16 4.75C9.79 4.75 4.75 9.28 4.75 14.88c0 2.52 1.01 4.82 2.68 6.6' +
      '-.23 1.62-.93 3.05-1.82 4.08-.21.24-.02.61.3.57 1.93-.24 3.83-.9 5.3-1.87' +
      ' 1.5.5 3.12.77 4.79.77 6.21 0 11.25-4.53 11.25-10.15S22.21 4.75 16 4.75Z'
    );
    bubble.setAttribute('fill', 'none');
    bubble.setAttribute('stroke', 'currentColor');
    bubble.setAttribute('stroke-width', '2.2');
    bubble.setAttribute('stroke-linecap', 'round');
    bubble.setAttribute('stroke-linejoin', 'round');

    const orb = document.createElementNS(svgNS, 'circle');
    orb.setAttribute('cx', '14.6');
    orb.setAttribute('cy', '15.0');
    orb.setAttribute('r', '3.1');
    orb.setAttribute('fill', 'var(--iamigo-accent)');

    const spark = document.createElementNS(svgNS, 'path');
    spark.setAttribute('d', 'M20.6 8.9 L21.25 10.65 L23.0 11.3 L21.25 11.95 L20.6 13.7 L19.95 11.95 L18.2 11.3 L19.95 10.65 Z');
    spark.setAttribute('fill', 'var(--iamigo-accent)');

    const onlineHalo = document.createElementNS(svgNS, 'circle');
    onlineHalo.setAttribute('cx', '25.2');
    onlineHalo.setAttribute('cy', '6.8');
    onlineHalo.setAttribute('r', '3.5');
    onlineHalo.setAttribute('fill', 'var(--iamigo-halo)');

    const onlineDot = document.createElementNS(svgNS, 'circle');
    onlineDot.setAttribute('cx', '25.2');
    onlineDot.setAttribute('cy', '6.8');
    onlineDot.setAttribute('r', '2.2');
    onlineDot.setAttribute('fill', '#34D399');

    chatSvg.appendChild(bubble);
    chatSvg.appendChild(orb);
    chatSvg.appendChild(spark);
    chatSvg.appendChild(onlineHalo);
    chatSvg.appendChild(onlineDot);

    const closeSvg = document.createElementNS(svgNS, 'svg');
    closeSvg.setAttribute('viewBox', '0 0 24 24');
    closeSvg.setAttribute('aria-hidden', 'true');
    closeSvg.setAttribute('focusable', 'false');
    closeSvg.setAttribute('class', 'floating-iamigo-svg floating-iamigo-svg-close');

    const closePath = document.createElementNS(svgNS, 'path');
    closePath.setAttribute('d', 'M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5');
    closePath.setAttribute('fill', 'none');
    closePath.setAttribute('stroke', 'currentColor');
    closePath.setAttribute('stroke-width', '2.2');
    closePath.setAttribute('stroke-linecap', 'round');
    closeSvg.appendChild(closePath);

    frag.appendChild(chatSvg);
    frag.appendChild(closeSvg);
    return frag;
  }

  function hasSeenIAmigoCallout() {
    try {
      if (window.localStorage && window.localStorage.getItem(IAMIGO_CALLOUT_KEY) === '1') return true;
    } catch (e) {}
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(IAMIGO_CALLOUT_KEY) === '1') return true;
    } catch (e) {}
    return false;
  }

  function markIAmigoCalloutSeen() {
    try {
      if (window.localStorage) window.localStorage.setItem(IAMIGO_CALLOUT_KEY, '1');
    } catch (e) {}
    try {
      if (window.sessionStorage) window.sessionStorage.setItem(IAMIGO_CALLOUT_KEY, '1');
    } catch (e) {}
  }

  function isIAmigoWidgetOpenState() {
    if (window.IAmigoWidget && typeof window.IAmigoWidget.isOpen === 'function') {
      return !!window.IAmigoWidget.isOpen();
    }
    try {
      return window.sessionStorage && window.sessionStorage.getItem(IAMIGO_WIDGET_OPEN_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function syncIAmigoButtonAttrs() {
    if (!iaButtonEl) return;
    const t = DICT[currentLang] || DICT.pt;
    const expanded = iaButtonEl.getAttribute('aria-expanded') === 'true';
    iaButtonEl.setAttribute('aria-label', expanded ? t.ia_fab_aria_close : t.ia_fab_aria_open);
    iaButtonEl.setAttribute('title', expanded ? t.ia_fab_aria_close : t.ia_fab_title);
  }

  function syncIAmigoCalloutText() {
    if (!iaCalloutEl) return;
    const t = DICT[currentLang] || DICT.pt;
    const textEl = iaCalloutEl.querySelector('.iamigo-callout-text');
    const closeEl = iaCalloutEl.querySelector('.iamigo-callout-close');
    if (textEl) textEl.textContent = t.ia_callout_text;
    if (closeEl) {
      closeEl.setAttribute('aria-label', t.ia_callout_close);
      closeEl.setAttribute('title', t.ia_callout_close);
    }
  }

  function dismissIAmigoCallout(markSeen) {
    if (iaCalloutTimerId !== null) {
      clearTimeout(iaCalloutTimerId);
      iaCalloutTimerId = null;
    }
    if (markSeen) {
      markIAmigoCalloutSeen();
    }
    if (!iaCalloutEl) return;
    const el = iaCalloutEl;
    iaCalloutEl = null;
    el.classList.remove('is-visible');
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 260);
  }

  function isIAmigoFloatingSuppressed() {
    const pageKey = detectPageKey();
    return pageKey === 'iamigo' || pageKey === 'ichess';
  }

  function showIAmigoCallout() {
    iaCalloutTimerId = null;
    if (hasSeenIAmigoCallout()) return;
    if (isIAmigoFloatingSuppressed()) return;
    if (isNavOpen() || isIAmigoWidgetOpenState()) return;
    if (!iaButtonEl || !iaButtonEl.isConnected || iaCalloutEl) return;

    const t = DICT[currentLang] || DICT.pt;
    const callout = document.createElement('div');
    callout.id = 'iamigo-callout';
    callout.className = 'iamigo-callout';
    callout.setAttribute('role', 'region');
    callout.setAttribute('aria-label', t.ia_fab_title);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'iamigo-callout-trigger';

    const dot = document.createElement('span');
    dot.className = 'iamigo-callout-dot';
    dot.setAttribute('aria-hidden', 'true');

    const textSpan = document.createElement('span');
    textSpan.className = 'iamigo-callout-text';
    textSpan.textContent = t.ia_callout_text;

    trigger.appendChild(dot);
    trigger.appendChild(textSpan);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'iamigo-callout-close';
    closeBtn.setAttribute('aria-label', t.ia_callout_close);
    closeBtn.setAttribute('title', t.ia_callout_close);
    closeBtn.textContent = '✕';

    trigger.addEventListener('click', function () {
      dismissIAmigoCallout(true);
      ensureIAmigoWidgetLoaded()
        .then(function (widget) {
          if (widget && typeof widget.open === 'function') {
            widget.open({ source: 'callout' });
          }
        })
        .catch(function () {});
    });

    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      dismissIAmigoCallout(true);
    });

    callout.appendChild(trigger);
    callout.appendChild(closeBtn);
    document.body.appendChild(callout);
    iaCalloutEl = callout;

    markIAmigoCalloutSeen();
    requestAnimationFrame(function () {
      if (iaCalloutEl === callout) {
        callout.classList.add('is-visible');
      }
    });
  }

  function scheduleIAmigoCallout() {
    if (iaCalloutTimerId !== null || iaCalloutEl || hasSeenIAmigoCallout()) return;
    if (isIAmigoFloatingSuppressed() || isIAmigoWidgetOpenState()) return;

    const armTimer = function () {
      if (iaCalloutTimerId !== null || hasSeenIAmigoCallout()) return;
      iaCalloutTimerId = setTimeout(showIAmigoCallout, 3800);
    };

    if (document.readyState === 'complete') {
      armTimer();
    } else {
      window.addEventListener('load', armTimer, { once: true });
    }
  }

  function initFloatingIAmigo() {
    if (isIAmigoFloatingSuppressed()) {
      dismissIAmigoCallout(false);
      const existingFloating = document.getElementById('floating-iamigo-btn');
      if (existingFloating && existingFloating.parentNode) {
        existingFloating.parentNode.removeChild(existingFloating);
      }
      if (iaButtonEl && iaButtonEl.parentNode) {
        iaButtonEl.parentNode.removeChild(iaButtonEl);
      }
      iaButtonEl = null;
      if (window.IAmigoWidget && typeof window.IAmigoWidget.close === 'function') {
        window.IAmigoWidget.close({ silent: true, preserveSessionFlag: true });
      }
      return;
    }

    const existing = document.getElementById('floating-iamigo-btn');
    if (existing) {
      iaButtonEl = existing;
      const existingLayers = existing.querySelector('.floating-iamigo-layers');
      const existingWhite = existing.querySelector('.floating-iamigo-layer-white');
      registerAdaptiveFloatingButton(existing, existingLayers, existingWhite);
      syncIAmigoButtonAttrs();
      bindFloatingGlobalListeners();
      bindLocomotiveScrollForFloating();
      scheduleAdaptiveUpdate();
      if (isIAmigoWidgetOpenState()) {
        ensureIAmigoWidgetLoaded()
          .then(function (widget) {
            if (widget && !isIAmigoFloatingSuppressed()) widget.open({ restore: true });
          })
          .catch(function () {});
      } else {
        scheduleIAmigoCallout();
      }
      return;
    }

    if (!document.body) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'floating-iamigo-btn';
    btn.className = 'floating-iamigo-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'iamigo-widget-dialog');

    const layers = document.createElement('span');
    layers.className = 'floating-iamigo-layers';
    layers.setAttribute('aria-hidden', 'true');

    const navyLayer = document.createElement('span');
    navyLayer.className = 'floating-iamigo-layer floating-iamigo-layer-navy';
    navyLayer.appendChild(createIAmigoLayerSvgs());

    const whiteLayer = document.createElement('span');
    whiteLayer.className = 'floating-iamigo-layer floating-iamigo-layer-white';
    whiteLayer.appendChild(createIAmigoLayerSvgs());

    layers.appendChild(navyLayer);
    layers.appendChild(whiteLayer);
    btn.appendChild(layers);
    document.body.appendChild(btn);

    const preload = function () {
      ensureIAmigoWidgetLoaded().catch(function () {});
    };
    btn.addEventListener('pointerenter', preload, { once: true });
    btn.addEventListener('focus', preload, { once: true });
    btn.addEventListener('click', function () {
      dismissIAmigoCallout(true);
      ensureIAmigoWidgetLoaded()
        .then(function (widget) {
          if (widget && typeof widget.toggle === 'function') {
            widget.toggle({ source: 'fab' });
          }
        })
        .catch(function () {});
    });

    btn.addEventListener('mouseenter', scheduleAdaptiveUpdate);
    btn.addEventListener('mouseleave', scheduleAdaptiveUpdate);
    btn.addEventListener('transitionend', scheduleAdaptiveUpdate);

    iaButtonEl = btn;
    registerAdaptiveFloatingButton(btn, layers, whiteLayer);

    syncIAmigoButtonAttrs();
    bindFloatingGlobalListeners();
    bindLocomotiveScrollForFloating();
    updateAllAdaptiveButtons();

    if (isIAmigoWidgetOpenState()) {
      ensureIAmigoWidgetLoaded()
        .then(function (widget) {
          if (widget && !isIAmigoFloatingSuppressed()) {
            widget.open({ restore: true });
          }
        })
        .catch(function () {});
    } else {
      scheduleIAmigoCallout();
    }
  }

  /* ------------------------------------------------------------------------
     Bootstrap & Global Event Hooks
     ------------------------------------------------------------------------ */
  function bootstrap() {
    initLang();
    startBrazilClock();
    initAllFluidSpheres();
    initContactAjaxForm();
    initFloatingWhatsApp();
    initFloatingIAmigo();
  }

  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (link) {
      syncLoadingWordForHref(link.getAttribute('href'));
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

  window.addEventListener('load', function () {
    bootstrap();
    schedulePreloaderFallback();
    setTimeout(ensureScrollActive, 600);
    setTimeout(ensureScrollActive, 1500);
    setTimeout(ensureScrollActive, 3000);
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      ensureScrollActive();
    }
  });

  let lastWheelRescue = 0;
  window.addEventListener('wheel', function () {
    if (isNavOpen()) return;
    const now = Date.now();
    if (now - lastWheelRescue > 600) {
      lastWheelRescue = now;
      if (typeof scroll !== 'undefined' && scroll && scroll.isStopped) {
        if (typeof scroll.start === 'function') scroll.start();
        if (typeof scroll.update === 'function') scroll.update();
      }
    }
  }, { passive: true });

  if (typeof barba !== 'undefined') {
    try {
      barba.hooks.afterEnter(function () {
        bootstrap();
      });
      barba.hooks.beforeLeave(function (data) {
        if (data && data.next && data.next.url) {
          syncLoadingWordForHref(data.next.url.path || data.next.url.href);
        }
      });
    } catch (e) {}
  }
})();
