/* ==========================================================================
   Sistema de Gestão de Compras — sandbox (demonstração automática + modo Concierge em 7 passos)
   Só é baixado quando o visitante escolhe um cartão da tela de escolha (compras-escolha.js).
   Mesmo padrão do sandbox do Cassiano: barra "Passo X de 7", balão com seta dentro do palco,
   destaque amarelo no alvo, "Me guie" e comemorações. Dados 100% fictícios, nada ligado a sistema real.
   A página só rola como consequência de um clique do visitante (nunca durante a demonstração automática).
   ========================================================================== */
(function () {
  'use strict';

  if (window.ComprasSandbox) return;

  var rootEl = null;
  var lang = 'pt';
  var reduzido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var autoPlayTimer = null;
  var autoPlayCursorTimer = null;
  var autoPlayRippleTimer = null;
  var pulseItemTimer = null;
  var pulsedItemId = null;
  var lastCursorPos = null;
  var lastRenderedScreen = null;
  var visObserver = null;
  var festaTimer = null;
  var resetTimer = null;
  var rafBalao = null;
  var rafLoco = null;
  var acaoDoVisitante = false;   // true enquanto um clique/envio do visitante está sendo tratado
  var jumping = false;           // true durante "Voltar um passo" (sem comemorações)
  var ultimoAlvo = null;         // chave do alvo do último render (para saber se mudou)
  var estadoGuardado = null;     // progresso do Concierge guardado enquanto a demo automática roda

  /* ------------------------------------------------------------------------
     Textos do sandbox (PT|EN). Os textos da página ficam em i18n-gestao-de-compras.js.
     ------------------------------------------------------------------------ */
  var I18N = {
    pt: {
      // Moldura, barra de passos e guia
      role_admin: 'Painel do Concierge (/admin)',
      role_cook: 'Celular da cozinheira (/e/MIR-204)',
      order_word: 'Pedido',
      step_word: 'Passo',
      of_word: 'de',
      done_word: 'concluídos',
      scene_word: 'Cena',
      paused_word: 'pausada',
      cycle_done: 'Ciclo completo',
      cycle_done_sub: 'Explore à vontade ou saia da demonstração.',
      steps: ['Entrar', 'Criar estadia', 'Abrir o cardápio (link)', 'Montar o pedido', 'Aprovar e enviar', 'Lançar a nota', 'Fechar e ver a planilha'],
      progress_aria: 'Progresso da demonstração',
      btn_exit: 'Sair da demonstração',
      btn_exit_auto: 'Sair',
      btn_back_step: '← Voltar um passo',
      btn_pause: 'Pausar',
      btn_resume: 'Retomar',
      btn_reset: 'Restaurar dados',
      btn_reset_confirm: 'Toque de novo para confirmar',
      reset_done: 'Dados de demonstração restaurados.',
      btn_watch_auto: 'Ver demonstração automática',
      stage_label: 'Demonstração do Sistema de Gestão de Compras (dados fictícios)',
      required_word: 'obrigatório',

      // App UI Common
      app_brand: 'Trancoso Concierge',
      app_sub: 'Gestão de Compras & Estadias',
      btn_logout: 'Sair',
      btn_back_admin: 'Voltar ao /admin',
      guests_word: 'hóspedes',
      days_word: 'dias',
      items_word: 'itens',
      item_word: 'item',
      units_word: 'unid.',

      // Step 1: Login
      login_title: 'Acesso da Equipe',
      login_sub: 'Entre no painel operacional com um perfil de demonstração.',
      login_profiles_lbl: 'Perfis Cadastrados (Demo)',
      login_user_lbl: 'Usuário ou E-mail',
      login_pass_lbl: 'Senha',
      login_remember: 'Salvar acesso neste dispositivo',
      login_btn: 'Entrar no Painel',
      role_concierge: 'Concierge',
      role_supervisor: 'Supervisora de Estadias',

      // Step 2 & 3: Stays
      tab_stays: 'Estadias',
      tab_orders: 'Todos os Pedidos',
      filter_active: 'Ativas',
      filter_done: 'Finalizadas',
      filter_archived: 'Arquivadas',
      btn_new_stay: '+ Nova Estadia',
      new_stay_title: 'Cadastrar Nova Estadia',
      field_house: 'Nome da Casa *',
      field_checkin: 'Check-in *',
      field_checkout: 'Check-out *',
      field_guests: 'Nº de Hóspedes *',
      field_responsible: 'Responsável (Equipe) *',
      field_holder: 'Titular da Hospedagem *',
      field_notes: 'Observações do Concierge',
      btn_save_stay: 'Salvar Estadia',
      stay_status_active: 'Ativa',
      cook_link_label: 'Link da Cozinheira:',
      btn_copy_link: 'Copiar Link',
      btn_whatsapp_invite: 'WhatsApp',
      btn_open_menu: 'Acessar Cardápio (Link da Cozinheira)',
      toast_stay_saved: 'Estadia criada! Link exclusivo enviado no WhatsApp — abre no celular sem baixar app e sem senha.',
      toast_link_copied: 'Link /e/MIR-204 copiado para a área de transferência!',
      toast_wa_invite: 'Mensagem de convite enviada para Chef Camila — acesso sem senha pelo celular.',

      // Step 4: Cook Menu
      menu_welcome: 'Acesso sem login liberado para',
      menu_catalog_meta: '172 itens no catálogo completo • Amostra interativa por setor',
      kits_label: 'Kits Prontos (calculados para',
      kit_applied_tag: 'aplicado',
      btn_similar_yes: 'Aceita similar: Sim',
      btn_similar_no: 'Aceita similar: Não',
      summary_selected: 'no carrinho',
      summary_est: 'Estimativa base:',
      btn_send_order: 'Fechar / Enviar Pedido',
      toast_kit_added: 'Kit aplicado proporcionalmente para 8 hóspedes e 4 dias!',
      toast_order_sent: 'Pedido #{n} registrado! Encaminhado para aprovação do Concierge.',

      // Step 5a: Order list
      orders_queue_title: 'Fila de Pedidos das Casas',
      status_pending: '⏳ Em Aprovação',
      status_suppliers: '📲 Enviar Fornecedores',
      status_prep: '🚚 Preparação & Entrega',
      status_finalized: '✅ Finalizado',
      btn_open_order: 'Abrir Pedido #{n}',
      btn_back_list: '← Voltar à fila',

      // Step 5b: Suppliers tab (new!)
      btn_approve_send: 'Aprovar & Enviar p/ Fornecedores',
      btn_whatsapp_preview: 'Ver Disparo WhatsApp',
      sup_tab_label: 'Itens por Fornecedor',
      sup_grouped_badge: '{n} fornecedores agrupados',
      wa_preview_label: 'Prévia da mensagem WhatsApp:',
      toast_approved: 'Pedido aprovado! Listas formatadas para {n} fornecedores no WhatsApp.',

      // Step 6 & 7: Order detail tabs
      phase_1: '1. Em Aprovação',
      phase_2: '2. Fornecedores',
      phase_3: '3. Preparação & NF-e',
      phase_4: '4. Finalizado',
      dtab_items: 'Pedido de Compras',
      dtab_notes: 'Comprovantes & Notas',
      dtab_audit: 'Hospedagem & Auditoria',
      fin_total_notes: 'Total das Notas',
      fin_paid_guest: 'Pago pelo Hóspede',
      fin_paid_concierge: 'Pago p/ Outra Pessoa (Concierge)',
      checklist_title: 'Conferência de Itens do Pedido',
      nfe_form_title: 'Gerenciar Notas das Compras & Pagamentos',
      field_supplier: 'Fornecedor',
      field_nfe_val: 'Valor da Nota (R$)',
      field_nfe_date: 'Data do Comprovante',
      field_payer: 'Quem pagou?',
      payer_guest: 'Hóspede (Adiantamento)',
      payer_concierge: 'Outra Pessoa / Concierge',
      btn_attach_nfe: 'Anexar NF-e / Comprovante Demo & Registrar',
      nfe_mock_badge: 'NF-e Anexada (Armazenamento Privado)',
      nfe_mock_key: 'Comprovante salvo com segurança, separando o que foi pago pelo Hóspede e pela Paralelo 17',
      btn_close_order: 'Fechar / Finalizar Pedido',
      xlsx_ready_title: 'Planilha .xlsx pronta para prestação de contas',
      xlsx_ready_sub: 'Aba Geral + abas coloridas por fornecedor prontas para prestação de contas.',
      btn_download_xlsx: 'Baixar Resumo Demo (.csv)',
      btn_preview_sheet: 'Visualizar Planilha Gerada',
      sheet_modal_title: 'pedido-MIR-204-concierge.xlsx',
      sheet_tab_general: 'Geral',
      sheet_col_sup: 'Fornecedor',
      sheet_col_item: 'Item',
      sheet_col_qty: 'Qtd',
      sheet_col_unit: 'Unid.',
      sheet_col_est: 'Estimativa (R$)',
      sheet_col_note: 'Similar / Pagador',
      sheet_row_total_est: 'Total Estimado do Pedido',
      sheet_row_total_notes: 'Total das Notas Lançadas',
      sheet_row_paid_guest: 'Pago pelo Hóspede',
      sheet_row_paid_concierge: 'Pago p/ Outra Pessoa (Concierge)',
      sheet_close_btn: 'Fechar',
      carbonara_mission_title: '🍝 Missão da Chef Camila: Macarrão à Carbonara',
      carbonara_ingredients_word: 'ingredientes',
      carbonara_mission_hint: 'Clique em um ingrediente faltante para pular direto ao setor dele:',
      carbonara_mission_ready: '5/5 ingredientes no carrinho! Pode enviar o pedido para o Concierge.',
      audit_title: 'Trilha de Auditoria (America/Bahia)',
      toast_nfe_added: 'Comprovante salvo com segurança, separando o que foi pago pelo Hóspede e pela Paralelo 17.',
      toast_order_closed: 'Pedido #{n} finalizado! Planilha pronta para prestação de contas liberada.',

      // Balões do guia (textos fixos com <strong>; nenhum dado digitado entra aqui)
      g_ok: 'Entendi',
      g_skip: 'Pular guia',
      g_help: 'Me guie',
      g_help_aria: 'Me guie: mostrar o próximo passo da demonstração',
      g_close: 'Fechar',
      g_go_step: 'Ir para o passo {n}',
      g_back_to_step: 'Voltar ao passo {n}',
      g_other_screen: 'Este passo continua em outra tela do sistema.',
      g_done: 'Você já fez o ciclo completo. Explore à vontade, use <strong>Restaurar dados</strong> para recomeçar ou veja a <strong>demonstração automática</strong>.',
      g_steps: {
        '1': 'Você é a equipe do Concierge. Usuário e senha de demonstração já vêm preenchidos: clique em <strong>Entrar no Painel</strong>.',
        '2': 'O formulário já vem com um <strong>exemplo preenchido</strong> e os campos obrigatórios marcados. Mude o que quiser e clique em <strong>Salvar Estadia</strong>.',
        '3': 'A estadia gerou um link exclusivo da cozinheira, que abre no celular sem senha. Clique em <strong>Acessar Cardápio</strong>.',
        '4a': 'Agora você é a Chef Camila, no celular. Toque em <strong>+</strong> para pôr o Macarrão no pedido.',
        '5a': 'De volta ao painel: o pedido chegou na fila. Clique em <strong>Abrir Pedido #{n}</strong>.',
        '5b': 'Os itens já vêm separados por fornecedor, com a mensagem pronta para o WhatsApp. Clique em <strong>Aprovar &amp; Enviar</strong>.',
        '6': 'Na entrega, lance a nota: os campos já vêm preenchidos. Escolha <strong>quem pagou</strong> e clique em <strong>Anexar NF-e</strong>.',
        '7': 'Nota lançada e totais conferidos. Clique em <strong>Fechar / Finalizar Pedido</strong>.',
        '7done': 'Pedido finalizado. Clique em <strong>Visualizar Planilha Gerada</strong> para ver o .xlsx que o sistema monta.'
      },
      g_4b_partial: 'Carbonara: <strong>{n}/5</strong> ingredientes. Use os atalhos da missão para trocar de setor ou toque em <strong>Fechar / Enviar Pedido</strong>.',
      g_4b_full: 'Os 5 ingredientes estão no carrinho. Toque em <strong>Fechar / Enviar Pedido</strong>.',
      festa: {
        '2': 'Estadia criada! O link exclusivo da cozinheira já existe.',
        '4': 'Pedido enviado! Ele já chegou na fila do Concierge.',
        '5': 'Pedido aprovado! As listas saíram separadas por fornecedor.',
        '7': 'Ciclo completo! Você fez o que o Concierge faz em cada estadia.'
      },
      festa_restart: 'Recomeçar',


      // Auto-Play Storytelling Scenes (explanatory business copy, zero imperatives)
      auto_ns_scenes: [
        {
          title: '1. Acesso da Equipe (/admin)',
          desc: 'O Concierge entra no painel da Paralelo 17 para organizar todas as compras das casas da temporada em um só lugar.',
          mb: '👔 Entrando como Concierge...'
        },
        {
          title: '2. Cadastro da Estadia',
          desc: 'Em segundos, registra a Casa Mirante (8 hóspedes, 4 dias). Os kits do sistema já escalam as quantidades automaticamente.',
          mb: '🏡 Registrando Casa Mirante (8 hósp.)'
        },
        {
          title: '3. Link Único sem Senha',
          desc: 'Zero atrito: o link /e/MIR-204 vai direto no WhatsApp. A cozinheira abre no celular sem baixar app e sem senha.',
          mb: '📱 Abrindo link sem senha (/e/MIR-204)'
        },
        {
          title: '4. Cardápio da Cozinheira — Mercado',
          desc: 'No celular da Chef Camila, começamos pelo setor Mercado adicionando Macarrão Espaguete para o jantar Carbonara.',
          mb: '🍝 Adicionando Macarrão (Mercado)'
        },
        {
          title: '4. Cardápio — Ingredientes do Mercado',
          desc: 'Com um toque, a Bandeja de Ovos entra no pedido com estimativa em tempo real e opção de aceitar similar.',
          mb: '🥚 +1 Bandeja de Ovos no carrinho'
        },
        {
          title: '4. Cardápio — Fechando o Setor Mercado',
          desc: 'Pimenta-do-Reino adicionada! Todos os itens secos do Carbonara já estão separados para o primeiro fornecedor.',
          mb: '🌶️ +1 Pimenta-do-Reino (3/5 itens)'
        },
        {
          title: '4. Trocando de Fornecedor — Açougue',
          desc: 'Sem listas soltas no WhatsApp: na mesma tela, a cozinheira navega para o setor Açougue para incluir as carnes.',
          mb: '🥩 Indo para o setor Açougue...'
        },
        {
          title: '4. Cardápio — Açougue (Bacon)',
          desc: 'Bacon em Cubos Defumado adicionado (1 kg). O sistema calcula o subtotal e já vincula o item ao fornecedor certo.',
          mb: '🥓 +1 kg Bacon (4/5 Carbonara)'
        },
        {
          title: '4. Trocando de Fornecedor — Frios & Laticínios',
          desc: 'Agora vamos ao setor Frios & Laticínios para completar o último ingrediente do Macarrão à Carbonara.',
          mb: '🧀 Indo para Frios & Laticínios...'
        },
        {
          title: '4. Cardápio — Parmesão (5/5 Completo!)',
          desc: 'Queijo Parmesão adicionado! Os 5 ingredientes de 3 setores diferentes foram reunidos em um único pedido.',
          mb: '🧀 +0,5 kg Parmesão — 5/5 completo!'
        },
        {
          title: '4. Envio Instantâneo ao Concierge',
          desc: 'Pedido fechado no celular da Chef Camila e enviado em tempo real para a fila de aprovação da equipe Paralelo 17.',
          mb: '📩 Enviando Pedido #1 para a equipe...'
        },
        {
          title: '5. Fila de Pedidos no Painel (/admin)',
          desc: 'De volta ao painel do Concierge, o Pedido #1 da Casa Mirante já aparece com itens, valor estimado e horário.',
          mb: '📋 Abrindo Pedido #1 na fila...'
        },
        {
          title: '5. Mágica dos 3 Fornecedores + WhatsApp',
          desc: 'Veja a mágica: o pedido já chega separado para 3 fornecedores (Mercado, Açougue, Frios) e pronto para envio no WhatsApp!',
          mb: '📲 3 fornecedores no WhatsApp!'
        },
        {
          title: '6. Comprovantes, NF-e e Quem Pagou',
          desc: 'Na entrega, a equipe confere o checklist, salva a NF-e no storage privado e separa o que foi pago pelo Hóspede vs. Concierge.',
          mb: '🧾 Lançando NF-e por pagador...'
        },
        {
          title: '7. Conciliação & Fechamento do Ciclo',
          desc: 'Com a nota lançada e os totais batidos, o Concierge encerra o pedido gravando a trilha de auditoria e gerando o Excel.',
          mb: '✅ Finalizando Pedido #1...'
        },
        {
          title: '7. Tudo Fechado! Planilha Pronta',
          desc: 'Pedido Finalizado! O sistema libera a planilha .xlsx com Aba Geral + abas coloridas por fornecedor. Vamos vê-la por dentro.',
          mb: '📊 Abrindo prévia do Excel .xlsx...'
        },
        {
          title: '7. Planilha Consolidada (ExcelJS)',
          desc: 'Tudo pronto para prestação de contas: itens, fórmulas =SUM(), totais das notas e saldo por pagador em segundos!',
          mb: '📊 Conferindo planilha final...'
        }
      ]
    },
    en: {
      // Frame, step bar and guide
      role_admin: 'Concierge panel (/admin)',
      role_cook: 'Cook’s phone (/e/MIR-204)',
      order_word: 'Order',
      step_word: 'Step',
      of_word: 'of',
      done_word: 'completed',
      scene_word: 'Scene',
      paused_word: 'paused',
      cycle_done: 'Full cycle done',
      cycle_done_sub: 'Explore freely or leave the demo.',
      steps: ['Sign in', 'Create the stay', 'Open the menu (link)', 'Build the order', 'Approve and send', 'Log the invoice', 'Close and see the spreadsheet'],
      progress_aria: 'Demo progress',
      btn_exit: 'Leave the demo',
      btn_exit_auto: 'Leave',
      btn_back_step: '← Back one step',
      btn_pause: 'Pause',
      btn_resume: 'Resume',
      btn_reset: 'Reset data',
      btn_reset_confirm: 'Tap again to confirm',
      reset_done: 'Demo data restored.',
      btn_watch_auto: 'Watch the automatic demo',
      stage_label: 'Purchasing Management System demo (mock data)',
      required_word: 'required',

      // App UI Common
      app_brand: 'Trancoso Concierge',
      app_sub: 'Purchasing & Stay Operations',
      btn_logout: 'Sign out',
      btn_back_admin: 'Back to /admin',
      guests_word: 'guests',
      days_word: 'days',
      items_word: 'items',
      item_word: 'item',
      units_word: 'units',

      // Step 1: Login
      login_title: 'Team Access',
      login_sub: 'Sign in to the operations dashboard using a demo profile.',
      login_profiles_lbl: 'Registered Profiles (Demo)',
      login_user_lbl: 'Username or Email',
      login_pass_lbl: 'Password',
      login_remember: 'Keep signed in on this device',
      login_btn: 'Enter Dashboard',
      role_concierge: 'Concierge',
      role_supervisor: 'Stay Supervisor',

      // Step 2 & 3: Stays
      tab_stays: 'Stays',
      tab_orders: 'All Orders',
      filter_active: 'Active',
      filter_done: 'Completed',
      filter_archived: 'Archived',
      btn_new_stay: '+ New Stay',
      new_stay_title: 'Create New Stay',
      field_house: 'House Name *',
      field_checkin: 'Check-in *',
      field_checkout: 'Check-out *',
      field_guests: 'Guests *',
      field_responsible: 'Owner (Team) *',
      field_holder: 'Primary Guest *',
      field_notes: 'Concierge Notes',
      btn_save_stay: 'Save Stay',
      stay_status_active: 'Active',
      cook_link_label: 'Cook Link:',
      btn_copy_link: 'Copy Link',
      btn_whatsapp_invite: 'WhatsApp',
      btn_open_menu: 'Open Menu (Cook Link)',
      toast_stay_saved: 'Stay created! Exclusive link sent via WhatsApp — opens on mobile with no app download or password.',
      toast_link_copied: 'Link /e/MIR-204 copied to clipboard!',
      toast_wa_invite: 'WhatsApp invite sent to Chef Camila — passwordless mobile access.',

      // Step 4: Cook Menu
      menu_welcome: 'No-login access active for',
      menu_catalog_meta: '172 items in full catalog • Interactive sample by supplier',
      kits_label: 'Ready Kits (scaled for',
      kit_applied_tag: 'applied',
      btn_similar_yes: 'Accept substitute: Yes',
      btn_similar_no: 'Accept substitute: No',
      summary_selected: 'in cart',
      summary_est: 'Est. base:',
      btn_send_order: 'Close / Send Order',
      toast_kit_added: 'Kit scaled for 8 guests & 4 days added to cart!',
      toast_order_sent: 'Order #{n} registered! Routed to Concierge approval queue.',

      // Step 5a: Order list
      orders_queue_title: 'House Orders Queue',
      status_pending: '⏳ Pending Approval',
      status_suppliers: '📲 Send to Suppliers',
      status_prep: '🚚 Prep & Delivery',
      status_finalized: '✅ Finalized',
      btn_open_order: 'Open Order #{n}',
      btn_back_list: '← Back to queue',

      // Step 5b: Suppliers tab (new!)
      btn_approve_send: 'Approve & Dispatch to Suppliers',
      btn_whatsapp_preview: 'WhatsApp Preview',
      sup_tab_label: 'Items by Supplier',
      sup_grouped_badge: '{n} suppliers grouped',
      wa_preview_label: 'WhatsApp message preview:',
      toast_approved: 'Order approved! Formatted lists ready for {n} suppliers on WhatsApp.',

      // Step 6 & 7: Order detail tabs
      phase_1: '1. Approval',
      phase_2: '2. Suppliers',
      phase_3: '3. Prep & Invoices',
      phase_4: '4. Finalized',
      dtab_items: 'Purchase Order',
      dtab_notes: 'Receipts & Invoices',
      dtab_audit: 'Stay & Audit Trail',
      fin_total_notes: 'Total Invoices',
      fin_paid_guest: 'Paid by Guest',
      fin_paid_concierge: 'Paid by Other / Concierge',
      checklist_title: 'Item Verification Checklist',
      nfe_form_title: 'Manage Purchase Invoices & Payments',
      field_supplier: 'Supplier',
      field_nfe_val: 'Invoice Amount (BRL)',
      field_nfe_date: 'Receipt Date',
      field_payer: 'Who paid?',
      payer_guest: 'Guest (Advance)',
      payer_concierge: 'Other / Concierge',
      btn_attach_nfe: 'Attach Mock Receipt / Invoice & Save',
      nfe_mock_badge: 'Invoice Attached (Private Storage)',
      nfe_mock_key: 'Receipt stored securely, tracking what was paid by the Guest vs. Paralelo 17',
      btn_close_order: 'Close / Finalize Order',
      xlsx_ready_title: 'Spreadsheet .xlsx ready for accounting',
      xlsx_ready_sub: 'General summary tab + color-coded supplier tabs ready for settlement.',
      btn_download_xlsx: 'Download Demo Summary (.csv)',
      btn_preview_sheet: 'Preview Generated Sheet',
      sheet_modal_title: 'order-MIR-204-concierge.xlsx',
      sheet_tab_general: 'General',
      sheet_col_sup: 'Supplier',
      sheet_col_item: 'Item',
      sheet_col_qty: 'Qty',
      sheet_col_unit: 'Unit',
      sheet_col_est: 'Est. (BRL)',
      sheet_col_note: 'Subst. / Payer',
      sheet_row_total_est: 'Estimated Order Total',
      sheet_row_total_notes: 'Total Logged Invoices',
      sheet_row_paid_guest: 'Paid by Guest',
      sheet_row_paid_concierge: 'Paid by Other / Concierge',
      sheet_close_btn: 'Close',
      carbonara_mission_title: '🍝 Chef Camila’s Mission: Pasta Carbonara',
      carbonara_ingredients_word: 'ingredients',
      carbonara_mission_hint: 'Click any missing ingredient to jump straight to its supplier:',
      carbonara_mission_ready: '5/5 ingredients in cart! Ready to send the order to the Concierge.',
      audit_title: 'Audit Trail (America/Bahia)',
      toast_nfe_added: 'Receipt stored securely, tracking what was paid by the Guest vs. Paralelo 17.',
      toast_order_closed: 'Order #{n} finalized! Spreadsheet ready for accounting unlocked.',

      // Guide balloons (fixed copy with <strong>; no typed data goes in here)
      g_ok: 'Got it',
      g_skip: 'Skip guide',
      g_help: 'Guide me',
      g_help_aria: 'Guide me: show the next step of the demo',
      g_close: 'Close',
      g_go_step: 'Go to step {n}',
      g_back_to_step: 'Back to step {n}',
      g_other_screen: 'This step continues on another screen of the system.',
      g_done: 'You have done the full cycle. Explore freely, use <strong>Reset data</strong> to start over or watch the <strong>automatic demo</strong>.',
      g_steps: {
        '1': 'You are the Concierge team. The demo username and password are already filled in: click <strong>Enter Dashboard</strong>.',
        '2': 'The form comes with a <strong>pre-filled example</strong> and the required fields marked. Change anything you like and click <strong>Save Stay</strong>.',
        '3': 'The stay generated the cook’s exclusive link, which opens on a phone with no password. Click <strong>Open Menu</strong>.',
        '4a': 'Now you are Chef Camila, on her phone. Tap <strong>+</strong> to add the Spaghetti to the order.',
        '5a': 'Back in the dashboard: the order arrived in the queue. Click <strong>Open Order #{n}</strong>.',
        '5b': 'Items already come split by supplier, with the WhatsApp message ready. Click <strong>Approve &amp; Dispatch</strong>.',
        '6': 'On delivery, log the invoice: the fields are pre-filled. Choose <strong>who paid</strong> and click <strong>Attach Mock Receipt</strong>.',
        '7': 'Invoice logged and totals checked. Click <strong>Close / Finalize Order</strong>.',
        '7done': 'Order finalized. Click <strong>Preview Generated Sheet</strong> to see the .xlsx the system builds.'
      },
      g_4b_partial: 'Carbonara: <strong>{n}/5</strong> ingredients. Use the mission shortcuts to switch suppliers or tap <strong>Close / Send Order</strong>.',
      g_4b_full: 'All 5 ingredients are in the cart. Tap <strong>Close / Send Order</strong>.',
      festa: {
        '2': 'Stay created! The cook’s exclusive link already exists.',
        '4': 'Order sent! It is already in the Concierge queue.',
        '5': 'Order approved! The lists went out split by supplier.',
        '7': 'Full cycle done! You did what the Concierge does for every stay.'
      },
      festa_restart: 'Start over',


      // Auto-Play Storytelling Scenes (explanatory business copy, zero imperatives)
      auto_ns_scenes: [
        {
          title: '1. Team Access (/admin)',
          desc: 'The Concierge signs into the Paralelo 17 dashboard to coordinate every vacation home\u2019s grocery run in one place.',
          mb: '👔 Signing in as Concierge...'
        },
        {
          title: '2. Stay Setup in Seconds',
          desc: 'Casa Mirante is registered (8 guests, 4 days). Ready-made kits automatically scale quantities to match the stay.',
          mb: '🏡 Creating Casa Mirante (8 guests)'
        },
        {
          title: '3. Zero-Login Cook Link',
          desc: 'No friction: the unique /e/MIR-204 link goes via WhatsApp. The house cook opens it on mobile with no app or password.',
          mb: '📱 Opening cook\u2019s link (/e/MIR-204)'
        },
        {
          title: '4. Cook\u2019s Menu — Market',
          desc: 'On Chef Camila\u2019s phone, she starts in the Market tab adding Grano Duro Spaghetti for Pasta Carbonara.',
          mb: '🍝 Adding Spaghetti (Market)'
        },
        {
          title: '4. Cook\u2019s Menu — Market Pantry',
          desc: 'With one tap, a Tray of Eggs joins the cart with live cost estimation and substitute preferences.',
          mb: '🥚 +1 Tray of Eggs added'
        },
        {
          title: '4. Cook\u2019s Menu — Completing Market',
          desc: 'Black Peppercorns added! All dry pantry items for the Carbonara are already grouped for the first supplier.',
          mb: '🌶️ +1 Black Pepper (3/5 items)'
        },
        {
          title: '4. Switching Supplier — Butcher',
          desc: 'No scattered WhatsApp voice notes: in the same view, the cook switches to Butcher to pick meats.',
          mb: '🥩 Switching to Butcher tab...'
        },
        {
          title: '4. Cook\u2019s Menu — Butcher (Bacon)',
          desc: 'Smoked Diced Bacon added (1 kg). Totals update live and the item is tagged to the Butcher partner.',
          mb: '🥓 +1 kg Bacon (4/5 Carbonara)'
        },
        {
          title: '4. Switching Supplier — Deli & Dairy',
          desc: 'Now switching to Deli & Dairy for the final ingredient of Chef Camila\u2019s Carbonara.',
          mb: '🧀 Switching to Deli & Dairy...'
        },
        {
          title: '4. Cook\u2019s Menu — Parmesan (5/5 Ready!)',
          desc: 'Parmesan Cheese added! All 5 ingredients across 3 suppliers are combined into one organized order.',
          mb: '🧀 +0.5 kg Parmesan — 5/5 complete!'
        },
        {
          title: '4. Instant Dispatch to Concierge',
          desc: 'Submitted straight from Chef Camila\u2019s phone and routed in real time to the Paralelo 17 approval queue.',
          mb: '📩 Sending Order #1 to team...'
        },
        {
          title: '5. Concierge Order Queue (/admin)',
          desc: 'Back in /admin, Casa Mirante\u2019s Order #1 appears immediately with item count, estimate, and timestamp.',
          mb: '📋 Opening Order #1...'
        },
        {
          title: '5. Auto-Split into 3 Suppliers + WhatsApp',
          desc: 'Watch the magic: Carbonara items arrive pre-grouped for 3 suppliers (Market, Butcher, Deli) ready to send on WhatsApp!',
          mb: '📲 3 suppliers ready for WhatsApp!'
        },
        {
          title: '6. Invoices, Receipts & Payer Split',
          desc: 'Upon delivery, staff checks off items, uploads the invoice to private storage, and tracks Guest vs. Concierge payments.',
          mb: '🧾 Logging invoice by payer...'
        },
        {
          title: '7. Reconciliation & Closing',
          desc: 'With receipts logged and totals balanced, the Concierge closes the order\u2014recording the audit trail and building the Excel file.',
          mb: '✅ Finalizing Order #1...'
        },
        {
          title: '7. All Closed! Spreadsheet Unlocked',
          desc: 'Order Finalized! The .xlsx workbook is ready with a General summary plus color-coded supplier tabs. Let\u2019s preview it.',
          mb: '📊 Opening .xlsx preview...'
        },
        {
          title: '7. Generated ExcelJS Workbook',
          desc: 'Ready for accounting: line items, =SUM() formulas, logged invoices, and payer breakdown generated automatically!',
          mb: '📊 Reviewing final spreadsheet...'
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Catalog Data (Sanitized Sample of the 6 Real Suppliers + 5 Kits)
     ------------------------------------------------------------------------ */
  var SUPPLIERS = [
    { id: 'mercado', pt: 'Mercado', en: 'Market', color: '#d97706', count: 63 },
    { id: 'acougue', pt: 'Açougue', en: 'Butcher', color: '#b91c1c', count: 20 },
    { id: 'frios-laticinios', pt: 'Frios & Laticínios', en: 'Deli & Dairy', color: '#f59e0b', count: 19 },
    { id: 'hortifruti', pt: 'Hortifruti', en: 'Produce', color: '#059669', count: 40 },
    { id: 'bebidas', pt: 'Bebidas', en: 'Beverages', color: '#7c3aed', count: 21 },
    { id: 'peixaria', pt: 'Peixaria', en: 'Seafood', color: '#0284c7', count: 9 }
  ];

  var CARBONARA_META = [
    { id: 'mc-pasta', sup: 'mercado', shortPt: 'Macarrão', shortEn: 'Spaghetti' },
    { id: 'mc-2', sup: 'mercado', shortPt: 'Bandeja de Ovos', shortEn: 'Eggs Tray' },
    { id: 'mc-pimenta', sup: 'mercado', shortPt: 'Pimenta-do-Reino', shortEn: 'Black Pepper' },
    { id: 'ac-bacon', sup: 'acougue', shortPt: 'Bacon', shortEn: 'Bacon' },
    { id: 'fr-parmesao', sup: 'frios-laticinios', shortPt: 'Queijo Parmesão', shortEn: 'Parmesan' }
  ];

  var CATALOG = [
    { id: 'mc-pasta', sup: 'mercado', pt: 'Macarrão Espaguete Grano Duro', en: 'Grano Duro Spaghetti', unit: 'pct', price: 14.5, carbonara: true },
    { id: 'mc-2', sup: 'mercado', pt: 'Bandeja de Ovos', en: 'Tray of Eggs (30)', unit: 'bdj', price: 28.0, carbonara: true },
    { id: 'mc-pimenta', sup: 'mercado', pt: 'Pimenta-do-Reino Preta', en: 'Black Peppercorns', unit: 'vidro', price: 16.0, carbonara: true },
    { id: 'mc-1', sup: 'mercado', pt: 'Carvão Vegetal Graúdo 4kg', en: 'Lump Charcoal 4kg', unit: 'pct', price: 32.0 },
    { id: 'mc-3', sup: 'mercado', pt: 'Arroz Branco Tipo 1', en: 'White Rice Type 1', unit: 'kg', price: 8.9 },
    { id: 'mc-4', sup: 'mercado', pt: 'Sorvete de Creme Nobre', en: 'Artisanal Vanilla Ice Cream', unit: 'un', price: 42.0 },

    { id: 'ac-bacon', sup: 'acougue', pt: 'Bacon em Cubos Defumado', en: 'Smoked Diced Bacon', unit: 'kg', price: 46.0, carbonara: true },
    { id: 'ac-1', sup: 'acougue', pt: 'Picanha Bovina Especial', en: 'Prime Beef Picanha', unit: 'kg', price: 96.0 },
    { id: 'ac-2', sup: 'acougue', pt: 'Filé-Mignon Limpo Inteiro', en: 'Whole Trimmed Tenderloin', unit: 'kg', price: 108.0 },
    { id: 'ac-3', sup: 'acougue', pt: 'Costela Bovina para Assar', en: 'Roasting Beef Ribs', unit: 'kg', price: 48.0 },
    { id: 'ac-4', sup: 'acougue', pt: 'Fraldinha para Churrasco', en: 'BBQ Flank Steak', unit: 'kg', price: 58.0 },

    { id: 'fr-parmesao', sup: 'frios-laticinios', pt: 'Queijo Parmesão em Peça', en: 'Parmesan Cheese Block', unit: 'kg', price: 94.0, carbonara: true },
    { id: 'fr-1', sup: 'frios-laticinios', pt: 'Presunto Cozido Nobre Fatiado', en: 'Sliced Cooked Ham', unit: 'kg', price: 54.0 },
    { id: 'fr-2', sup: 'frios-laticinios', pt: 'Salame Italiano Fatiado', en: 'Sliced Italian Salami', unit: 'kg', price: 89.0 },
    { id: 'fr-3', sup: 'frios-laticinios', pt: 'Peito de Peru Defumado', en: 'Smoked Turkey Breast', unit: 'kg', price: 68.0 },
    { id: 'fr-4', sup: 'frios-laticinios', pt: 'Queijo Mussarela Fatiado', en: 'Sliced Mozzarella Cheese', unit: 'kg', price: 56.0 },

    { id: 'hf-1', sup: 'hortifruti', pt: 'Mamão Formosa / Papaia', en: 'Formosa / Papaya', unit: 'un', price: 11.5 },
    { id: 'hf-2', sup: 'hortifruti', pt: 'Banana Prata', en: 'Silver Banana', unit: 'kg', price: 9.8 },
    { id: 'hf-3', sup: 'hortifruti', pt: 'Banana da Terra Madura', en: 'Ripe Plantain', unit: 'un', price: 4.5 },
    { id: 'hf-4', sup: 'hortifruti', pt: 'Laranja Pera', en: 'Fresh Oranges', unit: 'kg', price: 8.5 },

    { id: 'bb-1', sup: 'bebidas', pt: 'Água Mineral sem Gás 500ml', en: 'Still Mineral Water 500ml', unit: 'un', price: 3.2 },
    { id: 'bb-2', sup: 'bebidas', pt: 'Água Mineral com Gás 300ml', en: 'Sparkling Water 300ml', unit: 'un', price: 4.0 },
    { id: 'bb-3', sup: 'bebidas', pt: 'Água de Coco Natural Integral', en: 'Natural Coconut Water', unit: 'L', price: 16.0 },
    { id: 'bb-4', sup: 'bebidas', pt: 'Suco de Laranja Integral', en: '100% Orange Juice', unit: 'L', price: 18.5 },

    { id: 'px-1', sup: 'peixaria', pt: 'Camarão Rosa VG Limpo', en: 'Cleaned Pink Shrimp VG', unit: 'kg', price: 128.0 },
    { id: 'px-2', sup: 'peixaria', pt: 'Peixe Branco em Postas', en: 'White Fish Steaks', unit: 'kg', price: 78.0 },
    { id: 'px-3', sup: 'peixaria', pt: 'Filé de Salmão Fresco', en: 'Fresh Salmon Fillet', unit: 'kg', price: 112.0 },
    { id: 'px-4', sup: 'peixaria', pt: 'Filé de Tilápia / Saint Peter', en: 'Tilapia / Saint Peter Fillet', unit: 'kg', price: 64.0 }
  ];

  var KITS = [
    {
      id: 'kit-churrasco',
      pt: 'Churrasco Completo',
      en: 'Full BBQ Kit',
      items: [
        { id: 'ac-1', qty: 2.5 },
        { id: 'ac-4', qty: 1.5 },
        { id: 'mc-1', qty: 2 }
      ]
    },
    {
      id: 'kit-feijoada',
      pt: 'Feijoada de Domingo',
      en: 'Sunday Feijoada',
      items: [
        { id: 'ac-3', qty: 2 },
        { id: 'mc-3', qty: 2 },
        { id: 'hf-4', qty: 2 }
      ]
    },
    {
      id: 'kit-cafe',
      pt: 'Café da Manhã',
      en: 'Breakfast Kit',
      items: [
        { id: 'fr-1', qty: 1 },
        { id: 'fr-4', qty: 1 },
        { id: 'hf-1', qty: 2 },
        { id: 'mc-2', qty: 1 }
      ]
    },
    {
      id: 'kit-bar',
      pt: 'Bebidas & Bar Tropical',
      en: 'Tropical Bar',
      items: [
        { id: 'bb-1', qty: 12 },
        { id: 'bb-2', qty: 8 },
        { id: 'bb-3', qty: 4 }
      ]
    },
    {
      id: 'kit-kids',
      pt: 'Kids & Sobremesa',
      en: 'Kids & Dessert',
      items: [
        { id: 'bb-4', qty: 3 },
        { id: 'mc-4', qty: 2 },
        { id: 'hf-2', qty: 2 }
      ]
    }
  ];

  var PROFILES = [
    { id: 'andre', name: 'Concierge André', user: '@concierge.andre', roleKey: 'role_concierge' },
    { id: 'camila', name: 'Supervisão Camila', user: '@sup.camila', roleKey: 'role_supervisor' }
  ];

  /* ------------------------------------------------------------------------
     Sandbox Application State
     tourStep: '1'|'2'|'3'|'4a'|'4b'|'5a'|'5b'|'6'|'7'|'7done'
     ------------------------------------------------------------------------ */
  var state = null;

  function createInitialState(mode) {
    return {
      mode: mode === 'auto' ? 'auto' : 'concierge',
      guideOff: false,
      guideDismissed: {},
      helpDone: false,
      sheetSeen: false,
      festa: null,
      resetConfirm: false,
      pausedBy: null,
      tourActive: true,
      tourStep: '1',
      screen: 'login',
      adminTab: 'stays',
      stayFilter: 'active',
      showNewStayForm: true,
      selectedProfile: 'andre',
      loginUser: '@concierge.andre',
      loginPass: 'demo-concierge-2026',
      loggedInUser: 'Concierge André',
      stayDraft: {
        house: 'Casa Mirante — Trancoso',
        checkin: '2026-12-18',
        checkout: '2026-12-22',
        guests: 8,
        responsible: 'Concierge André',
        holder: 'Dr. Eduardo Nogueira',
        notes: 'Recepção com frutas tropicais e bebidas geladas'
      },
      stays: [
        {
          id: 'stay-pre',
          code: 'BRI-108',
          house: 'Vila Brisa — Caraíva',
          checkin: '2026-12-10',
          checkout: '2026-12-14',
          days: 4,
          guests: 6,
          responsible: 'Supervisão Camila',
          holder: 'Mariana Vasconcelos',
          cook: 'Chef Lucas',
          status: 'active',
          isNew: false
        }
      ],
      activeStayCode: 'MIR-204',
      activeSupplier: 'mercado',
      appliedKits: {},
      cart: {},
      orders: [],
      selectedOrderId: null,
      orderDetailTab: 'items',
      showWhatsappPreview: false,
      nfeDraft: {
        supplier: 'mercado',
        amount: '157.50',
        date: '2026-12-18',
        payer: 'guest'
      },
      autoPlayStatus: 'idle',
      autoPlayIndex: 0,
      showSheetModal: false,
      activeSheetTab: 'geral',
      toast: null
    };
  }

  function t(key) {
    var dict = I18N[lang] || I18N.pt;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function formatBRL(val) {
    var num = Number(val) || 0;
    return 'R$ ' + num.toFixed(2).replace('.', ',');
  }

  function calcDays(checkin, checkout) {
    try {
      var d1 = new Date(checkin);
      var d2 = new Date(checkout);
      var diff = Math.round((d2 - d1) / 86400000);
      return diff > 0 ? diff : 4;
    } catch (e) {
      return 4;
    }
  }

  function getCatalogItem(id) {
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].id === id) return CATALOG[i];
    }
    return null;
  }

  function getSupplierObj(supId) {
    for (var i = 0; i < SUPPLIERS.length; i++) {
      if (SUPPLIERS[i].id === supId) return SUPPLIERS[i];
    }
    return SUPPLIERS[0];
  }

  function getCartStats() {
    var count = 0;
    var units = 0;
    var total = 0;
    Object.keys(state.cart).forEach(function (id) {
      var entry = state.cart[id];
      if (!entry || entry.qty <= 0) return;
      var item = getCatalogItem(id);
      if (!item) return;
      count += 1;
      units += entry.qty;
      total += entry.qty * item.price;
    });
    return { count: count, units: units, total: total };
  }

  function getCarbonaraStats() {
    var doneCount = 0;
    var items = CARBONARA_META.map(function (cm) {
      var entry = state.cart[cm.id];
      var inCart = !!(entry && entry.qty > 0);
      if (inCart) doneCount += 1;
      return {
        id: cm.id,
        sup: cm.sup,
        shortPt: cm.shortPt,
        shortEn: cm.shortEn,
        done: inCart
      };
    });
    return { doneCount: doneCount, total: CARBONARA_META.length, items: items };
  }

  function populateCarbonaraCart() {
    state.cart['mc-pasta'] = { qty: 2, similar: true };
    state.cart['mc-2'] = { qty: 1, similar: true };
    state.cart['mc-pimenta'] = { qty: 1, similar: true };
    state.cart['ac-bacon'] = { qty: 1, similar: true };
    state.cart['fr-parmesao'] = { qty: 0.5, similar: true };
  }

  /* Returns the word "item" or "items" (PT: "item"/"itens") based on count */
  function itemsWord(count) {
    var dict = I18N[lang] || I18N.pt;
    if (count === 1) return dict.item_word || (lang === 'en' ? 'item' : 'item');
    return dict.items_word || (lang === 'en' ? 'items' : 'itens');
  }

  function latestOrder() {
    return state && state.orders.length ? state.orders[state.orders.length - 1] : null;
  }

  /* Depois de cada ação o render() decide se a página acompanha (focar). */
  function renderAndScroll() { render(); }
  function scrollTargetLater() { render(); }

  function getCurrentOrder() {
    if (!state.selectedOrderId) return null;
    for (var i = 0; i < state.orders.length; i++) {
      if (state.orders[i].id === state.selectedOrderId) return state.orders[i];
    }
    return null;
  }

  function showToast(msg) {
    // A comemoração do passo já diz o mesmo: sem aviso duplicado.
    if (state.festa && (state.festaStep === null || state.festaStep === undefined)) { render(); return; }
    state.toast = msg;
    render();
    setTimeout(function () {
      if (state && state.toast === msg) {
        state.toast = null;
        var toastEl = rootEl && rootEl.querySelector('.sb-toast');
        if (toastEl) toastEl.remove();
      }
    }, 2800);
  }

  function clearToast() {
    state.toast = null;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Business Actions
     ------------------------------------------------------------------------ */
  function doLogin() {
    var prof = PROFILES.find(function (p) {
      return p.id === state.selectedProfile;
    }) || PROFILES[0];
    state.loggedInUser = prof.name;
    state.screen = 'admin';
    state.adminTab = 'stays';
    state.showNewStayForm = true;
    clearToast();
    if (state.tourActive && state.tourStep === '1') {
      state.tourStep = '2';
    }
    renderAndScroll('step-2-save-stay-btn');
  }

  function doSaveStay() {
    var draft = state.stayDraft;
    var houseName = (draft.house || '').trim() || 'Casa Mirante — Trancoso';
    var guests = Math.max(1, parseInt(draft.guests, 10) || 8);
    var days = calcDays(draft.checkin, draft.checkout);
    var existing = state.stays.find(function (s) {
      return s.code === 'MIR-204';
    });

    if (!existing) {
      state.stays.unshift({
        id: 'stay-mir-204',
        code: 'MIR-204',
        house: houseName,
        checkin: draft.checkin || '2026-12-18',
        checkout: draft.checkout || '2026-12-22',
        days: days,
        guests: guests,
        responsible: draft.responsible || state.loggedInUser,
        holder: (draft.holder || '').trim() || 'Dr. Eduardo Nogueira',
        cook: 'Chef Camila',
        status: 'active',
        isNew: true
      });
    } else {
      existing.house = houseName;
      existing.guests = guests;
      existing.days = days;
      existing.holder = (draft.holder || '').trim() || existing.holder;
    }

    state.activeStayCode = 'MIR-204';
    state.showNewStayForm = false;
    clearToast();
    if (state.tourActive && (state.tourStep === '1' || state.tourStep === '2')) {
      state.tourStep = '3';
      comemorar(2);
    }
    showToast(t('toast_stay_saved'));
    scrollTargetLater('step-3-open-menu-btn');
  }

  function doOpenMenu(code) {
    state.activeStayCode = code || 'MIR-204';
    state.screen = 'menu';
    clearToast();
    if (state.tourActive && (state.tourStep === '3' || state.tourStep === '2')) {
      var stats = getCartStats();
      state.tourStep = stats.count > 0 ? '4b' : '4a';
    }
    var targetId = state.tourStep === '4b' ? 'step-4b-send-order-btn' : 'step-4a-add-item-btn';
    renderAndScroll(targetId);
  }

  function doChangeQty(itemId, delta) {
    var current = state.cart[itemId] ? state.cart[itemId].qty : 0;
    var step = 1;
    var item = getCatalogItem(itemId);
    if (item && (item.unit === 'kg' || item.unit === 'L')) {
      step = 0.5;
    }
    var next = Math.max(0, Math.round((current + delta * step) * 10) / 10);
    if (next <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = {
        qty: next,
        similar: state.cart[itemId] ? state.cart[itemId].similar : true
      };
    }

    var stats = getCartStats();
    var cStats = getCarbonaraStats();
    if (state.tourActive) {
      if (state.tourStep === '4a' && stats.count >= 1) {
        state.tourStep = '4b';
        if (cStats.doneCount === cStats.total) {
          renderAndScroll('step-4b-send-order-btn');
        } else {
          render();
        }
        return;
      } else if (state.tourStep === '4b' && cStats.doneCount === cStats.total && delta > 0) {
        renderAndScroll('step-4b-send-order-btn');
        return;
      } else if (state.tourStep === '4b' && stats.count === 0) {
        state.tourStep = '4a';
        renderAndScroll('step-4a-add-item-btn');
        return;
      }
    }
    render();
  }

  function doApplyKit(kitId) {
    var kit = KITS.find(function (k) {
      return k.id === kitId;
    });
    if (!kit) return;
    kit.items.forEach(function (ki) {
      var prev = state.cart[ki.id] ? state.cart[ki.id].qty : 0;
      state.cart[ki.id] = {
        qty: Math.round((prev + ki.qty) * 10) / 10,
        similar: true
      };
    });
    state.appliedKits[kitId] = true;
    if (state.tourActive && state.tourStep === '4a') {
      state.tourStep = '4b';
      showToast(t('toast_kit_added'));
      scrollTargetLater('step-4b-send-order-btn');
      return;
    }
    showToast(t('toast_kit_added'));
  }

  function doSendOrder() {
    var stats = getCartStats();
    if (stats.count === 0) {
      populateCarbonaraCart();
      stats = getCartStats();
    }

    var orderItems = [];
    Object.keys(state.cart).forEach(function (id) {
      var entry = state.cart[id];
      var item = getCatalogItem(id);
      if (entry && entry.qty > 0 && item) {
        orderItems.push({
          id: item.id,
          sup: item.sup,
          pt: item.pt,
          en: item.en,
          unit: item.unit,
          qty: entry.qty,
          price: item.price,
          similar: entry.similar,
          checked: true
        });
      }
    });

    var firstSup = orderItems.length ? orderItems[0].sup : 'mercado';
    // Reenvio de um pedido ainda em aprovação atualiza o mesmo número; aprovado/finalizado nunca é sobrescrito.
    var last = latestOrder();
    var reuse = !!(last && last.status === 'pending');
    var num = reuse ? last.number : state.orders.length + 1;
    var orderObj = {
      id: 'ord-' + num,
      number: num,
      stayCode: state.activeStayCode || 'MIR-204',
      house: state.stayDraft.house || 'Casa Mirante — Trancoso',
      cook: 'Chef Camila',
      status: 'pending',
      createdAt: '21:14',
      items: orderItems,
      totalEstimate: stats.total,
      notes: [],
      audit: [
        { time: '21:14 BRT', pt: 'Pedido #' + num + ' criado por Chef Camila — acesso sem senha pelo celular', en: 'Order #' + num + ' created by Chef Camila — passwordless mobile access' }
      ]
    };

    if (reuse) state.orders[state.orders.length - 1] = orderObj;
    else state.orders.push(orderObj);
    state.selectedOrderId = null;
    state.nfeDraft.supplier = firstSup;
    state.nfeDraft.amount = stats.total.toFixed(2);
    state.screen = 'admin';
    state.adminTab = 'orders';
    clearToast();

    if (state.tourActive) {
      state.tourStep = '5a';
      comemorar(4);
    }
    showToast(t('toast_order_sent').replace('{n}', String(num)));
    scrollTargetLater('step-5a-open-order-btn');
  }

  function doOpenOrder(orderId) {
    state.selectedOrderId = orderId || (latestOrder() && latestOrder().id);
    var ord = getCurrentOrder();
    if (!ord) return;
    // Don't skip 5b: show the items tab (Pedido de Compras) first with WA preview
    state.orderDetailTab = 'items';
    state.showWhatsappPreview = true;
    clearToast();
    if (state.tourActive && (state.tourStep === '5a' || state.tourStep === '4b')) {
      state.tourStep = '5b';
    }
    renderAndScroll('step-5b-approve-btn');
  }

  function doApproveAndSend() {
    var ord = getCurrentOrder();
    if (!ord) return;
    if (ord.status === 'pending') {
      ord.status = 'prep';
      ord.audit.push({
        time: '21:16 BRT',
        pt: 'Pedido aprovado e listas enviadas aos fornecedores por ' + state.loggedInUser,
        en: 'Order approved & lists dispatched to suppliers by ' + state.loggedInUser
      });
    }
    state.orderDetailTab = 'notes';
    state.showWhatsappPreview = false;
    clearToast();
    if (state.tourActive && state.tourStep === '5b') {
      state.tourStep = '6';
      comemorar(5);
    }
    var supMap = {};
    ord.items.forEach(function (it) { supMap[it.sup] = true; });
    var supCount = Object.keys(supMap).length || 3;
    showToast(t('toast_approved').replace('{n}', String(supCount)));
    scrollTargetLater('step-6-attach-nfe-btn');
  }

  function doAttachMockNfe() {
    var ord = getCurrentOrder();
    if (!ord) return;
    var amt = parseFloat(String(state.nfeDraft.amount).replace(',', '.'));
    if (isNaN(amt) || amt <= 0) amt = ord.totalEstimate || 256.0;

    var supObj = getSupplierObj(state.nfeDraft.supplier);
    ord.notes.push({
      id: 'nfe-' + (ord.notes.length + 1),
      nfeNum: 'NF-e 004.' + (812 + ord.notes.length),
      supplierId: supObj.id,
      supplierPt: supObj.pt,
      supplierEn: supObj.en,
      amount: amt,
      date: state.nfeDraft.date || '2026-12-18',
      payer: state.nfeDraft.payer || 'guest'
    });

    if (ord.status !== 'finalized') {
      ord.status = 'prep';
    }
    ord.audit.push({
      time: '21:18 BRT',
      pt: 'Comprovante salvo — ' + supObj.pt + ' • ' + formatBRL(amt),
      en: 'Receipt stored securely — ' + supObj.en + ' • ' + formatBRL(amt)
    });

    clearToast();
    if (state.tourActive && state.tourStep === '6') {
      state.tourStep = '7';
    }
    showToast(t('toast_nfe_added'));
    scrollTargetLater('step-7-close-order-btn');
  }

  function doCloseOrder() {
    var ord = getCurrentOrder();
    if (!ord) return;
    if (ord.notes.length === 0) {
      doAttachMockNfe();
    }
    ord.status = 'finalized';
    ord.audit.push({
      time: '21:20 BRT',
      pt: 'Pedido #' + ord.number + ' finalizado por ' + state.loggedInUser + ' • Planilha pronta para prestação de contas',
      en: 'Order #' + ord.number + ' finalized by ' + state.loggedInUser + ' • Spreadsheet ready for accounting'
    });

    clearToast();
    if (state.tourActive) {
      state.tourStep = '7done';
    }
    showToast(t('toast_order_closed').replace('{n}', String(ord.number)));
    scrollTargetLater('step-7done-xlsx-card');
  }

  function jumpToTourStep(targetStep) {
    jumping = true;
    try { jumpTo(targetStep); } finally { jumping = false; }
  }

  function jumpTo(targetStep) {
    clearToast();
    state.showSheetModal = false;
    state.festa = null;
    state.sheetSeen = false;
    if (targetStep === '1') {
      state.screen = 'login';
      state.tourStep = '1';
      renderAndScroll('step-1-login-btn');
      return;
    }
    if (targetStep === '2') {
      state.screen = 'admin';
      state.adminTab = 'stays';
      state.showNewStayForm = true;
      state.tourStep = '2';
      renderAndScroll('step-2-save-stay-btn');
      return;
    }
    if (targetStep === '3') {
      if (!state.stays.some(function (s) { return s.code === 'MIR-204'; })) {
        doSaveStay();
      }
      state.screen = 'admin';
      state.adminTab = 'stays';
      state.showNewStayForm = false;
      state.tourStep = '3';
      renderAndScroll('step-3-open-menu-btn');
      return;
    }
    if (targetStep === '4' || targetStep === '4a') {
      if (!state.stays.some(function (s) { return s.code === 'MIR-204'; })) {
        doSaveStay();
      }
      state.screen = 'menu';
      var stats = getCartStats();
      state.tourStep = stats.count > 0 ? '4b' : '4a';
      renderAndScroll(state.tourStep === '4b' ? 'step-4b-send-order-btn' : 'step-4a-add-item-btn');
      return;
    }
    if (targetStep === '4b') {
      if (getCartStats().count === 0) {
        state.cart['mc-pasta'] = { qty: 1, similar: true };
      }
      state.screen = 'menu';
      state.tourStep = '4b';
      renderAndScroll('step-4b-send-order-btn');
      return;
    }
    if (targetStep === '5' || targetStep === '5a') {
      if (state.orders.length === 0) doSendOrder();
      state.screen = 'admin';
      state.adminTab = 'orders';
      state.selectedOrderId = null;
      state.tourStep = '5a';
      renderAndScroll('step-5a-open-order-btn');
      return;
    }
    if (targetStep === '5b') {
      if (state.orders.length === 0) doSendOrder();
      state.screen = 'admin';
      state.adminTab = 'orders';
      state.selectedOrderId = latestOrder().id;
      state.orderDetailTab = 'items';
      state.showWhatsappPreview = true;
      state.tourStep = '5b';
      renderAndScroll('step-5b-approve-btn');
      return;
    }
    if (targetStep === '6') {
      if (state.orders.length === 0) doSendOrder();
      var ord6 = latestOrder();
      if (ord6.status === 'pending' || ord6.status === 'finalized') ord6.status = 'prep';
      state.screen = 'admin';
      state.adminTab = 'orders';
      state.selectedOrderId = ord6.id;
      state.orderDetailTab = 'notes';
      state.showWhatsappPreview = false;
      state.tourStep = '6';
      renderAndScroll('step-6-attach-nfe-btn');
      return;
    }
    if (targetStep === '7') {
      if (state.orders.length === 0) doSendOrder();
      var ord7 = latestOrder();
      state.screen = 'admin';
      state.adminTab = 'orders';
      state.selectedOrderId = ord7.id;
      state.orderDetailTab = 'notes';
      state.showWhatsappPreview = false;
      if (ord7.notes.length === 0) {
        ord7.notes.push({
          id: 'nfe-1',
          nfeNum: 'NF-e 004.812',
          supplierId: 'mercado',
          supplierPt: 'Mercado',
          supplierEn: 'Market',
          amount: ord7.totalEstimate || 157.5,
          date: '2026-12-18',
          payer: 'guest'
        });
      }
      if (ord7.status === 'finalized') ord7.status = 'prep';
      state.tourStep = '7';
      renderAndScroll('step-7-close-order-btn');
    }
  }

  /* Número do passo (1-7) mostrado ao visitante; 4a/4b e 5a/5b são subestados internos. */
  function getStepNumber(stepId) {
    if (stepId === '4a' || stepId === '4b') return 4;
    if (stepId === '5a' || stepId === '5b') return 5;
    if (stepId === '7done') return 7;
    return parseInt(stepId, 10) || 1;
  }

  function isCycleDone() {
    return !!state && state.tourStep === '7done' && !!state.sheetSeen;
  }

  /* "Voltar um passo": vai ao passo anterior (1-7) sem apagar pedidos já enviados. */
  function handleTourPrev() {
    if (!state || isCycleDone()) return;
    var n = getStepNumber(state.tourStep);
    if (n <= 1) return;
    jumpToTourStep(String(n - 1));
  }

  /* Balão "este passo continua em outra tela": volta à tela do passo atual sem refazer nada. */
  function returnToCurrentStep() {
    if (state.tourStep === '7done') {
      var ord = latestOrder();
      state.screen = 'admin';
      state.adminTab = 'orders';
      state.selectedOrderId = ord ? ord.id : null;
      state.orderDetailTab = 'notes';
      state.showSheetModal = false;
      render();
      return;
    }
    jumpToTourStep(state.tourStep === '4a' || state.tourStep === '4b' ? '4' : state.tourStep);
  }

  function comemorar(n) {
    if (!state || state.mode !== 'concierge' || jumping) return;
    state.festa = n;
    state.festaStep = null;   // definido no render seguinte (passo novo)
    if (festaTimer) clearTimeout(festaTimer);
    festaTimer = setTimeout(function () {
      if (state && state.festa === n) {
        state.festa = null;
        var el = rootEl && rootEl.querySelector('.sb-festa');
        if (el) el.remove();
      }
    }, 5000);
  }


  /* ------------------------------------------------------------------------
     Demonstração automática: só roda quando o visitante pede ("Assistir").
     Nunca rola a página (só rola dentro do palco), pausa sozinha se o sandbox
     sair da tela e, com prefers-reduced-motion, o cursor vai direto ao alvo.
     ------------------------------------------------------------------------ */
  function openAutoSheetPreview() {
    state.showSheetModal = true;
    state.activeSheetTab = 'geral';
    clearToast();
    render();
  }

  var AUTOPLAY_STEPS = [
    { delay: 2200, cursorMs: 400, rippleMs: 350, target: '[data-tour-target="step-1-login-btn"]', run: function () { doLogin(); } },
    { delay: 2800, cursorMs: 420, rippleMs: 360, target: '[data-tour-target="step-2-save-stay-btn"]', run: function () { doSaveStay(); } },
    { delay: 2800, cursorMs: 420, rippleMs: 360, target: '[data-tour-target="step-3-open-menu-btn"]', run: function () { doOpenMenu('MIR-204'); } },
    { delay: 1900, cursorMs: 380, rippleMs: 300, target: '[data-action="qty-plus"][data-item="mc-pasta"]', run: function () { doChangeQty('mc-pasta', 2); } },
    { delay: 1200, cursorMs: 340, rippleMs: 280, target: '[data-action="qty-plus"][data-item="mc-2"]', run: function () { doChangeQty('mc-2', 1); } },
    { delay: 1200, cursorMs: 340, rippleMs: 280, target: '[data-action="qty-plus"][data-item="mc-pimenta"]', run: function () { doChangeQty('mc-pimenta', 1); } },
    { delay: 1200, cursorMs: 340, rippleMs: 280, target: '[data-action="select-sup"][data-sup="acougue"]', run: function () { state.activeSupplier = 'acougue'; render(); } },
    { delay: 1300, cursorMs: 340, rippleMs: 280, target: '[data-action="qty-plus"][data-item="ac-bacon"]', run: function () { doChangeQty('ac-bacon', 2); } },
    { delay: 1200, cursorMs: 340, rippleMs: 280, target: '[data-action="select-sup"][data-sup="frios-laticinios"]', run: function () { state.activeSupplier = 'frios-laticinios'; render(); } },
    { delay: 1300, cursorMs: 340, rippleMs: 280, target: '[data-action="qty-plus"][data-item="fr-parmesao"]', run: function () { doChangeQty('fr-parmesao', 1); } },
    { delay: 2000, cursorMs: 400, rippleMs: 340, target: '[data-tour-target="step-4b-send-order-btn"]', run: function () { doSendOrder(); } },
    { delay: 2300, cursorMs: 400, rippleMs: 340, target: '[data-tour-target="step-5a-open-order-btn"]', run: function () { var o = latestOrder(); doOpenOrder(o && o.id); } },
    { delay: 3700, cursorMs: 440, rippleMs: 380, target: '[data-tour-target="step-5b-approve-btn"]', focusExtra: '.sb-whatsapp-box', run: function () { doApproveAndSend(); } },
    { delay: 2600, cursorMs: 400, rippleMs: 340, target: '[data-tour-target="step-6-attach-nfe-btn"]', run: function () { doAttachMockNfe(); } },
    { delay: 2400, cursorMs: 400, rippleMs: 340, target: '[data-tour-target="step-7-close-order-btn"]', focusExtra: '.sb-nfe-preview', run: function () { doCloseOrder(); } },
    { delay: 2200, cursorMs: 400, rippleMs: 360, target: '[data-action="open-sheet-preview"]', run: function () { openAutoSheetPreview(); } },
    { delay: 2600, cursorMs: 0, rippleMs: 0, target: null, focusOverlay: true, run: function () { finishAutoPlay(); } }
  ];

  /* window.__COMPRAS_AUTOPLAY_SCALE acelera (ou congela) a demo nos testes. */
  function getAutoPlayScale() {
    if (typeof window.__COMPRAS_AUTOPLAY_SCALE === 'number' && window.__COMPRAS_AUTOPLAY_SCALE > 0) {
      return window.__COMPRAS_AUTOPLAY_SCALE;
    }
    return 1;
  }

  function clearAutoPlayTimers() {
    if (autoPlayTimer) { clearTimeout(autoPlayTimer); autoPlayTimer = null; }
    if (autoPlayCursorTimer) { clearTimeout(autoPlayCursorTimer); autoPlayCursorTimer = null; }
    if (autoPlayRippleTimer) { clearTimeout(autoPlayRippleTimer); autoPlayRippleTimer = null; }
    if (rootEl) {
      rootEl.querySelectorAll('.sb-auto-ripple').forEach(function (el) { el.classList.remove('sb-auto-ripple'); });
      var cursorEl = rootEl.querySelector('#sb-auto-cursor');
      if (cursorEl) { cursorEl.classList.remove('is-moving'); cursorEl.classList.remove('is-clicking'); }
    }
  }

  function pauseAutoPlay(por) {
    if (!state || state.mode !== 'auto' || state.autoPlayStatus !== 'running') return;
    clearAutoPlayTimers();
    state.autoPlayStatus = 'paused';
    state.pausedBy = por || 'usuario';
    render();
  }

  function resumeAutoPlay() {
    if (!state || state.mode !== 'auto' || state.autoPlayStatus !== 'paused') return;
    state.autoPlayStatus = 'running';
    state.pausedBy = null;
    scheduleNextAutoPlayStep();
  }

  function toggleAutoPlay() {
    if (!state) return;
    if (state.autoPlayStatus === 'running') pauseAutoPlay('usuario');
    else resumeAutoPlay();
  }

  function finishAutoPlay() {
    clearAutoPlayTimers();
    if (!state) return;
    state.autoPlayStatus = 'completed';
    sair(true);
  }

  function syncAutoCursorInitialPos() {
    if (!rootEl || !state || state.autoPlayStatus !== 'running' || state.showSheetModal) return;
    var stage = rootEl.querySelector('.sb-stage');
    var cursorEl = rootEl.querySelector('#sb-auto-cursor');
    if (!stage || !cursorEl) return;
    if (!lastCursorPos) {
      lastCursorPos = {
        x: Math.max(48, Math.round((stage.clientWidth || 640) * 0.24)),
        y: (stage.scrollTop || 0) + 52
      };
    }
    cursorEl.style.transition = 'none';
    cursorEl.style.left = lastCursorPos.x + 'px';
    cursorEl.style.top = lastCursorPos.y + 'px';
  }

  function animateAutoCursorTo(targetEl, cursorMs) {
    if (!rootEl || !targetEl) return;
    var stage = rootEl.querySelector('.sb-stage');
    var cursorEl = rootEl.querySelector('#sb-auto-cursor');
    if (!stage || !cursorEl) return;
    var r = rectNoPalco(targetEl, stage);
    if (r.w === 0 || r.h === 0) return;
    var targetX = Math.round(r.l + r.w / 2);
    var targetY = Math.round(r.t + r.h / 2);
    syncAutoCursorInitialPos();
    void cursorEl.offsetWidth;
    // Movimento reduzido: o cursor vai direto ao alvo, sem animação.
    cursorEl.style.transition = reduzido ? 'none' : 'left ' + cursorMs + 'ms cubic-bezier(0.22, 1, 0.36, 1), top ' + cursorMs + 'ms cubic-bezier(0.22, 1, 0.36, 1), transform 0.16s ease';
    if (!reduzido) cursorEl.classList.add('is-moving');
    cursorEl.style.left = targetX + 'px';
    cursorEl.style.top = targetY + 'px';
    lastCursorPos = { x: targetX, y: targetY };
  }

  function scheduleNextAutoPlayStep() {
    clearAutoPlayTimers();
    if (!state || state.mode !== 'auto' || state.autoPlayStatus !== 'running') return;
    if (state.autoPlayIndex >= AUTOPLAY_STEPS.length) {
      finishAutoPlay();
      return;
    }

    var stepDef = AUTOPLAY_STEPS[state.autoPlayIndex];
    var scale = getAutoPlayScale();
    var hasTarget = !!stepDef.target;
    var waitMs = Math.max(20, Math.round(stepDef.delay * scale));
    var cursorMs = hasTarget ? Math.max(18, Math.round((stepDef.cursorMs || 400) * scale)) : 0;
    var rippleMs = hasTarget ? Math.max(18, Math.round((stepDef.rippleMs || 340) * scale)) : 0;

    render();
    scrollAutoPlayFocus(stepDef);

    autoPlayTimer = setTimeout(function () {
      if (!state || state.autoPlayStatus !== 'running') return;
      if (!hasTarget) {
        state.autoPlayIndex += 1;
        stepDef.run();
        if (state && state.autoPlayStatus === 'running') scheduleNextAutoPlayStep();
        return;
      }

      var targetEl = rootEl ? rootEl.querySelector(stepDef.target) : null;
      if (targetEl) animateAutoCursorTo(targetEl, cursorMs);

      autoPlayCursorTimer = setTimeout(function () {
        if (!state || state.autoPlayStatus !== 'running') return;
        var currentTarget = rootEl ? rootEl.querySelector(stepDef.target) : null;
        var cursorEl = rootEl ? rootEl.querySelector('#sb-auto-cursor') : null;
        if (cursorEl) {
          cursorEl.classList.remove('is-moving');
          cursorEl.classList.add('is-clicking');
        }
        if (currentTarget) currentTarget.classList.add('sb-auto-ripple');

        autoPlayRippleTimer = setTimeout(function () {
          if (!state || state.autoPlayStatus !== 'running') return;
          if (currentTarget) currentTarget.classList.remove('sb-auto-ripple');
          if (cursorEl) cursorEl.classList.remove('is-clicking');
          state.autoPlayIndex += 1;
          stepDef.run();
          if (state && state.autoPlayStatus === 'running') scheduleNextAutoPlayStep();
        }, rippleMs);
      }, cursorMs);
    }, waitMs);
  }

  function startAutoPlay() {
    clearAutoPlayTimers();
    state = createInitialState('auto');
    lastCursorPos = null;
    state.autoPlayStatus = 'running';
    state.autoPlayIndex = 0;
    scheduleNextAutoPlayStep();
  }

  /* Pausa quando o sandbox sai da tela e retoma quando ele volta (só se a pausa foi por isso). */
  function observarVisibilidade() {
    if (visObserver || typeof IntersectionObserver !== 'function' || !rootEl) return;
    visObserver = new IntersectionObserver(function (entries) {
      if (!state || state.mode !== 'auto' || !rootEl || rootEl.hidden) return;
      var e = entries[entries.length - 1];
      var visivel = e.isIntersecting && e.intersectionRatio >= 0.2;
      if (!visivel && state.autoPlayStatus === 'running') pauseAutoPlay('tela');
      else if (visivel && state.autoPlayStatus === 'paused' && state.pausedBy === 'tela') resumeAutoPlay();
    }, { threshold: [0, 0.2, 0.4] });
    visObserver.observe(rootEl);
  }


  function downloadDemoCsv() {
    var ord = getCurrentOrder();
    if (!ord) return;
    var rows = [['Fornecedor', 'Item', 'Qtd', 'Unid', 'Estimativa (R$)']];
    ord.items.forEach(function (it) {
      var sup = getSupplierObj(it.sup);
      rows.push([
        lang === 'en' ? sup.en : sup.pt,
        lang === 'en' ? it.en : it.pt,
        String(it.qty),
        it.unit,
        (it.qty * it.price).toFixed(2)
      ]);
    });
    var csv = rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\n');
    var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'pedido-MIR-204-demo.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  /* ------------------------------------------------------------------------
     HTML Renderers
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     Barra acima da moldura (mesmo padrão do Cassiano) e barra do navegador
     ------------------------------------------------------------------------ */
  function renderTopBar() {
    var d = I18N[lang] || I18N.pt;
    if (state.mode === 'auto') {
      var total = AUTOPLAY_STEPS.length;
      var idx = Math.max(0, Math.min(total - 1, state.autoPlayIndex || 0));
      var sc = d.auto_ns_scenes[idx] || { title: '' };
      var pausado = state.autoPlayStatus === 'paused';
      return (
        '<div class="gcsb-tour is-auto">' +
        '  <div class="gcsb-tour-top">' +
        '    <p class="gcsb-agora"><span class="gcsb-agora-n sb-tabular" data-gcsb-cena>' + esc(t('scene_word')) + ' ' + (idx + 1) + '/' + total + (pausado ? ' · ' + esc(t('paused_word')) : '') + '</span> <strong>' + esc(String(sc.title).replace(/^\d+\.\s*/, '')) + '</strong></p>' +
        '    <div class="gcsb-progresso"><div class="gcsb-barra" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (idx + 1) + '" aria-label="' + esc(t('progress_aria')) + '"><span style="width:' + Math.round(((idx + 1) / total) * 100) + '%"></span></div></div>' +
        '    <div class="gcsb-tour-acoes">' +
        '      <button type="button" class="gcsb-mini" data-action="toggle-autoplay" aria-pressed="' + (pausado ? 'true' : 'false') + '">' + esc(pausado ? t('btn_resume') : t('btn_pause')) + '</button>' +
        '      <button type="button" class="gcsb-mini sec" data-action="exit">' + esc(t('btn_exit_auto')) + '</button>' +
        '    </div>' +
        '  </div>' +
        '</div>'
      );
    }
    var n = getStepNumber(state.tourStep);
    var completo = isCycleDone();
    var feitos = completo ? 7 : n - 1;
    var rotuloN = completo ? t('cycle_done') : t('step_word') + ' ' + n + ' ' + t('of_word') + ' 7';
    var rotulo = completo ? t('cycle_done_sub') : d.steps[n - 1];
    return (
      '<div class="gcsb-tour">' +
      '  <div class="gcsb-tour-top">' +
      '    <p class="gcsb-agora"><span class="gcsb-agora-n" data-gcsb-passo>' + esc(rotuloN) + '</span> <strong>' + esc(rotulo) + '</strong></p>' +
      '    <div class="gcsb-progresso"><div class="gcsb-barra" role="progressbar" aria-valuemin="0" aria-valuemax="7" aria-valuenow="' + feitos + '" aria-label="' + esc(t('progress_aria')) + '"><span style="width:' + Math.round((feitos / 7) * 100) + '%"></span></div><span class="sb-tabular">' + feitos + '/7 ' + esc(t('done_word')) + '</span></div>' +
      '    <div class="gcsb-tour-acoes">' +
      (n > 1 && !completo ? '      <button type="button" class="gcsb-mini sec" data-action="tour-prev">' + esc(t('btn_back_step')) + '</button>' : '') +
      '      <button type="button" class="gcsb-mini sec" data-action="exit">' + esc(t('btn_exit')) + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderChrome() {
    var isCook = state.screen === 'menu';
    var urlText = isCook ? 'concierge.demo/e/' + esc(state.activeStayCode) : 'concierge.demo/admin';
    var roleClass = isCook ? 'is-cook' : 'is-admin';
    var roleText = isCook ? t('role_cook') : t('role_admin');
    var acoes = '';
    if (state.mode === 'concierge') {
      acoes =
        '  <div class="sb-chrome-actions">' +
        '    <button type="button" class="sb-chrome-btn" data-action="reset"' + (state.resetConfirm ? ' data-confirmar="1"' : '') + '>' + esc(state.resetConfirm ? t('btn_reset_confirm') : t('btn_reset')) + '</button>' +
        '    <button type="button" class="sb-chrome-btn sb-chrome-autoplay" data-action="watch-auto">▶ ' + esc(t('btn_watch_auto')) + '</button>' +
        '  </div>';
    }
    return (
      '<div class="sb-chrome">' +
      '  <div class="sb-chrome-left">' +
      '    <div class="sb-traffic-dots" aria-hidden="true">' +
      '      <span class="sb-dot-red"></span><span class="sb-dot-amber"></span><span class="sb-dot-green"></span>' +
      '    </div>' +
      '    <div class="sb-url-bar">' +
      '      <span class="sb-url-lock" aria-hidden="true">🔒</span>' +
      '      <span>' + urlText + '</span>' +
      '    </div>' +
      '    <span class="sb-role-badge ' + roleClass + '">' + esc(roleText) + '</span>' +
      '  </div>' +
      acoes +
      '</div>'
    );
  }

  /* Rótulo de campo; "*" no texto (ou obrig=true) marca o campo como obrigatório. */
  function rotuloCampo(txt, id, obrig) {
    var temAsterisco = /\*\s*$/.test(txt);
    var limpo = String(txt).replace(/\s*\*\s*$/, '');
    var marcado = obrig || temAsterisco;
    return '<label for="' + id + '">' + esc(limpo) + (marcado ? ' <span class="sb-obrig-tag">' + esc(t('required_word')) + '</span>' : '') + '</label>';
  }


  function renderLoginScreen() {
    var profileCards = PROFILES.map(function (p) {
      var sel = state.selectedProfile === p.id ? 'is-selected' : '';
      return (
        '<button type="button" class="sb-profile-card ' + sel + '" data-action="select-profile" data-profile="' + p.id + '">' +
        '  <strong>' + esc(p.name) + '</strong>' +
        '  <span>' + esc(t(p.roleKey)) + '</span>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="sb-app-screen">' +
      '  <div class="sb-app-header">' +
      '    <div class="sb-brand">' +
      '      <span class="sb-brand-icon">TC</span>' +
      '      <div>' +
      '        <h3 class="sb-brand-name">' + esc(t('app_brand')) + '</h3>' +
      '        <p class="sb-brand-sub">' + esc(t('app_sub')) + '</p>' +
      '      </div>' +
      '    </div>' +
      '    <span class="sb-user-chip">/admin</span>' +
      '  </div>' +
      '  <div class="sb-login-wrap">' +
      '    <form class="sb-login-card" id="sb-login-form">' +
      '      <div class="sb-login-header">' +
      '        <span class="sb-brand-icon">TC</span>' +
      '        <div>' +
      '          <h3 class="sb-login-title">' + esc(t('login_title')) + '</h3>' +
      '          <p class="sb-login-sub">' + esc(t('login_sub')) + '</p>' +
      '        </div>' +
      '      </div>' +
      '      <span class="sb-profile-label">' + esc(t('login_profiles_lbl')) + '</span>' +
      '      <div class="sb-profile-grid">' + profileCards + '</div>' +
      '      <div class="sb-field">' +
      '        <label for="sb-login-user">' + esc(t('login_user_lbl')) + '</label>' +
      '        <input id="sb-login-user" class="sb-input" type="text" value="' + esc(state.loginUser) + '" />' +
      '      </div>' +
      '      <div class="sb-field">' +
      '        <label for="sb-login-pass">' + esc(t('login_pass_lbl')) + '</label>' +
      '        <input id="sb-login-pass" class="sb-input" type="password" value="' + esc(state.loginPass) + '" />' +
      '      </div>' +
      '      <label class="sb-check-row">' +
      '        <input type="checkbox" checked />' +
      '        <span>' + esc(t('login_remember')) + '</span>' +
      '      </label>' +
      '      <button type="submit" class="sb-btn sb-btn-amber sb-btn-full" data-tour-target="step-1-login-btn">' +
      '        ' + esc(t('login_btn')) + ' →' +
      '      </button>' +
      '    </form>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderAdminHeader() {
    return (
      '<div class="sb-app-header">' +
      '  <div class="sb-brand">' +
      '    <span class="sb-brand-icon">TC</span>' +
      '    <div>' +
      '      <h3 class="sb-brand-name">' + esc(t('app_brand')) + '</h3>' +
      '      <p class="sb-brand-sub">' + esc(t('app_sub')) + '</p>' +
      '    </div>' +
      '  </div>' +
      '  <div class="sb-header-right">' +
      '    <span class="sb-user-chip">👤 ' + esc(state.loggedInUser) + '</span>' +
      '    <button type="button" class="sb-ghost-dark-btn" data-action="logout">' + esc(t('btn_logout')) + '</button>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderAdminStays() {
    var d = state.stayDraft;
    var formHtml = state.showNewStayForm
      ? '<form class="sb-card sb-card-highlight" id="sb-new-stay-form">' +
        '<div class="sb-stay-top">' +
        '    <h4 class="sb-card-title">' + esc(t('new_stay_title')) + '</h4>' +
        '    <span class="sb-badge sb-badge-amber">' + esc(lang === 'en' ? '📝 Quick setup' : '📝 Cadastro rápido') + '</span>' +
        '  </div>' +
        '  <div class="sb-form-grid">' +
        '    <div class="sb-field sb-col-span-2 sb-campo-obrig">' +
        '      ' + rotuloCampo(t('field_house'), 'sb-stay-house') +
        '      <input id="sb-stay-house" class="sb-input" type="text" value="' + esc(d.house) + '" required />' +
        '    </div>' +
        '    <div class="sb-field sb-campo-obrig">' +
        '      ' + rotuloCampo(t('field_guests'), 'sb-stay-guests') +
        '      <input id="sb-stay-guests" class="sb-input sb-tabular" type="number" min="1" max="30" value="' + esc(d.guests) + '" required />' +
        '    </div>' +
        '    <div class="sb-field sb-campo-obrig">' +
        '      ' + rotuloCampo(t('field_checkin'), 'sb-stay-checkin') +
        '      <input id="sb-stay-checkin" class="sb-input sb-tabular" type="date" value="' + esc(d.checkin) + '" required />' +
        '    </div>' +
        '    <div class="sb-field sb-campo-obrig">' +
        '      ' + rotuloCampo(t('field_checkout'), 'sb-stay-checkout') +
        '      <input id="sb-stay-checkout" class="sb-input sb-tabular" type="date" value="' + esc(d.checkout) + '" required />' +
        '    </div>' +
        '    <div class="sb-field sb-campo-obrig">' +
        '      ' + rotuloCampo(t('field_holder'), 'sb-stay-holder') +
        '      <input id="sb-stay-holder" class="sb-input" type="text" value="' + esc(d.holder) + '" required />' +
        '    </div>' +
        '    <div class="sb-field sb-col-span-2">' +
        '      <label for="sb-stay-notes">' + esc(t('field_notes')) + '</label>' +
        '      <input id="sb-stay-notes" class="sb-input" type="text" value="' + esc(d.notes) + '" />' +
        '    </div>' +
        '    <div class="sb-field" style="display:flex;align-items:flex-end;">' +
        '      <button type="submit" class="sb-btn sb-btn-amber sb-btn-full" data-tour-target="step-2-save-stay-btn">' +
        '        ' + esc(t('btn_save_stay')) +
        '      </button>' +
        '    </div>' +
        '  </div>' +
        '</form>'
      : '';

    var staysCards = state.stays
      .map(function (st) {
        var isTarget = st.code === 'MIR-204';
        var btnAttr = isTarget ? ' data-tour-target="step-3-open-menu-btn"' : '';
        return (
          '<article class="sb-card ' + (isTarget ? 'sb-card-highlight' : '') + '">' +
          '  <div class="sb-stay-top">' +
          '    <div>' +
          '      <h4 class="sb-card-title">' + esc(st.house) + '</h4>' +
          '      <div class="sb-stay-meta" style="margin-top:0.35rem;margin-bottom:0;">' +
          '        <span>👤 ' + esc(st.holder) + '</span>' +
          '        <span class="sb-tabular">👥 ' + st.guests + ' ' + esc(t('guests_word')) + ' • ' + st.days + ' ' + esc(t('days_word')) + '</span>' +
          '        <span>👩‍🍳 ' + esc(st.cook) + '</span>' +
          '      </div>' +
          '    </div>' +
          '    <span class="sb-badge sb-badge-emerald">' + esc(t('stay_status_active')) + '</span>' +
          '  </div>' +
          '  <div class="sb-cook-link-bar" style="margin-top:0.75rem;">' +
          '    <div>' +
          '      <span style="font-size:0.72rem;color:#78716c;display:block;">' + esc(t('cook_link_label')) + '</span>' +
          '      <span class="sb-cook-code">/e/' + esc(st.code) + '</span>' +
          '    </div>' +
          '    <div class="sb-cook-actions">' +
          '      <button type="button" class="sb-btn sb-btn-outline sb-btn-sm" data-action="copy-link" data-code="' + esc(st.code) + '">' + esc(t('btn_copy_link')) + '</button>' +
          '      <button type="button" class="sb-btn sb-btn-outline sb-btn-sm" data-action="wa-invite" data-code="' + esc(st.code) + '">' + esc(t('btn_whatsapp_invite')) + '</button>' +
          '      <button type="button" class="sb-btn sb-btn-amber sb-btn-sm" data-action="open-menu" data-code="' + esc(st.code) + '"' + btnAttr + '>' + esc(t('btn_open_menu')) + ' →</button>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');

    return formHtml + '<div class="sb-stays-grid">' + staysCards + '</div>';
  }

  function renderCookMenuScreen() {
    var supObj = getSupplierObj(state.activeSupplier);
    var supTabs = SUPPLIERS.map(function (s) {
      var active = state.activeSupplier === s.id;
      var style = active ? ' style="background:' + s.color + ';border-color:' + s.color + ';"' : '';
      return (
        '<button type="button" class="sb-sup-tab ' + (active ? 'is-active' : '') + '" data-sup="' + s.id + '" data-action="select-sup"' + style + '>' +
        '  <span>' + esc(lang === 'en' ? s.en : s.pt) + '</span>' +
        '  <span style="opacity:0.75;font-size:0.7rem;">(' + s.count + ')</span>' +
        '</button>'
      );
    }).join('');

    var kitsHtml = KITS.map(function (k) {
      var applied = !!state.appliedKits[k.id];
      return (
        '<button type="button" class="sb-kit-pill ' + (applied ? 'is-applied' : '') + '" data-action="apply-kit" data-kit="' + k.id + '">' +
        '  <span>' + (applied ? '✓ ' : '+ ') + esc(lang === 'en' ? k.en : k.pt) + '</span>' +
        '</button>'
      );
    }).join('');

    var filteredItems = CATALOG.filter(function (it) {
      return it.sup === state.activeSupplier;
    });

    var cStats = getCarbonaraStats();
    var cPct = Math.round((cStats.doneCount / cStats.total) * 100);
    var cChipsHtml = cStats.items
      .map(function (ci) {
        var supObjChip = getSupplierObj(ci.sup);
        var supLabel = lang === 'en' ? supObjChip.en : supObjChip.pt;
        var itemLabel = lang === 'en' ? ci.shortEn : ci.shortPt;
        var cls = 'sb-carb-chip' + (ci.done ? ' is-done' : '') + (state.activeSupplier === ci.sup ? ' is-cur-sup' : '');
        return (
          '<button type="button" class="' + cls + '" data-action="carbonara-jump" data-sup="' + ci.sup + '" data-item="' + ci.id + '">' +
          '  <span>' + (ci.done ? '✓' : '○') + ' ' + esc(itemLabel) + '</span>' +
          '  <span class="sb-carb-chip-sup">' + esc(supLabel) + '</span>' +
          '</button>'
        );
      })
      .join('');

    var missionBanner = (
      '<div class="sb-carbonara-mission' + (cStats.doneCount === cStats.total ? ' is-complete' : '') + '">' +
      '  <div class="sb-carb-head">' +
      '    <strong class="sb-carb-title">' + esc(t('carbonara_mission_title')) + ' — <span class="sb-tabular">' + cStats.doneCount + '/' + cStats.total + ' ' + esc(t('carbonara_ingredients_word')) + '</span></strong>' +
      '    <span class="sb-carb-sub">' + esc(cStats.doneCount === cStats.total ? t('carbonara_mission_ready') : t('carbonara_mission_hint')) + '</span>' +
      '  </div>' +
      '  <div class="sb-carb-progress-track"><div class="sb-carb-progress-fill" style="width:' + cPct + '%"></div></div>' +
      '  <div class="sb-carb-chips">' + cChipsHtml + '</div>' +
      '</div>'
    );

    var targetIdx = -1;
    for (var fi = 0; fi < filteredItems.length; fi++) {
      var cand = filteredItems[fi];
      var candQty = state.cart[cand.id] ? state.cart[cand.id].qty : 0;
      if (cand.carbonara && candQty === 0) {
        targetIdx = fi;
        break;
      }
    }
    if (targetIdx === -1) targetIdx = 0;

    var itemsHtml = filteredItems
      .map(function (it, idx) {
        var entry = state.cart[it.id];
        var qty = entry ? entry.qty : 0;
        var sim = entry ? entry.similar : true;
        var isTargetPlus = idx === targetIdx;
        var plusAttr = isTargetPlus ? ' data-tour-target="step-4a-add-item-btn"' : '';
        var isCarb = !!it.carbonara;
        var isPulsed = pulsedItemId === it.id;
        return (
          '<div class="sb-item-card ' + (qty > 0 ? 'is-in-cart' : '') + (isCarb ? ' is-carbonara' : '') + (isPulsed ? ' sb-item-pulse' : '') + '" data-item-id="' + it.id + '">' +
          '  <div class="sb-item-head">' +
          '    <div>' +
          '      <div class="sb-item-title-row">' +
          '        <h4 class="sb-item-name">' + esc(lang === 'en' ? it.en : it.pt) + '</h4>' +
          (isCarb ? '        <span class="sb-carb-item-tag">🍝 Carbonara</span>' : '') +
          '      </div>' +
          '      <div class="sb-item-unit sb-tabular">' + esc(it.unit) + ' • ' + formatBRL(it.price) + '/' + esc(it.unit) + '</div>' +
          '    </div>' +
          '    <button type="button" class="sb-similar-toggle ' + (sim ? 'is-on' : '') + '" data-action="toggle-similar" data-item="' + it.id + '">' +
          '      ' + esc(sim ? t('btn_similar_yes') : t('btn_similar_no')) +
          '    </button>' +
          '  </div>' +
          '  <div class="sb-item-controls">' +
          '    <span class="sb-tabular" style="font-size:0.78rem;font-weight:700;color:' + supObj.color + ';">' +
          (qty > 0 ? formatBRL(qty * it.price) : '—') +
          '    </span>' +
          '    <div class="sb-qty-stepper">' +
          '      <button type="button" class="sb-qty-btn" aria-label="-" data-action="qty-minus" data-item="' + it.id + '">−</button>' +
          '      <span class="sb-qty-val sb-tabular">' + qty + '</span>' +
          '      <button type="button" class="sb-qty-btn" aria-label="+" data-action="qty-plus" data-item="' + it.id + '"' + plusAttr + '>+</button>' +
          '    </div>' +
          '  </div>' +
          '</div>'
        );
      })
      .join('');

    var stats = getCartStats();
    var cartLabel = stats.count + ' ' + itemsWord(stats.count) + ' ' + esc(t('summary_selected'));

    // Cook-view mobile banner
    var cookBanner = (
      '<div class="sb-cook-phone-banner">' +
      '  <div class="sb-cook-phone-icon">📱</div>' +
      '  <div>' +
      '    <strong>' + esc(lang === 'en' ? 'Cook\'s Phone View — Chef Camila (No login)' : 'Visão no celular da Cozinheira — Chef Camila (acesso sem login)') + '</strong>' +
      '    <span>' + esc(lang === 'en' ? 'Exclusive WhatsApp link — opens on mobile with no app download or password' : 'Link exclusivo enviado no WhatsApp — abre no celular sem baixar app e sem senha') + '</span>' +
      '  </div>' +
      '</div>'
    );

    return (
      '<div class="sb-app-screen sb-cook-screen">' +
      '  <div class="sb-app-header sb-cook-header">' +
      '    <div class="sb-brand">' +
      '      <span class="sb-brand-icon">🍳</span>' +
      '      <div>' +
      '        <h3 class="sb-brand-name">' + esc(state.stayDraft.house) + '</h3>' +
      '        <p class="sb-brand-sub">/e/' + esc(state.activeStayCode) + ' • ' + esc(t('menu_welcome')) + ' Chef Camila</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="sb-header-right">' +
      '      <span class="sb-user-chip sb-tabular">👥 ' + esc(state.stayDraft.guests) + ' ' + esc(t('guests_word')) + '</span>' +
      '      <button type="button" class="sb-ghost-dark-btn" data-action="back-admin">' + esc(t('btn_back_admin')) + '</button>' +
      '    </div>' +
      '  </div>' +
      cookBanner +
      '  <div class="sb-app-body">' +
      missionBanner +
      '    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">' +
      '      <span style="font-size:0.76rem;font-weight:700;color:#57534e;">⚡ ' + esc(t('kits_label')) + ' ' + esc(state.stayDraft.guests) + ' ' + esc(t('guests_word')) + '):</span>' +
      '      <span style="font-size:0.73rem;color:#78716c;">' + esc(t('menu_catalog_meta')) + '</span>' +
      '    </div>' +
      '    <div class="sb-kits-row">' + kitsHtml + '</div>' +
      '    <div class="sb-supplier-tabs">' + supTabs + '</div>' +
      '    <div class="sb-items-grid">' + itemsHtml + '</div>' +
      '    <div class="sb-bottom-summary">' +
      '      <div class="sb-summary-stats">' +
      '        <strong class="sb-tabular">' + cartLabel + '</strong>' +
      '        <span class="sb-tabular">' + esc(t('summary_est')) + ' ' + formatBRL(stats.total) + '</span>' +
      '      </div>' +
      '      <button type="button" class="sb-btn sb-btn-amber" data-action="send-order" data-tour-target="step-4b-send-order-btn">' +
      '        ' + esc(t('btn_send_order')) + ' (' + stats.count + ') →' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function buildWhatsappText(ord) {
    var grouped = {};
    ord.items.forEach(function (it) {
      if (!grouped[it.sup]) grouped[it.sup] = [];
      grouped[it.sup].push(it);
    });
    var lines = ['*Trancoso Concierge — ' + t('order_word') + ' #' + ord.number + ' (' + ord.house + ')*'];
    Object.keys(grouped).forEach(function (supId) {
      var sup = getSupplierObj(supId);
      lines.push('\n*[' + (lang === 'en' ? sup.en : sup.pt) + ']*');
      grouped[supId].forEach(function (it) {
        lines.push('• ' + it.qty + ' ' + it.unit + ' — ' + (lang === 'en' ? it.en : it.pt));
      });
    });
    return lines.join('\n');
  }

  function renderAdminOrders() {
    var ord = getCurrentOrder();
    if (!ord) {
      if (state.orders.length === 0) {
        return (
          '<div class="sb-card">' +
          '  <p style="margin:0;color:#57534e;font-size:0.9rem;">' + esc(lang === 'en' ? 'No orders submitted yet. Open the cook\'s menu to create Order #1.' : 'Nenhum pedido enviado ainda. Abra o cardápio da estadia para criar o Pedido #1.') + '</p>' +
          '</div>'
        );
      }
      var listHtml = state.orders
        .map(function (o) {
          var badgeCls = o.status === 'finalized' ? 'sb-badge-emerald' : (o.status === 'prep' ? 'sb-badge-sky' : 'sb-badge-amber');
          var statusLbl = o.status === 'finalized' ? t('status_finalized') : (o.status === 'prep' ? t('status_prep') : t('status_pending'));
          var isLatest = o === latestOrder();
          var itemsCount = o.items.length;
          return (
            '<div class="sb-card' + (isLatest ? ' sb-card-highlight' : '') + '">' +
            '  <div class="sb-order-row">' +
            '    <div>' +
            '      <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '        <h4 class="sb-card-title">' + esc(t('order_word')) + ' #' + o.number + ' • ' + esc(o.house) + '</h4>' +
            '        <span class="sb-badge ' + badgeCls + '">' + esc(statusLbl) + '</span>' +
            '      </div>' +
            '      <div class="sb-stay-meta" style="margin-top:0.35rem;margin-bottom:0;">' +
            '        <span>👩‍🍳 ' + esc(o.cook) + '</span>' +
            '        <span class="sb-tabular">📦 ' + itemsCount + ' ' + esc(itemsWord(itemsCount)) + '</span>' +
            '        <span class="sb-tabular">💰 ' + formatBRL(o.totalEstimate) + '</span>' +
            '      </div>' +
            '    </div>' +
            '    <button type="button" class="sb-btn sb-btn-amber" data-action="open-order" data-order="' + esc(o.id) + '"' + (isLatest ? ' data-tour-target="step-5a-open-order-btn"' : '') + '>' +
            '      ' + esc(t('btn_open_order').replace('{n}', String(o.number))) + ' →' +
            '    </button>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('');
      return '<div><h4 style="margin:0 0 0.75rem 0;font-size:0.9rem;color:#57534e;">' + esc(t('orders_queue_title')) + '</h4>' + listHtml + '</div>';
    }

    // Order Detail Workspace
    var isFinalized = ord.status === 'finalized';
    var hasNotes = ord.notes.length > 0;

    var totalNotes = 0;
    var paidGuest = 0;
    var paidConcierge = 0;
    ord.notes.forEach(function (n) {
      totalNotes += n.amount;
      if (n.payer === 'guest') paidGuest += n.amount;
      else paidConcierge += n.amount;
    });

    var phases = [
      { lbl: t('phase_1'), state: 'is-done' },
      { lbl: t('phase_2'), state: (state.tourStep === '5a' || state.tourStep === '5b') ? 'is-active' : 'is-done' },
      { lbl: t('phase_3'), state: isFinalized ? 'is-done' : ((state.tourStep === '6' || state.tourStep === '7') ? 'is-active' : '') },
      { lbl: t('phase_4'), state: isFinalized ? 'is-done' : '' }
    ];
    var stepperHtml = phases
      .map(function (ph) {
        return '<div class="sb-phase-box ' + ph.state + '">' + (ph.state === 'is-done' ? '✓ ' : '● ') + esc(ph.lbl) + '</div>';
      })
      .join('');

    var tabContent = '';

    // Step 5b: items tab with WhatsApp preview + approve button
    if (state.orderDetailTab === 'items') {
      var grouped5b = {};
      ord.items.forEach(function (it) {
        if (!grouped5b[it.sup]) grouped5b[it.sup] = [];
        grouped5b[it.sup].push(it);
      });

      var supGroupsHtml = Object.keys(grouped5b).map(function (supId) {
        var sup = getSupplierObj(supId);
        var supColor = sup.color;
        var supName = lang === 'en' ? sup.en : sup.pt;
        var supItems = grouped5b[supId].map(function (it) {
          return (
            '<tr>' +
            '  <td><strong>' + esc(lang === 'en' ? it.en : it.pt) + '</strong></td>' +
            '  <td class="sb-tabular">' + it.qty + ' ' + esc(it.unit) + '</td>' +
            '  <td class="sb-tabular">' + formatBRL(it.qty * it.price) + '</td>' +
            '</tr>'
          );
        }).join('');
        return (
          '<div style="margin-bottom:0.75rem;">' +
          '  <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">' +
          '    <span class="sb-badge" style="background:' + supColor + ';color:' + (sup.id === 'frios-laticinios' ? '#1c1917' : '#fff') + ';">' + esc(supName) + '</span>' +
          '  </div>' +
          '  <table class="sb-xlsx-table" style="width:100%;">' +
          '    <tbody>' + supItems + '</tbody>' +
          '  </table>' +
          '</div>'
        );
      }).join('');

      var waText = buildWhatsappText(ord);
      var waPreviewHtml = state.showWhatsappPreview
        ? '<div class="sb-whatsapp-box" style="margin-top:0.65rem;">' +
          '  <div style="font-size:0.7rem;font-weight:700;color:#166534;margin-bottom:0.4rem;">📲 ' + esc(t('wa_preview_label')) + '</div>' +
          esc(waText) +
          '</div>'
        : '';

      var supKeys5b = Object.keys(grouped5b);
      var supGroupedText = t('sup_grouped_badge').replace('{n}', String(supKeys5b.length));

      tabContent =
        '<div class="sb-card" style="margin-top:0;">' +
        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.65rem;">' +
        '    <h4 class="sb-card-title">' + esc(t('sup_tab_label')) + '</h4>' +
        '    <span class="sb-badge sb-badge-amber">📦 ' + esc(supGroupedText) + '</span>' +
        '  </div>' +
        '  <div class="sb-xlsx-table-wrap">' + supGroupsHtml + '</div>' +
        '  <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.65rem;flex-wrap:wrap;">' +
        '    <button type="button" class="sb-btn sb-btn-outline sb-btn-sm" data-action="toggle-wa-preview">📲 ' + esc(t('btn_whatsapp_preview')) + '</button>' +
        '    <button type="button" class="sb-btn sb-btn-amber" data-action="approve-send" data-tour-target="step-5b-approve-btn">✅ ' + esc(t('btn_approve_send')) + ' →</button>' +
        '  </div>' +
        waPreviewHtml +
        '</div>';

    } else if (state.orderDetailTab === 'audit') {
      var auditRows = ord.audit
        .map(function (a) {
          return (
            '<div class="sb-check-item" style="cursor:default;">' +
            '  <span>' + esc(lang === 'en' ? a.en : a.pt) + '</span>' +
            '  <strong class="sb-tabular" style="color:#78716c;">' + esc(a.time) + '</strong>' +
            '</div>'
          );
        })
        .join('');
      tabContent = '<div class="sb-card"><h4 class="sb-card-title" style="margin-bottom:0.65rem !important;">' + esc(t('audit_title')) + '</h4><div class="sb-checklist">' + auditRows + '</div></div>';
    } else {
      // Tab: Comprovantes & Notas (Step 6 & 7)
      var checklistHtml = ord.items
        .map(function (it) {
          return (
            '<label class="sb-check-item">' +
            '  <span style="display:flex;align-items:center;gap:0.45rem;">' +
            '    <input type="checkbox" data-action="toggle-item-check" data-item="' + it.id + '" ' + (it.checked ? 'checked' : '') + ' />' +
            '    <span>' + esc(lang === 'en' ? it.en : it.pt) + ' (' + it.qty + ' ' + esc(it.unit) + ')</span>' +
            '  </span>' +
            '  <strong class="sb-tabular">' + formatBRL(it.qty * it.price) + '</strong>' +
            '</label>'
          );
        })
        .join('');

      var supOptions = SUPPLIERS.map(function (s) {
        return '<option value="' + s.id + '"' + (state.nfeDraft.supplier === s.id ? ' selected' : '') + '>' + esc(lang === 'en' ? s.en : s.pt) + '</option>';
      }).join('');

      var notesListHtml = ord.notes
        .map(function (n) {
          return (
            '<div class="sb-nfe-preview">' +
            '  <div>' +
            '    <span class="sb-badge sb-badge-purple">' + esc(t('nfe_mock_badge')) + '</span>' +
            '    <strong style="display:block;font-size:0.86rem;margin-top:0.25rem;color:#3b0764;">' +
            esc(n.nfeNum) + ' • ' + esc(lang === 'en' ? n.supplierEn : n.supplierPt) +
            '    </strong>' +
            '    <span style="font-size:0.74rem;color:#6b21a8;">' + esc(n.date) + '</span>' +
            '  </div>' +
            '  <div style="text-align:right;">' +
            '    <strong class="sb-tabular" style="font-size:0.95rem;color:#1c1917;display:block;">' + formatBRL(n.amount) + '</strong>' +
            '    <span style="font-size:0.72rem;color:#57534e;">' + esc(n.payer === 'guest' ? t('payer_guest') : t('payer_concierge')) + '</span>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('');

      var orderSupIds = [];
      ord.items.forEach(function (it) {
        if (orderSupIds.indexOf(it.sup) === -1) orderSupIds.push(it.sup);
      });
      var orderSuppliers = SUPPLIERS.filter(function (s) {
        return orderSupIds.indexOf(s.id) !== -1;
      });

      var xlsxHtml = isFinalized
        ? '<div class="sb-xlsx-preview" data-tour-target="step-7done-xlsx-card">' +
          '  <div class="sb-xlsx-header-row">' +
          '    <div>' +
          '      <strong style="font-size:0.92rem;color:#065f46;display:block;">📊 ' + esc(t('xlsx_ready_title')) + '</strong>' +
          '      <span style="font-size:0.78rem;color:#047857;">' + esc(t('xlsx_ready_sub')) + '</span>' +
          '    </div>' +
          '    <div class="sb-xlsx-actions-col">' +
          '      <button type="button" class="sb-btn sb-btn-emerald sb-btn-sm" data-action="download-csv">⬇ ' + esc(t('btn_download_xlsx')) + '</button>' +
          '      <button type="button" class="sb-btn sb-btn-excel-preview sb-btn-sm" data-action="open-sheet-preview">👁 ' + esc(t('btn_preview_sheet')) + '</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="sb-xlsx-tabs">' +
          '    <button type="button" class="sb-xlsx-sheet-pill" style="background:#1c1917;" data-action="open-sheet-tab" data-sheet="geral">' + esc(t('sheet_tab_general')) + '</button>' +
          orderSuppliers.map(function (s) {
            var tc = s.id === 'frios-laticinios' ? '#1c1917' : '#ffffff';
            return '<button type="button" class="sb-xlsx-sheet-pill" style="background:' + s.color + ';color:' + tc + ';" data-action="open-sheet-tab" data-sheet="' + s.id + '">' + esc(lang === 'en' ? s.en : s.pt) + '</button>';
          }).join('') +
          '  </div>' +
          '</div>'
        : '';

      tabContent =
        '<div class="sb-fin-cards">' +
        '  <div class="sb-fin-card"><span>' + esc(t('fin_total_notes')) + '</span><strong class="sb-tabular">' + formatBRL(totalNotes) + '</strong></div>' +
        '  <div class="sb-fin-card"><span>' + esc(t('fin_paid_guest')) + '</span><strong class="sb-tabular" style="color:#059669;">' + formatBRL(paidGuest) + '</strong></div>' +
        '  <div class="sb-fin-card"><span>' + esc(t('fin_paid_concierge')) + '</span><strong class="sb-tabular" style="color:#9333ea;">' + formatBRL(paidConcierge) + '</strong></div>' +
        '</div>' +
        '<div class="sb-two-pane">' +
        '  <div class="sb-card">' +
        '    <h4 class="sb-card-title" style="margin-bottom:0.65rem !important;">' + esc(t('checklist_title')) + '</h4>' +
        '    <div class="sb-checklist">' + checklistHtml + '</div>' +
        '  </div>' +
        '  <form class="sb-card" id="sb-nfe-form">' +
        '    <h4 class="sb-card-title" style="margin-bottom:0.65rem !important;">' + esc(t('nfe_form_title')) + '</h4>' +
        '    <div class="sb-form-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0;">' +
        '      <div class="sb-field sb-campo-obrig">' + rotuloCampo(t('field_supplier'), 'sb-nfe-sup', true) + '<select id="sb-nfe-sup" class="sb-select" required>' + supOptions + '</select></div>' +
        '      <div class="sb-field sb-campo-obrig">' + rotuloCampo(t('field_nfe_val'), 'sb-nfe-amt', true) + '<input id="sb-nfe-amt" class="sb-input sb-tabular" type="text" inputmode="decimal" required value="' + esc(state.nfeDraft.amount) + '" /></div>' +
        '      <div class="sb-field"><label for="sb-nfe-date">' + esc(t('field_nfe_date')) + '</label><input id="sb-nfe-date" class="sb-input sb-tabular" type="date" value="' + esc(state.nfeDraft.date) + '" /></div>' +
        '      <div class="sb-field sb-campo-obrig">' + rotuloCampo(t('field_payer'), 'sb-nfe-payer', true) + '<select id="sb-nfe-payer" class="sb-select" required>' +
        '        <option value="guest"' + (state.nfeDraft.payer === 'guest' ? ' selected' : '') + '>' + esc(t('payer_guest')) + '</option>' +
        '        <option value="concierge"' + (state.nfeDraft.payer === 'concierge' ? ' selected' : '') + '>' + esc(t('payer_concierge')) + '</option>' +
        '      </select></div>' +
        '    </div>' +
        '    <button type="submit" class="sb-btn sb-btn-purple sb-btn-full" data-tour-target="step-6-attach-nfe-btn">📎 ' + esc(t('btn_attach_nfe')) + '</button>' +
        '  </form>' +
        '</div>' +
        notesListHtml +
        xlsxHtml;
    }

    var finalBadge = isFinalized
      ? '<span class="sb-badge sb-badge-emerald">' + esc(t('status_finalized')) + '</span>'
      : '<span class="sb-badge sb-badge-sky">' + esc(t('status_prep')) + '</span>';

    var closeOrderBtn = !isFinalized
      ? '<button type="button" class="sb-btn sb-btn-emerald" data-action="close-order" data-tour-target="step-7-close-order-btn">✓ ' + esc(t('btn_close_order')) + '</button>'
      : '<span class="sb-badge sb-badge-emerald" style="padding:0.45rem 0.85rem;font-size:0.8rem;">' + esc(t('status_finalized')) + '</span>';

    return (
      '<div class="sb-card">' +
      '  <div class="sb-order-row" style="margin-bottom:0.85rem;">' +
      '    <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">' +
      '      <button type="button" class="sb-btn sb-btn-outline sb-btn-sm" data-action="back-orders-list">' + esc(t('btn_back_list')) + '</button>' +
      '      <h4 class="sb-card-title">' + esc(t('order_word')) + ' #' + ord.number + ' • ' + esc(ord.house) + '</h4>' +
      '      ' + finalBadge +
      '    </div>' +
      '    <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
      '      ' + closeOrderBtn +
      '    </div>' +
      '  </div>' +
      '  <div class="sb-stepper-4" style="margin-bottom:0.85rem;">' + stepperHtml + '</div>' +
      '  <div class="sb-detail-tabs" style="margin-top:0.5rem;">' +
      '    <button type="button" class="sb-detail-tab ' + (state.orderDetailTab === 'items' ? 'is-active' : '') + '" data-action="order-tab" data-tab="items">' + esc(t('dtab_items')) + '</button>' +
      '    <button type="button" class="sb-detail-tab is-purple ' + (state.orderDetailTab === 'notes' ? 'is-active' : '') + '" data-action="order-tab" data-tab="notes">' + esc(t('dtab_notes')) + ' (' + ord.notes.length + ')</button>' +
      '    <button type="button" class="sb-detail-tab ' + (state.orderDetailTab === 'audit' ? 'is-active' : '') + '" data-action="order-tab" data-tab="audit">' + esc(t('dtab_audit')) + '</button>' +
      '  </div>' +
      '</div>' +
      tabContent +
      (hasNotes && state.orderDetailTab !== 'notes' ? '<div style="text-align:right;"><button type="button" class="sb-btn sb-btn-purple sb-btn-sm" data-action="order-tab" data-tab="notes">' + esc(t('dtab_notes')) + '</button></div>' : '')
    );
  }

  function renderAdminScreen() {
    var bodyContent = state.adminTab === 'stays' ? renderAdminStays() : renderAdminOrders();

    var staysActions = state.adminTab === 'stays'
      ? '<div class="sb-subfilters">' +
        '  <button type="button" class="sb-chip-btn ' + (state.stayFilter === 'active' ? 'is-active' : '') + '" data-action="stay-filter" data-val="active">' + esc(t('filter_active')) + '</button>' +
        '  <button type="button" class="sb-btn sb-btn-dark sb-btn-sm" data-action="toggle-new-stay">' + esc(t('btn_new_stay')) + '</button>' +
        '</div>'
      : '';

    return (
      '<div class="sb-app-screen">' +
      renderAdminHeader() +
      '<div class="sb-app-body">' +
      '  <div class="sb-admin-tabs">' +
      '    <div class="sb-tab-group">' +
      '      <button type="button" class="sb-tab-btn ' + (state.adminTab === 'stays' ? 'is-active' : '') + '" data-action="admin-tab" data-tab="stays">' +
      '        ' + esc(t('tab_stays')) + ' <span class="sb-count-pill">' + state.stays.length + '</span>' +
      '      </button>' +
      '      <button type="button" class="sb-tab-btn ' + (state.adminTab === 'orders' ? 'is-active' : '') + '" data-action="admin-tab" data-tab="orders">' +
      '        ' + esc(t('tab_orders')) + ' <span class="sb-count-pill">' + state.orders.length + '</span>' +
      '      </button>' +
      '    </div>' +
      staysActions +
      '  </div>' +
      bodyContent +
      '</div>' +
      '</div>'
    );
  }

  /* ---- Authentic Excel-Style Sheet Preview Modal ---- */
  function renderSheetPreviewModal() {
    if (!state.showSheetModal) return '';
    var ord = getCurrentOrder() || latestOrder();
    if (!ord) return '';

    var orderSupIds = [];
    ord.items.forEach(function (it) {
      if (orderSupIds.indexOf(it.sup) === -1) orderSupIds.push(it.sup);
    });
    var orderSuppliers = SUPPLIERS.filter(function (s) {
      return orderSupIds.indexOf(s.id) !== -1;
    });

    var activeTab = state.activeSheetTab || 'geral';
    if (activeTab !== 'geral' && orderSupIds.indexOf(activeTab) === -1) {
      activeTab = 'geral';
    }

    var visibleItems = activeTab === 'geral'
      ? ord.items
      : ord.items.filter(function (it) { return it.sup === activeTab; });

    var itemsSum = 0;
    visibleItems.forEach(function (it) {
      itemsSum += it.qty * it.price;
    });

    var totalNotes = 0;
    var paidGuest = 0;
    var paidConcierge = 0;
    ord.notes.forEach(function (n) {
      if (activeTab === 'geral' || n.supplierId === activeTab) {
        totalNotes += n.amount;
        if (n.payer === 'guest') paidGuest += n.amount;
        else paidConcierge += n.amount;
      }
    });

    var rowsHtml = '';
    var rowNum = 1;
    rowsHtml +=
      '<tr class="sb-xl-header-row">' +
      '  <td class="sb-xl-rownum">' + (rowNum++) + '</td>' +
      '  <th>' + esc(t('sheet_col_sup')) + '</th>' +
      '  <th>' + esc(t('sheet_col_item')) + '</th>' +
      '  <th class="sb-xl-num">' + esc(t('sheet_col_qty')) + '</th>' +
      '  <th>' + esc(t('sheet_col_unit')) + '</th>' +
      '  <th class="sb-xl-num">' + esc(t('sheet_col_est')) + '</th>' +
      '  <th>' + esc(t('sheet_col_note')) + '</th>' +
      '</tr>';

    visibleItems.forEach(function (it) {
      var sup = getSupplierObj(it.sup);
      var supLabel = lang === 'en' ? sup.en : sup.pt;
      var supTextColor = sup.id === 'frios-laticinios' ? '#1c1917' : '#ffffff';
      var simLabel = it.similar
        ? (lang === 'en' ? 'Subst. OK' : 'Aceita similar')
        : (lang === 'en' ? 'Exact only' : 'Sem similar');
      rowsHtml +=
        '<tr>' +
        '  <td class="sb-xl-rownum">' + (rowNum++) + '</td>' +
        '  <td><span class="sb-xl-sup-tag" style="background:' + sup.color + ';color:' + supTextColor + ';">' + esc(supLabel) + '</span></td>' +
        '  <td><strong>' + esc(lang === 'en' ? it.en : it.pt) + '</strong></td>' +
        '  <td class="sb-xl-num sb-tabular">' + it.qty + '</td>' +
        '  <td>' + esc(it.unit) + '</td>' +
        '  <td class="sb-xl-num sb-tabular">' + formatBRL(it.qty * it.price) + '</td>' +
        '  <td class="sb-xl-muted">' + esc(simLabel) + '</td>' +
        '</tr>';
    });

    var lastItemRow = Math.max(2, rowNum - 1);
    var totalRowNum = rowNum++;
    rowsHtml +=
      '<tr class="sb-xl-total-row">' +
      '  <td class="sb-xl-rownum">' + totalRowNum + '</td>' +
      '  <td colspan="4"><strong>' + esc(t('sheet_row_total_est')) + '</strong></td>' +
      '  <td class="sb-xl-num sb-tabular"><strong>' + formatBRL(itemsSum) + '</strong></td>' +
      '  <td class="sb-xl-muted sb-tabular">=SUM(E2:E' + lastItemRow + ')</td>' +
      '</tr>';

    if (totalNotes > 0) {
      rowsHtml +=
        '<tr class="sb-xl-summary-row">' +
        '  <td class="sb-xl-rownum">' + (rowNum++) + '</td>' +
        '  <td colspan="4">' + esc(t('sheet_row_total_notes')) + '</td>' +
        '  <td class="sb-xl-num sb-tabular"><strong>' + formatBRL(totalNotes) + '</strong></td>' +
        '  <td>' + esc(ord.notes.length + ' NF-e') + '</td>' +
        '</tr>' +
        '<tr class="sb-xl-summary-row">' +
        '  <td class="sb-xl-rownum">' + (rowNum++) + '</td>' +
        '  <td colspan="4">' + esc(t('sheet_row_paid_guest')) + '</td>' +
        '  <td class="sb-xl-num sb-tabular" style="color:#059669;"><strong>' + formatBRL(paidGuest) + '</strong></td>' +
        '  <td><span class="sb-xl-payer-pill is-guest">' + esc(lang === 'en' ? 'Guest' : 'Hóspede') + '</span></td>' +
        '</tr>' +
        '<tr class="sb-xl-summary-row">' +
        '  <td class="sb-xl-rownum">' + (rowNum++) + '</td>' +
        '  <td colspan="4">' + esc(t('sheet_row_paid_concierge')) + '</td>' +
        '  <td class="sb-xl-num sb-tabular" style="color:#9333ea;"><strong>' + formatBRL(paidConcierge) + '</strong></td>' +
        '  <td><span class="sb-xl-payer-pill is-concierge">Concierge</span></td>' +
        '</tr>';
    }

    var sheetTabsHtml =
      '<button type="button" class="sb-xl-sheet-tab ' + (activeTab === 'geral' ? 'is-active' : '') + '" data-action="select-sheet-tab" data-sheet="geral">' +
      '  <span class="sb-xl-tab-dot" style="background:#107c41;"></span>' +
      '  <span>' + esc(t('sheet_tab_general')) + '</span>' +
      '</button>' +
      orderSuppliers.map(function (s) {
        var isAct = activeTab === s.id;
        return (
          '<button type="button" class="sb-xl-sheet-tab ' + (isAct ? 'is-active' : '') + '" data-action="select-sheet-tab" data-sheet="' + s.id + '">' +
          '  <span class="sb-xl-tab-dot" style="background:' + s.color + ';"></span>' +
          '  <span>' + esc(lang === 'en' ? s.en : s.pt) + '</span>' +
          '</button>'
        );
      }).join('');

    return (
      '<div class="sb-excel-backdrop" role="dialog" aria-modal="true" aria-labelledby="sb-xl-title">' +
      '  <div class="sb-excel-window">' +
      '    <div class="sb-xl-topbar">' +
      '      <div class="sb-xl-title-group">' +
      '        <span class="sb-xl-icon">X</span>' +
      '        <strong id="sb-xl-title">' + esc(t('sheet_modal_title')) + '</strong>' +
      '        <span class="sb-xl-badge">ExcelJS</span>' +
      '      </div>' +
      '      <div class="sb-xl-top-actions">' +
      '        <button type="button" class="sb-xl-top-btn" data-action="download-csv">⬇ ' + esc(t('btn_download_xlsx')) + '</button>' +
      '        <button type="button" class="sb-xl-close-btn" data-action="close-sheet-preview">✕ ' + esc(t('sheet_close_btn')) + '</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="sb-xl-formulabar">' +
      '      <span class="sb-xl-namebox">E' + totalRowNum + '</span>' +
      '      <span class="sb-xl-fx">fx</span>' +
      '      <span class="sb-xl-formula-text">=SUM(E2:E' + lastItemRow + ') &nbsp;→&nbsp; <strong>' + formatBRL(itemsSum) + '</strong></span>' +
      '    </div>' +
      '    <div class="sb-xl-grid-wrap">' +
      '      <table class="sb-xl-grid">' +
      '        <thead>' +
      '          <tr>' +
      '            <th class="sb-xl-corner"></th>' +
      '            <th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th>' +
      '          </tr>' +
      '        </thead>' +
      '        <tbody>' + rowsHtml + '</tbody>' +
      '      </table>' +
      '    </div>' +
      '    <div class="sb-xl-tabs-bar" role="tablist" aria-label="Worksheet tabs">' + sheetTabsHtml + '</div>' +
      '  </div>' +
      '</div>'
    );
  }

  /* ---- Balão do guia (formato do gui-balao do Cassiano), sempre dentro do palco ---- */
  function textoPasso() {
    var d = I18N[lang] || I18N.pt;
    if (state.tourStep === '4b') {
      var c = getCarbonaraStats();
      return c.doneCount === c.total ? d.g_4b_full : d.g_4b_partial.replace('{n}', String(c.doneCount));
    }
    var ord = latestOrder();
    return (d.g_steps[state.tourStep] || d.g_steps['1']).replace('{n}', String(ord ? ord.number : 1));
  }

  function renderMicroBalloon() {
    if (!state || state.showSheetModal) return '';
    var d = I18N[lang] || I18N.pt;
    var abre = '<aside class="sb-coachmark" id="sb-coachmark" data-placement="bottom" aria-live="polite">' +
      '<div class="sb-coachmark-arrow" aria-hidden="true"></div>';
    if (state.mode === 'auto') {
      var idx = Math.max(0, Math.min(AUTOPLAY_STEPS.length - 1, state.autoPlayIndex || 0));
      var sc = d.auto_ns_scenes[idx];
      if (!sc || !AUTOPLAY_STEPS[idx].target) return '';
      return abre +
        '<span class="sb-bal-etapa">' + esc(sc.mb) + '</span>' +
        '<p class="sb-bal-texto">' + esc(sc.desc) + '</p>' +
        '</aside>';
    }
    if (state.helpDone) {
      return abre.replace('data-placement="bottom"', 'data-placement="center"') +
        '<span class="sb-bal-etapa">' + esc(t('cycle_done')) + '</span>' +
        '<p class="sb-bal-texto">' + d.g_done + '</p>' +
        '<div class="sb-bal-acoes"><button type="button" class="sb-bal-btn prim" data-action="guide-ok">' + esc(t('g_ok')) + '</button></div>' +
        '</aside>';
    }
    if (state.guideOff || isCycleDone() || state.guideDismissed[state.tourStep]) return '';
    var n = getStepNumber(state.tourStep);
    return abre +
      '<span class="sb-bal-etapa">' + esc(t('step_word') + ' ' + n + ' ' + t('of_word') + ' 7 · ' + d.steps[n - 1]) + '</span>' +
      '<p class="sb-bal-texto" data-bal-texto>' + textoPasso() + '</p>' +
      '<div class="sb-bal-acoes" data-bal-acoes>' +
      '<button type="button" class="sb-bal-btn prim" data-action="guide-ok">' + esc(t('g_ok')) + '</button>' +
      '<button type="button" class="sb-bal-btn" data-action="guide-skip">' + esc(t('g_skip')) + '</button>' +
      '</div>' +
      '</aside>';
  }

  /* Alvo do passo não está na tela atual (o visitante navegou): o balão oferece voltar ao passo. */
  function ajustarBalaoSemAlvo(cm) {
    if (!cm || state.mode !== 'concierge' || state.helpDone) return;
    var n = getStepNumber(state.tourStep);
    var texto = cm.querySelector('[data-bal-texto]');
    var acoes = cm.querySelector('[data-bal-acoes]');
    if (!texto || !acoes) return;
    texto.textContent = t('g_other_screen');
    acoes.innerHTML =
      '<button type="button" class="sb-bal-btn prim" data-action="guide-return">' + esc(t('g_back_to_step').replace('{n}', String(n))) + '</button>' +
      '<button type="button" class="sb-bal-btn" data-action="guide-skip">' + esc(t('g_skip')) + '</button>';
  }

  function renderFesta() {
    if (!state || state.mode !== 'concierge' || !state.festa) return '';
    var d = I18N[lang] || I18N.pt;
    var n = state.festa;
    var botao = n === 7
      ? '<button type="button" class="sb-bal-btn" data-action="festa-restart">' + esc(t('festa_restart')) + '</button>'
      : '<button type="button" class="sb-bal-btn" data-action="festa-go">' + esc(t('g_go_step').replace('{n}', String(n + 1))) + '</button>';
    return (
      '<div class="sb-festa" role="status">' +
      '  <span class="sb-festa-txt">' + esc(d.festa[String(n)] || '') + '</span>' +
      botao +
      '  <button type="button" class="sb-bal-btn" data-action="festa-close">' + esc(t('g_close')) + '</button>' +
      '</div>'
    );
  }

  function renderMeGuie() {
    if (!state || state.mode !== 'concierge') return '';
    return '<button type="button" class="sb-me-guie" data-action="guide-help" aria-label="' + esc(t('g_help_aria')) + '"><span>' + esc(t('g_help')) + '</span></button>';
  }


  /* ---- Animated Visual Cursor (Auto-Play only) ---- */
  function renderAutoCursor() {
    if (!state || state.autoPlayStatus !== 'running' || state.showSheetModal) {
      return '';
    }
    return (
      '<div class="sb-auto-cursor" id="sb-auto-cursor" aria-hidden="true">' +
      '  <span class="sb-auto-cursor-ring"></span>' +
      '  <svg class="sb-auto-cursor-svg" width="24" height="24" viewBox="0 0 24 24" fill="none">' +
      '    <path d="M5 3L19 12.2L12.4 13.8L9.6 20.4L5 3Z" fill="#FFFFFF" stroke="#0B1220" stroke-width="2" stroke-linejoin="round"/>' +
      '  </svg>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     Alvo do passo, posição do balão e rolagem (dentro do palco e, só por ação
     do visitante, da página)
     ------------------------------------------------------------------------ */
  function q(sel) { return rootEl ? rootEl.querySelector(sel) : null; }

  function getActiveTargetSelector() {
    if (!state) return null;
    if (state.mode === 'auto') {
      var sceneIdx = Math.max(0, Math.min(AUTOPLAY_STEPS.length - 1, state.autoPlayIndex || 0));
      var scene = AUTOPLAY_STEPS[sceneIdx];
      return scene && scene.target ? scene.target : null;
    }
    switch (state.tourStep) {
      case '1': return '[data-tour-target="step-1-login-btn"]';
      case '2': return '[data-tour-target="step-2-save-stay-btn"]';
      case '3': return '[data-tour-target="step-3-open-menu-btn"]';
      case '4a': return '[data-tour-target="step-4a-add-item-btn"]';
      case '4b': return '[data-tour-target="step-4b-send-order-btn"]';
      case '5a': return '[data-tour-target="step-5a-open-order-btn"]';
      case '5b': return '[data-tour-target="step-5b-approve-btn"]';
      case '6': return '[data-tour-target="step-6-attach-nfe-btn"]';
      case '7': return '[data-tour-target="step-7-close-order-btn"]';
      case '7done': return state.sheetSeen ? null : '[data-action="open-sheet-preview"]';
      default: return null;
    }
  }

  function alvoAtual() {
    if (!state || state.showSheetModal) return null;
    var sel = getActiveTargetSelector();
    var el = sel ? q('.sb-stage ' + sel) : null;
    if (!el) return null;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? el : null;
  }

  function rectsOverlap(a, b, pad) {
    var p = pad || 0;
    return !(a.r + p <= b.l || a.l - p >= b.r || a.b + p <= b.t || a.t - p >= b.b);
  }

  /* Retângulo do elemento em coordenadas do conteúdo do palco (o palco é o contêiner de rolagem). */
  function rectNoPalco(el, stage) {
    var sR = stage.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    return {
      l: r.left - sR.left - stage.clientLeft + stage.scrollLeft,
      t: r.top - sR.top - stage.clientTop + stage.scrollTop,
      w: r.width,
      h: r.height
    };
  }

  function caixa(l, t, w, h) { return { l: l, t: t, r: l + w, b: t + h }; }

  function clamp(val, min, max) {
    if (max < min) return min;
    return Math.max(min, Math.min(max, val));
  }

  function alvoFixoNoPalco(alvo) {
    var bar = alvo && alvo.closest('.sb-bottom-summary');
    return !!(bar && window.getComputedStyle(bar).position === 'sticky');
  }

  /* Espaço livre no canto de baixo do palco (o "Me guie" fica ali). */
  function reservaBaixo() {
    return state && state.mode === 'concierge' ? 60 : 8;
  }

  /* "Me guie" fica no canto da moldura; se cobrir o alvo do passo (comum no celular), vai para o
     outro canto e, se ainda cobrir, some até o alvo sair dali. */
  function ajustarMeGuie(alvo) {
    var b = q('.sb-me-guie'); if (!b) return;
    b.classList.remove('is-esquerda', 'is-oculto');
    if (!alvo) return;
    var cobre = function () { var r = alvo.getBoundingClientRect(), m = b.getBoundingClientRect(); return !(m.right < r.left - 6 || m.left > r.right + 6 || m.bottom < r.top - 6 || m.top > r.bottom + 6); };
    if (!cobre()) return;
    b.classList.add('is-esquerda');
    if (cobre()) { b.classList.remove('is-esquerda'); b.classList.add('is-oculto'); }
  }
  /* Destaque amarelo no alvo + balão com seta apontando para ele. stDestino: scrollTop final do palco. */
  function posicionarBalao(stDestino) {
    if (!rootEl || !state) return;
    var stage = q('.sb-stage');
    if (!stage) return;
    rootEl.querySelectorAll('.sb-tour-highlight').forEach(function (el) { el.classList.remove('sb-tour-highlight'); });
    var alvo = alvoAtual();
    if (alvo && (state.mode === 'auto' || !state.guideOff)) alvo.classList.add('sb-tour-highlight');
    ajustarMeGuie(alvo);

    var cm = q('#sb-coachmark');
    if (!cm) return;
    if (!alvo) ajustarBalaoSemAlvo(cm);

    var sw = stage.clientWidth;
    var sh = stage.clientHeight;
    var sl = stage.scrollLeft;
    var st = typeof stDestino === 'number' ? stDestino : stage.scrollTop;
    cm.style.maxWidth = Math.max(180, Math.min(320, sw - 16)) + 'px';
    var cw = cm.offsetWidth;
    var ch = cm.offsetHeight;
    var M = 8;
    var vis = { l: sl + M, t: st + M, r: sl + sw - M, b: st + sh - M };

    if (!alvo) {
      cm.setAttribute('data-placement', 'center');
      cm.style.left = Math.round(sl + Math.max(M, (sw - cw) / 2)) + 'px';
      cm.style.top = Math.round(st + 12) + 'px';
      return;
    }

    var a = rectNoPalco(alvo, stage);
    var ab = caixa(a.l, a.t, a.w, a.h);
    var gap = 12;

    // Obstáculos: controles do palco, o "Me guie", a comemoração, o aviso e os botões fixos da página.
    var sR = stage.getBoundingClientRect();
    var obst = [];
    rootEl.querySelectorAll('.sb-stage button, .sb-stage input, .sb-stage select, .sb-stage .sb-check-item').forEach(function (el) {
      if (el === alvo || alvo.contains(el) || el.contains(alvo) || cm.contains(el)) return;
      var r = rectNoPalco(el, stage);
      if (r.w > 0 && r.h > 0) obst.push({ b: caixa(r.l, r.t, r.w, r.h), peso: 40 });
    });
    var fixos = '.sb-me-guie, .sb-festa, .sb-toast, .btn-hamburger, #floating-whatsapp-btn:not(.is-cover-hidden), #floating-iamigo-btn:not(.is-cover-hidden), #iamigo-callout:not(.is-cover-hidden)';
    document.querySelectorAll(fixos).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || window.getComputedStyle(el).visibility === 'hidden') return;
      var l = r.left - sR.left - stage.clientLeft + sl;
      var tt = r.top - sR.top - stage.clientTop + st;
      obst.push({ b: caixa(l, tt, r.width, r.height), peso: 120 });
    });

    var alvoVisivel = ab.b > vis.t && ab.t < vis.b;
    var cx = a.l + a.w / 2;
    var leftC = clamp(cx - cw / 2, vis.l, vis.r - cw);
    var cands = [
      { lado: 'bottom', l: leftC, t: ab.b + gap },
      { lado: 'top', l: leftC, t: ab.t - ch - gap }
    ];
    if (sw >= 640 && !alvoFixoNoPalco(alvo)) {
      var topoLado = clamp(a.t + a.h / 2 - ch / 2, vis.t, vis.b - ch);
      cands.push({ lado: 'right', l: ab.r + gap, t: topoLado });
      cands.push({ lado: 'left', l: ab.l - cw - gap, t: topoLado });
    }
    cands.forEach(function (c, i) {
      var b = caixa(c.l, c.t, cw, ch);
      var dentro = b.l >= vis.l - 1 && b.r <= vis.r + 1 && b.t >= vis.t - 1 && b.b <= vis.b + 1;
      var pts = (dentro ? 1000 : 0) - (rectsOverlap(b, ab, 4) ? 3000 : 0) - i * 3;
      obst.forEach(function (o) { if (rectsOverlap(b, o.b, 2)) pts -= o.peso; });
      c.pts = pts;
      c.dentro = dentro;
    });
    cands.sort(function (x, y) { return y.pts - x.pts; });
    var best = cands[0];
    var fl = best.l;
    var ft = best.t;
    var lado = best.lado;
    if (!best.dentro && alvoVisivel) {
      // Nada cabe inteiro: prende o balão na área visível, do lado com mais espaço, sem cobrir o alvo.
      var espacoCima = ab.t - vis.t;
      var espacoBaixo = vis.b - ab.b;
      lado = espacoBaixo >= espacoCima ? 'bottom' : 'top';
      fl = leftC;
      ft = lado === 'bottom' ? clamp(ab.b + gap, vis.t, vis.b - ch) : clamp(ab.t - ch - gap, vis.t, vis.b - ch);
      if (rectsOverlap(caixa(fl, ft, cw, ch), ab, 2)) ft = lado === 'bottom' ? ab.b + gap : ab.t - ch - gap;
    }

    cm.setAttribute('data-placement', lado);
    cm.style.left = Math.round(fl) + 'px';
    cm.style.top = Math.round(ft) + 'px';
    if (lado === 'top' || lado === 'bottom') {
      cm.style.setProperty('--arrow-left', Math.round(clamp(cx - fl, 16, cw - 16)) + 'px');
    } else {
      cm.style.setProperty('--arrow-top', Math.round(clamp(a.t + a.h / 2 - ft, 16, ch - 16)) + 'px');
    }
  }

  function agendarBalao() {
    if (rafBalao !== null) return;
    rafBalao = requestAnimationFrame(function () {
      rafBalao = null;
      posicionarBalao();
    });
  }

  /* Rola só DENTRO do palco para mostrar o alvo (e o espaço do balão). Devolve o scrollTop final. */
  function rolarPalcoAte(alvo, extra, suave) {
    var stage = q('.sb-stage');
    if (!stage) return 0;
    var st = stage.scrollTop;
    if (!alvo || alvoFixoNoPalco(alvo)) return st;
    var cm = q('#sb-coachmark');
    var ch = cm ? cm.offsetHeight + 16 : 0;
    var a = rectNoPalco(alvo, stage);
    var topo = a.t - 12;
    var base = a.t + a.h + 12;
    if (extra) {
      var e = rectNoPalco(extra, stage);
      topo = Math.min(topo, e.t - 12);
      base = Math.max(base, e.t + e.h + 12);
    }
    var H = stage.clientHeight - reservaBaixo();
    function cabeEm(s, t0, b0) { return t0 >= s && b0 <= s + H; }
    // Já está bom: alvo visível e espaço para o balão embaixo ou em cima.
    if (cabeEm(st, topo, base) && (cabeEm(st, topo, base + ch) || cabeEm(st, topo - ch, base))) return st;
    function destinoPara(t0, b0) {
      if (b0 - t0 > H) return t0;
      if (t0 < st) return t0;
      if (b0 > st + H) return b0 - H;
      return st;
    }
    var d1 = destinoPara(topo, base + ch);
    var d2 = destinoPara(topo - ch, base);
    var destino = Math.abs(d1 - st) <= Math.abs(d2 - st) ? d1 : d2;
    destino = Math.round(clamp(destino, 0, Math.max(0, stage.scrollHeight - stage.clientHeight)));
    if (destino !== st) {
      try { stage.scrollTo({ top: destino, behavior: suave && !reduzido ? 'smooth' : 'auto' }); } catch (err) { stage.scrollTop = destino; }
    }
    return destino;
  }

  function scrollAutoPlayFocus(stepDef) {
    var stage = q('.sb-stage');
    if (!stage || !state) return;
    if (stepDef.focusOverlay || state.showSheetModal) {
      stage.scrollTop = 0;
      posicionarBalao();
      return;
    }
    var target = stepDef.target ? q(stepDef.target) : null;
    var extra = stepDef.focusExtra ? q(stepDef.focusExtra) : null;
    var destino = rolarPalcoAte(target, extra, getAutoPlayScale() >= 0.25);
    posicionarBalao(destino);
  }

  /* Botão fixo do menu (celular) cobre o topo da tela: a moldura fica abaixo dele. */
  function reservaTopo() {
    var h = document.querySelector('.btn-hamburger');
    if (!h) return 0;
    var r = h.getBoundingClientRect();
    var cs = window.getComputedStyle(h);
    if (r.width === 0 || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05 || r.top > 120 || r.bottom <= 0) return 0;
    return Math.round(r.bottom + 6);
  }

  function rolarPagina(el, offset) {
    var loco = document.documentElement.classList.contains('has-scroll-smooth') &&
      typeof scroll !== 'undefined' && scroll && typeof scroll.scrollTo === 'function';
    try {
      if (loco) {
        if (typeof scroll.update === 'function') scroll.update();
        scroll.scrollTo(el, { offset: offset, duration: reduzido ? 10 : 700, disableLerp: reduzido });
        return;
      }
      var r = el.getBoundingClientRect();
      var y = Math.max(0, Math.round((window.scrollY || window.pageYOffset || 0) + r.top + offset));
      window.scrollTo({ top: y, behavior: reduzido ? 'auto' : 'smooth' });
    } catch (e) {
      el.scrollIntoView();
    }
  }

  function piscar(el) {
    if (!el) return;
    el.classList.add('sb-foco');
    setTimeout(function () { el.classList.remove('sb-foco'); }, 1300);
  }

  /* A página acompanha (como o focarPalco do Cassiano): traz a moldura inteira para a tela,
     centralizada quando cabe. Só é chamada como consequência de uma ação do visitante. */
  function trazerMolduraParaTela(forcar) {
    var shell = q('.sb-shell');
    if (!shell) return;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var res = reservaTopo();
    var r = shell.getBoundingClientRect();
    var dentro = r.top >= res - 4 && r.bottom <= vh + 4;
    if (dentro) {
      if (forcar) piscar(shell);
      return;
    }
    var rRoot = rootEl.getBoundingClientRect();
    var alvoEl = shell;
    var rr = r;
    if (rRoot.height <= vh - res - 16) { alvoEl = rootEl; rr = rRoot; }
    var cabe = rr.height <= vh - res - 8;
    var off = cabe ? -Math.round(res + (vh - res - rr.height) / 2) : -(res + 8);
    rolarPagina(alvoEl, off);
    piscar(shell);
  }

  /* focar(): primeiro rola dentro do palco; depois, se for ação do visitante e a moldura
     não estiver inteira na tela, rola a página. Nunca rola a página na demo automática. */
  function focar(opts) {
    opts = opts || {};
    if (!rootEl || !state) return;
    var destino = rolarPalcoAte(alvoAtual(), null, false);
    posicionarBalao(destino);
    if (opts.pagina && state.mode === 'concierge') trazerMolduraParaTela(!!opts.forcar);
  }

  function alvoForaDoPalco(alvo) {
    var stage = q('.sb-stage');
    if (!stage || !alvo) return false;
    var s = stage.getBoundingClientRect();
    var r = alvo.getBoundingClientRect();
    return r.top < s.top + 4 || r.bottom > s.bottom - 4;
  }

  /* Alturas medidas para a moldura caber na tela (svh no CSS). */
  function medir() {
    if (!rootEl) return;
    var chrome = q('.sb-chrome');
    var tour = q('.gcsb-tour');
    var chH = chrome ? chrome.offsetHeight : 52;
    var largo = (window.innerWidth || 1280) >= 768;
    var fixo = (largo ? 0 : reservaTopo()) + chH + (largo && tour ? tour.offsetHeight + 12 : 0) + 24;
    rootEl.style.setProperty('--sb-chrome-h', chH + 'px');
    rootEl.style.setProperty('--sb-fixo', Math.round(fixo) + 'px');
  }

  /* I.Amigo, WhatsApp e o balão do I.Amigo não podem cobrir o palco (em qualquer largura). */
  var FLUTUANTES = '#floating-whatsapp-btn, #floating-iamigo-btn, #iamigo-callout';
  var timerFlutuantes = null;
  function ocultarFlutuantes() {
    var stage = rootEl && !rootEl.hidden ? q('.sb-stage') : null;
    var s = stage ? stage.getBoundingClientRect() : null;
    document.querySelectorAll(FLUTUANTES).forEach(function (el) {
      var cobre = false;
      if (s) {
        el.classList.remove('gcsb-oculto');
        var r = el.getBoundingClientRect();
        cobre = r.width > 0 && r.right > s.left - 8 && r.left < s.right + 8 && r.bottom > s.top - 8 && r.top < s.bottom + 8;
      }
      el.classList.toggle('gcsb-oculto', cobre);
    });
    if (s && !timerFlutuantes) timerFlutuantes = setInterval(ocultarFlutuantes, 500);
    if (!s && timerFlutuantes) { clearInterval(timerFlutuantes); timerFlutuantes = null; }
  }

  function syncLocomotiveHeight() {
    if (rafLoco !== null) return;
    rafLoco = requestAnimationFrame(function () {
      rafLoco = null;
      if (typeof scroll !== 'undefined' && scroll && typeof scroll.update === 'function') {
        try { scroll.update(); } catch (e) {}
      }
      if (typeof ScrollTrigger !== 'undefined') {
        try { ScrollTrigger.refresh(); } catch (e) {}
      }
    });
  }

  /* ---- Foco: depois do render, volta ao controle equivalente (±, abas, botão do passo) ---- */
  var ATRIBUTOS_FOCO = ['data-item', 'data-sup', 'data-tab', 'data-kit', 'data-sheet', 'data-order', 'data-profile', 'data-code', 'data-val'];
  function chaveFoco() {
    var el = document.activeElement;
    if (!el || !rootEl || !rootEl.contains(el)) return null;
    if (el.id) return '#' + el.id;
    var a = el.getAttribute('data-action');
    if (!a) return el.classList.contains('sb-stage') ? '.sb-stage' : '';
    var sel = '[data-action="' + a + '"]';
    ATRIBUTOS_FOCO.forEach(function (k) {
      var v = el.getAttribute(k);
      if (v !== null) sel += '[' + k + '="' + v.replace(/"/g, '') + '"]';
    });
    return sel;
  }
  function restaurarFoco(chave) {
    if (chave === null) return;
    var el = chave ? q(chave) : null;
    if (!el) el = alvoAtual() || q('#sb-coachmark .sb-bal-btn.prim') || q('.sb-stage');
    if (el && typeof el.focus === 'function') {
      try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    }
  }

  /* ------------------------------------------------------------------------
     Render principal
     ------------------------------------------------------------------------ */
  function render() {
    if (!rootEl || !state) return;
    var chave = chaveFoco();
    var prevStage = rootEl.querySelector('.sb-stage');
    var prevStageScrollTop = prevStage ? (prevStage.scrollTop || 0) : 0;

    var screenHtml = '';
    if (state.screen === 'login') screenHtml = renderLoginScreen();
    else if (state.screen === 'menu') screenHtml = renderCookMenuScreen();
    else screenHtml = renderAdminScreen();

    // A comemoração some quando o visitante avança mais um passo.
    if (state.festa) {
      if (state.festaStep === null || state.festaStep === undefined) state.festaStep = state.tourStep;
      else if (state.festaStep !== state.tourStep) state.festa = null;
    }
    var toastHtml = state.toast ? '<div class="sb-toast" role="status">' + esc(state.toast) + '</div>' : '';
    var cStats = getCarbonaraStats();
    var hasModal = !!state.showSheetModal;

    rootEl.setAttribute('data-modo', state.mode);
    rootEl.innerHTML =
      renderTopBar() +
      '<div class="sb-shell" data-mode="' + esc(state.mode) + '" data-autoplay="' + esc(state.autoPlayStatus) + '" data-tour-step="' + esc(state.tourStep) + '" data-carbonara-count="' + cStats.doneCount + '">' +
      renderChrome() +
      '  <div class="sb-stage' + (hasModal ? ' has-overlay' : '') + '" role="region" aria-label="' + esc(t('stage_label')) + '" tabindex="-1">' +
      screenHtml +
      renderAutoCursor() +
      renderMicroBalloon() +
      renderSheetPreviewModal() +
      '  </div>' +
      toastHtml +
      renderFesta() +
      renderMeGuie() +
      '</div>';

    medir();
    var newStage = rootEl.querySelector('.sb-stage');
    if (newStage) {
      if (hasModal) newStage.scrollTop = 0;
      else if (lastRenderedScreen === state.screen) newStage.scrollTop = prevStageScrollTop;
    }
    lastRenderedScreen = hasModal ? 'modal' : state.screen;

    syncAutoCursorInitialPos();
    restaurarFoco(chave);

    // A página acompanha o balão: se o alvo mudou ou saiu do palco, focar() (só no modo Concierge).
    var alvo = alvoAtual();
    var chaveAlvo = (getActiveTargetSelector() || 'nenhum') + '|' + state.tourStep + '|' + state.screen + '|' + (hasModal ? 1 : 0);
    var mudou = chaveAlvo !== ultimoAlvo;
    ultimoAlvo = chaveAlvo;
    if (state.mode === 'concierge' && (mudou || alvoForaDoPalco(alvo))) focar({ pagina: acaoDoVisitante });
    else {
      posicionarBalao();
      // Clique do visitante com a moldura cortada (ele rolou a página): a moldura volta inteira.
      if (state.mode === 'concierge' && acaoDoVisitante) trazerMolduraParaTela(false);
    }
    ocultarFlutuantes();
    syncLocomotiveHeight();
  }

  /* ------------------------------------------------------------------------
     Entrar / sair (mesmo papel do entrarDono/sairDono do Cassiano)
     ------------------------------------------------------------------------ */
  function secao() { return document.getElementById('sandbox-showcase'); }

  function iniciar(modo) {
    rootEl = document.getElementById('compras-sandbox-root');
    var sec = secao();
    if (!rootEl || !sec) return;
    lang = resolveLanguage();
    bindSandboxEvents();
    clearAutoPlayTimers();
    var escolha = sec.querySelector('[data-gcsb-escolha]');
    var card = sec.querySelector('[data-gcsb-concierge]');
    var agora = sec.querySelector('[data-gcsb-agora]');
    if (card) card.classList.remove('is-agora');
    if (agora) agora.hidden = true;
    if (escolha) escolha.hidden = true;
    rootEl.hidden = false;
    sec.setAttribute('data-modo', modo === 'auto' ? 'auto' : 'concierge');
    ultimoAlvo = null;
    lastRenderedScreen = null;
    observarVisibilidade();
    acaoDoVisitante = true;
    try {
      if (modo === 'auto') {
        if (state && state.mode === 'concierge') estadoGuardado = state;
        startAutoPlay();
        trazerMolduraParaTela(true);   // uma vez, no clique em "Assistir"; depois a demo nunca rola a página
      } else {
        if (!state || state.mode !== 'concierge') state = estadoGuardado || createInitialState('concierge');
        estadoGuardado = null;
        render();
        focar({ pagina: true, forcar: true });
        restaurarFoco('');
      }
    } finally {
      acaoDoVisitante = false;
    }
  }

  function sair(fimDaDemo) {
    clearAutoPlayTimers();
    if (festaTimer) { clearTimeout(festaTimer); festaTimer = null; }
    var sec = secao();
    var veioDoAuto = !!state && state.mode === 'auto';
    if (veioDoAuto) state = estadoGuardado;   // a demo automática não guarda nada; o progresso do Concierge fica
    if (state) state.festa = null;
    estadoGuardado = null;
    if (rootEl) { rootEl.hidden = true; rootEl.innerHTML = ''; }
    ocultarFlutuantes();
    if (!sec) return;
    sec.removeAttribute('data-modo');
    var escolha = sec.querySelector('[data-gcsb-escolha]');
    var card = sec.querySelector('[data-gcsb-concierge]');
    var agora = sec.querySelector('[data-gcsb-agora]');
    if (escolha) escolha.hidden = false;
    if (fimDaDemo && card) {
      card.classList.add('is-agora');
      if (agora) agora.hidden = false;
    }
    syncLocomotiveHeight();
    var foco = sec.querySelector(fimDaDemo || !veioDoAuto ? '[data-gcsb-modo="concierge"]' : '[data-gcsb-modo="auto"]');
    if (foco) { try { foco.focus({ preventScroll: true }); } catch (e) { foco.focus(); } }
    // Ao voltar para a escolha, só rola se ela não estiver na tela.
    if (escolha) {
      var vh = window.innerHeight || 800;
      var r = escolha.getBoundingClientRect();
      if (r.top < reservaTopo() - 4 || r.top > vh - 120) {
        setTimeout(function () { rolarPagina(escolha, -(reservaTopo() + 24)); }, 30);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Eventos (delegação no contêiner do sandbox)
     ------------------------------------------------------------------------ */
  function confirmarReset() {
    if (!state.resetConfirm) {
      state.resetConfirm = true;
      render();
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        if (state && state.resetConfirm) { state.resetConfirm = false; render(); }
      }, 4000);
      return;
    }
    if (resetTimer) clearTimeout(resetTimer);
    state = createInitialState('concierge');
    ultimoAlvo = null;
    showToast(t('reset_done'));
  }

  function abrirPlanilha(aba) {
    state.showSheetModal = true;
    state.activeSheetTab = aba || 'geral';
    clearToast();
    if (state.mode === 'concierge' && state.tourStep === '7done' && !state.sheetSeen) {
      state.sheetSeen = true;
      comemorar(7);
    }
    render();
  }

  function executar(action, btn) {
    switch (action) {
      case 'tour-prev': handleTourPrev(); break;
      case 'guide-ok':
        if (state.helpDone) state.helpDone = false;
        else state.guideDismissed[state.tourStep] = true;
        render();
        break;
      case 'guide-skip':
        state.guideOff = true;
        state.helpDone = false;
        render();
        break;
      case 'guide-help':
        state.guideOff = false;
        state.guideDismissed = {};
        state.helpDone = isCycleDone();
        render();
        focar({ pagina: true, forcar: true });
        break;
      case 'guide-return': returnToCurrentStep(); break;
      case 'festa-go': {
        state.festa = null;
        state.guideDismissed[state.tourStep] = false;
        render();
        focar({ pagina: true, forcar: true });
        var alvo = alvoAtual();
        if (alvo) { try { alvo.focus({ preventScroll: true }); } catch (e) { alvo.focus(); } }
        break;
      }
      case 'festa-close': {
        state.festa = null;
        var f = q('.sb-festa');
        if (f) f.remove();
        restaurarFoco('');
        break;
      }
      case 'festa-restart':
        state = createInitialState('concierge');
        ultimoAlvo = null;
        render();
        break;
      case 'reset': confirmarReset(); break;
      case 'watch-auto': iniciar('auto'); break;
      case 'open-sheet-preview': abrirPlanilha('geral'); break;
      case 'open-sheet-tab': abrirPlanilha(btn.getAttribute('data-sheet') || 'geral'); break;
      case 'close-sheet-preview':
        state.showSheetModal = false;
        render();
        break;
      case 'select-sheet-tab':
        state.activeSheetTab = btn.getAttribute('data-sheet') || 'geral';
        render();
        break;
      case 'carbonara-jump': {
        var targetSup = btn.getAttribute('data-sup');
        var targetItem = btn.getAttribute('data-item');
        if (targetSup) state.activeSupplier = targetSup;
        pulsedItemId = targetItem || null;
        if (pulseItemTimer) clearTimeout(pulseItemTimer);
        pulseItemTimer = setTimeout(function () {
          pulsedItemId = null;
          var el = rootEl && rootEl.querySelector('.sb-item-card.sb-item-pulse');
          if (el) el.classList.remove('sb-item-pulse');
        }, 1400);
        render();
        break;
      }
      case 'select-profile': {
        state.selectedProfile = btn.getAttribute('data-profile');
        var prof = PROFILES.find(function (p) { return p.id === state.selectedProfile; });
        if (prof) state.loginUser = prof.user;
        render();
        break;
      }
      case 'logout':
        state.screen = 'login';
        clearToast();
        state.tourStep = '1';
        render();
        break;
      case 'admin-tab':
        state.adminTab = btn.getAttribute('data-tab');
        if (state.adminTab === 'orders' && state.orders.length > 0 && state.tourStep === '3') state.tourStep = '5a';
        render();
        break;
      case 'toggle-new-stay':
        state.showNewStayForm = !state.showNewStayForm;
        render();
        break;
      case 'copy-link': showToast(t('toast_link_copied')); break;
      case 'wa-invite': showToast(t('toast_wa_invite')); break;
      case 'open-menu': doOpenMenu(btn.getAttribute('data-code')); break;
      case 'back-admin':
        state.screen = 'admin';
        state.adminTab = state.orders.length > 0 ? 'orders' : 'stays';
        clearToast();
        render();
        break;
      case 'apply-kit': doApplyKit(btn.getAttribute('data-kit')); break;
      case 'select-sup':
        state.activeSupplier = btn.getAttribute('data-sup');
        render();
        break;
      case 'qty-plus': doChangeQty(btn.getAttribute('data-item'), 1); break;
      case 'qty-minus': doChangeQty(btn.getAttribute('data-item'), -1); break;
      case 'toggle-similar': {
        var id = btn.getAttribute('data-item');
        if (!state.cart[id]) state.cart[id] = { qty: 0, similar: true };
        state.cart[id].similar = !state.cart[id].similar;
        render();
        break;
      }
      case 'send-order': doSendOrder(); break;
      case 'open-order': doOpenOrder(btn.getAttribute('data-order')); break;
      case 'approve-send': doApproveAndSend(); break;
      case 'back-orders-list':
        state.selectedOrderId = null;
        render();
        break;
      case 'order-tab':
        state.orderDetailTab = btn.getAttribute('data-tab');
        render();
        break;
      case 'toggle-wa-preview':
        state.showWhatsappPreview = !state.showWhatsappPreview;
        render();
        break;
      case 'close-order': doCloseOrder(); break;
      case 'download-csv': downloadDemoCsv(); break;
      case 'stay-filter':
        state.stayFilter = btn.getAttribute('data-val');
        render();
        break;
      default:
        break;
    }
  }

  /* O palco rola por dentro; a roda do mouse não deve rolar a página ao mesmo tempo (Locomotive). */
  function podeRolar(el, dy) {
    while (el && el !== rootEl) {
      if (el.scrollHeight > el.clientHeight + 1) {
        var oy = window.getComputedStyle(el).overflowY;
        if (oy === 'auto' || oy === 'scroll') {
          if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
          if (dy < 0 && el.scrollTop > 0) return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  }

  function bindSandboxEvents() {
    if (!rootEl || rootEl._sbBound) return;
    rootEl._sbBound = true;

    // o alvo se move quando o palco rola: reavalia o canto do "Me guie"
    rootEl.addEventListener('scroll', function (e) { if (e.target && e.target.classList && e.target.classList.contains('sb-stage') && state && state.mode === 'concierge') ajustarMeGuie(alvoAtual()); }, true);
    // a comemoração some no primeiro clique fora dela (não fica cobrindo o topo do palco)
    rootEl.addEventListener('click', function (e) {
      if (!state || !state.festa || (e.target.closest && e.target.closest('.sb-festa'))) return;
      state.festa = null; if (festaTimer) { clearTimeout(festaTimer); festaTimer = null; }
      var f = rootEl.querySelector('.sb-festa'); if (f) f.remove();
    }, true);
    rootEl.addEventListener('click', function (e) {
      if (!state) return;
      var btn = e.target.closest('[data-action]');
      var action = btn ? btn.getAttribute('data-action') : null;
      if (action === 'exit') { sair(false); return; }
      if (state.mode === 'auto') {
        if (action === 'toggle-autoplay') { toggleAutoPlay(); return; }
        // Na demo automática, tocar no palco só pausa (nada muda nos dados).
        if (e.target.closest('.sb-stage')) {
          e.preventDefault();
          pauseAutoPlay('usuario');
        }
        return;
      }
      if (!btn) return;
      if (btn.tagName === 'INPUT') return;   // checkboxes: tratados no "change"
      acaoDoVisitante = true;
      try { executar(action, btn); } finally { acaoDoVisitante = false; }
    });

    rootEl.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state || state.mode === 'auto') return;
      acaoDoVisitante = true;
      try {
        if (e.target && e.target.id === 'sb-login-form') doLogin();
        else if (e.target && e.target.id === 'sb-new-stay-form') doSaveStay();
        else if (e.target && e.target.id === 'sb-nfe-form') doAttachMockNfe();
      } finally {
        acaoDoVisitante = false;
      }
    });

    rootEl.addEventListener('input', function (e) {
      var id = e.target && e.target.id;
      if (!id || !state) return;
      if (id === 'sb-login-user') state.loginUser = e.target.value;
      else if (id === 'sb-login-pass') state.loginPass = e.target.value;
      else if (id === 'sb-stay-house') state.stayDraft.house = e.target.value;
      else if (id === 'sb-stay-guests') state.stayDraft.guests = e.target.value;
      else if (id === 'sb-stay-checkin') state.stayDraft.checkin = e.target.value;
      else if (id === 'sb-stay-checkout') state.stayDraft.checkout = e.target.value;
      else if (id === 'sb-stay-holder') state.stayDraft.holder = e.target.value;
      else if (id === 'sb-stay-notes') state.stayDraft.notes = e.target.value;
      else if (id === 'sb-nfe-amt') state.nfeDraft.amount = e.target.value;
      else if (id === 'sb-nfe-date') state.nfeDraft.date = e.target.value;
    });

    rootEl.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || !state) return;
      if (target.id === 'sb-nfe-sup') state.nfeDraft.supplier = target.value;
      else if (target.id === 'sb-nfe-payer') state.nfeDraft.payer = target.value;
      else if (target.getAttribute('data-action') === 'toggle-item-check') {
        var ord = getCurrentOrder();
        var itemId = target.getAttribute('data-item');
        if (ord) {
          ord.items.forEach(function (it) {
            if (it.id === itemId) it.checked = target.checked;
          });
        }
      }
    });

    rootEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state && state.showSheetModal && state.mode === 'concierge') {
        e.preventDefault();
        state.showSheetModal = false;
        render();
      }
    });

    rootEl.addEventListener('wheel', function (e) {
      if (podeRolar(e.target, e.deltaY)) e.stopPropagation();
    }, { passive: true });

    // Rolagem dentro do palco: o balão acompanha (o "Enviar pedido" fica preso no rodapé do cardápio).
    rootEl.addEventListener('scroll', agendarBalao, { passive: true, capture: true });
  }

  /* ------------------------------------------------------------------------
     Idioma e inicialização
     ------------------------------------------------------------------------ */
  function resolveLanguage() {
    if (typeof window.portfolioGetLanguage === 'function') {
      return window.portfolioGetLanguage() === 'en' ? 'en' : 'pt';
    }
    try {
      return localStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'pt';
    } catch (e) {
      return 'pt';
    }
  }

  window.addEventListener('portfolio:langchange', function (e) {
    var nextLang = e && e.detail && e.detail.lang === 'en' ? 'en' : 'pt';
    if (nextLang === lang) return;
    lang = nextLang;
    if (rootEl && !rootEl.hidden && state) render();
  });

  window.addEventListener('resize', function () {
    if (!rootEl || rootEl.hidden || !state) return;
    medir();
    agendarBalao();
  }, { passive: true });

  window.ComprasSandbox = {
    iniciar: iniciar,
    sair: function () { sair(false); }
  };
})();
