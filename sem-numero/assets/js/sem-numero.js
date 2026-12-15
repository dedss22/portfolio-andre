/* ==========================================================================
   S/N (Sem Número) — Script Interativo da Página Exclusiva
   Vanilla JS | i18n sincronizado (portfolio_lang) | Zero dependências externas
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio_lang';

  const I18N = {
    pt: {
      page_title: 'S/N — Sem Número · Laboratório de Mídia com IA | André Carvalho',
      meta_desc: 'S/N (Sem Número): estúdio editorial e laboratório de mídia criada com Inteligência Artificial por André Carvalho. Direção visual própria 60-30-10.',
      back_portfolio_full: '← andrecarvalhodev.com.br',
      back_portfolio_short: '← Portfólio',
      nav_manifesto: 'Manifesto',
      nav_format: 'O Formato',
      nav_motion: 'Vinhetas',
      nav_system: 'Direção 07',
      nav_archive: 'Edições',

      hero_pill: 'LABORATÓRIO DE MÍDIA COM IA • @SEMNUMERO.ED',
      hero_code: 'ENDEREÇO S/N // DIREÇÃO 07',
      hero_h1_pre: 'Onde moram as ideias que',
      hero_h1_italic: 'recusam',
      hero_h1_post: 'número de porta.',
      hero_lead: 'Um estúdio editorial e laboratório visual autoral onde Inteligência Artificial atua como câmera e a curadoria humana assina o corte. Ficção breve, objetos improváveis e ensaios culturais amarrados por uma direção de arte própria.',
      hero_cta_motion: 'Assistir às Vinhetas ↓',
      hero_cta_editions: 'Explorar Edições ↓',
      hero_meta_1_k: 'AUTORIA:',
      hero_meta_1_v: 'André Carvalho',
      hero_meta_2_k: 'VOZ:',
      hero_meta_2_v: 'Ironia seca + reflexão real',
      hero_meta_3_k: 'MÍDIA:',
      hero_meta_3_v: 'Google Flow · Carrosséis · 35mm',
      stamp_btn: 'Carimbar remessa',
      stamp_dispatch: 'REMESSA',
      stamp_status_ready: 'PRONTO PARA DESPACHO',
      stamp_status_done: 'CARIMBADA • PORTE LIVRE',

      sec2_index: '02 // MANIFESTO & PROCESSO',
      sec2_note: 'IA COMO CÂMERA • CURADORIA COMO VOZ',
      sec2_h2_pre: 'Temas livres. Estética',
      sec2_h2_italic: 'inegociável',
      sec2_h2_post: '.',
      sec2_p1: 'A maioria dos projetos de mídia feita com IA sofre do mesmo sintoma: cada post parece ter vindo de um planeta diferente. O Sem Número nasce do princípio oposto — o assunto pode ir de um andar pulado no elevador até um objeto esquecido no fim de uma estrada, mas o universo tátil permanece rigorosamente o mesmo.',
      sec2_p2: 'Em vez de esconder o processo, cada edição trata a publicação como uma remessa de correio clandestino: papel algodão, carvão quente, grão analógico e um único ponto de terracota.',
      sec2_quote: '“Onde moram as ideias que recusam número de porta — mas nunca recusam direção de arte.”',
      sec2_cite: 'Manifesto 00 // @semnumero.ed',
      pipe_1_n: '01 // BRIEF',
      pipe_1_t: 'Ideia Solta',
      pipe_1_d: 'Uma pergunta absurda ou detalhe do cotidiano vira brief e objeto recorrente da edição.',
      pipe_2_n: '02 // LOCK',
      pipe_2_t: 'Roteiro & Style Lock',
      pipe_2_d: 'Prompts travados para luz prática, textura 35mm e um único detalhe físico em terracota.',
      pipe_3_n: '03 // CÂMERA IA',
      pipe_3_t: 'Geração IA (Flow)',
      pipe_3_d: 'Clipes em 9:16 gerados no Google Flow (Veo) + lâminas visuais estruturadas para leitura rápida.',
      pipe_4_n: '04 // CORTE',
      pipe_4_t: 'Corte & Carimbo S/N',
      pipe_4_d: 'Micro-carimbo na entrada, color grading de película e vinheta postal oficial no fechamento.',

      sec3_index: '03 // ANATOMIA DE UMA EDIÇÃO · ESTUDO ED. 01',
      sec3_note: '1 IDEIA → 1 LINHA COMPLETA NO GRID (3 COLUNAS)',
      sec3_h2_pre: 'As 3 peças da',
      sec3_h2_italic: 'Edição 01',
      ed01_title: 'DOSSIÊ ENDEREÇO S/N: Onde moram as coisas que o CEP não alcança',
      ed01_desc: 'Uma investigação visual sobre placas de rodovia marcadas com “S/N”, elevadores que pulam o 13º andar, discos promocionais não numerados e a liberdade silenciosa de existir fora do cadastro.',
      ed01_pill: 'TEMA INAUGURAL',
      tab_col1: '01 · Reel',
      tab_col2: '02 · Ilustrativo',
      tab_col3: '03 · Artigo',
      col1_pill: 'COLUNA 01 // REEL',
      col1_title: 'Filme Curto com Micro-Carimbo',
      col1_desc: 'Cena 1 já entra em movimento no segundo 0.0 para não derrubar retenção: o micro-carimbo entra por cima (1.4s) e a vinheta postal fecha os últimos 2.4s.',
      col1_cta: 'Ver player ↓',
      col2_pill: 'COLUNA 02 // ILUSTRATIVO',
      col2_title: 'Arte Protagonista + Selo',
      col2_desc: 'Alternância entre fotografia/arte Full-Bleed carimbada e moldura picotada de selo postal para fichas técnicas irônicas.',
      col2_s1_top: 'MODO A • FULL-BLEED',
      col2_s1_title: 'O marco de estrada que não aponta para lugar nenhum.',
      col2_s1_desc: 'Arte gerada com Style Lock 35mm + detalhe terracota nativo na cena.',
      col2_s1_foot: 'ED. 01 // CAPA',
      col2_s2_top: 'MODO B • SELO PICOTADO',
      col2_s2_kicker: 'FICHA TÉCNICA IRÔNICA',
      col2_s2_title: 'Objeto: Botão S/N',
      col2_s2_desc: 'Instalado entre o 12º e o 14º andar. Não consta na planta aprovada pela prefeitura, mas acende em âmbar terracota toda terça-feira.',
      col2_s2_foot_l: 'CORREIO CLANDESTINO',
      col2_s2_foot_r: 'PORTE: LIVRE',
      col2_s3_top: 'FECHAMENTO // DEBATE',
      col2_s3_q_pre: '“Qual lugar da sua cidade merecia uma placa ',
      col2_s3_q_end: '?”',
      col2_s3_foot: 'ARQUIVO CULT',
      col3_pill: 'COLUNA 03 // ARTIGO',
      col3_title: 'Micro-Ensaio em Papel & Carvão',
      col3_desc: 'Leitura limpa em Papel Algodão (#F2EDE4) com o característico Slide 04 em quebra dark (#141312) para a frase de virada.',
      col3_s1_top: 'SLIDE 01 • CAPA PAPEL',
      col3_s1_pill: 'ENSAIO 01',
      col3_s1_title: 'A estranha paz de existir fora do cadastro oficial.',
      col3_s1_desc: 'Por que tudo que tem número parece resolvido — e tudo que leva “S/N” ainda guarda história.',
      col3_s1_foot: 'DESLIZE PARA LER →',
      col3_s2_top: 'SLIDE 04 • QUEBRA DARK',
      col3_s2_q_pre: '“Numerar é tentar domesticar o ',
      col3_s2_q_hi: 'acaso',
      col3_s2_q_post: ' antes mesmo de conhecê-lo.”',
      col3_s3_top: 'SLIDE 07 • SÍNTESE',
      col3_s3_t1: '01. Sem CEP fixo',
      col3_s3_d1: 'Temas abertos sem virar conta genérica de curiosidades.',
      col3_s3_t2: '02. Direção única',
      col3_s3_d2: 'Mesmo papel, mesmo carvão, mesmo carimbo em cada remessa.',
      prev_btn: '← Ant.',
      next_btn: 'Próx. →',

      sec4_index: '04 // SALA DE PROJEÇÃO 9:16',
      sec4_note: 'VINHETAS OFICIAIS RENDERIZADAS EM 1080×1920 @ 30FPS',
      sec4_h2_pre: 'Movimento tátil para',
      sec4_h2_italic: 'abrir e assinar',
      sec4_h2_post: 'o quadro.',
      btn_replay: '↺ Reproduzir',
      btn_sound_off: 'Som: Desligado',
      btn_sound_on: 'Som: Ligado',

      sec5_index: '05 // DIREÇÃO VISUAL 07 TRAVADA',
      sec5_note: 'REGRA 60-30-10 • ZERO BRANCO PURO • ZERO PRETO PURO • ZERO NEON',
      sec5_h2_pre: 'Paleta, tipografia e',
      sec5_h2_italic: 'assinaturas vetoriais',
      sec5_copy_hint: 'Clique em qualquer bloco de cor para copiar o HEX.',
      swatch_copy: 'COPIAR',
      swatch_structure: 'ESTRUTURA',
      sw1_name: 'Papel Algodão',
      sw1_desc: 'Base clara, leitura de artigos e molduras de selo.',
      sw2_name: 'Carvão Quente',
      sw2_desc: 'Base cinema, quebra dark e selo escuro.',
      sw3_name: 'Grafite',
      sw3_desc: 'Corpo de texto longo e planos secundários.',
      sw4_name: 'Areia / Taupe',
      sw4_desc: 'Fios 1px, picotes, grades e metadados.',
      sw5_name: 'Terracota Editorial',
      sw5_desc: 'Acento único: carimbos, barra / e destaques.',
      spec_label: 'ESPÉCIME TIPOGRÁFICO VIVO',
      spec_paper: 'Fundo Papel',
      spec_charcoal: 'Fundo Carvão',
      spec_sample_pre: 'O endereço é',
      spec_sample_italic: 'invisível',
      spec_sample_post: 'para quem só lê CEP.',
      spec_r1_k: 'DISPLAY & CORPO // BRICOLAGE GROTESQUE 800/400',
      spec_r1_v: 'Aa Bb Cc — S/N Correio Editorial',
      spec_r2_k: 'ÊNFASE POÉTICA // INSTRUMENT SERIF ITALIC',
      spec_r2_v: 'Sem Número · Porte Livre',
      spec_r3_k: 'METADADOS & SELOS // SPACE MONO 400/700',
      brandbook_cta: 'Ver Brandbook Técnico & 13 SVGs ↗',

      sec6_index: '06 // ARQUIVO DE EDIÇÕES',
      sec6_note: 'CATÁLOGO MODULAR • PRONTO PARA NOVAS REMESSAS',
      sec6_h2_pre: 'Arquivo aberto de',
      sec6_h2_italic: 'remessas',

      footer_title: 'Sem Número',
      footer_sub: 'Laboratório autoral de mídia com IA e direção editorial por André Carvalho.',
      footer_col_sn: 'Projeto S/N',
      footer_brandbook: 'Brandbook Oficial 07 ↗',
      footer_col_site: 'andrecarvalhodev.com.br',
      footer_home: 'Início do Portfólio',
      footer_work: 'Todos os Projetos',
      footer_about: 'Sobre André Carvalho',
      footer_contact: 'Entrar em Contato',
      footer_copy_l: 'S/N (SEM NÚMERO) • @SEMNUMERO.ED • PORTE: LIVRE',
      footer_copy_r: 'PALETA TRAVADA: #F2EDE4 • #141312 • #2A2826 • #A89F91 • #C84B28',
      copied: 'COPIADO ✓'
    },
    en: {
      page_title: 'S/N — Sem Número · AI Media Lab | André Carvalho',
      meta_desc: 'S/N (Sem Número): an independent AI-powered editorial media studio and art-direction lab by André Carvalho.',
      back_portfolio_full: '← andrecarvalhodev.com.br',
      back_portfolio_short: '← Portfolio',
      nav_manifesto: 'Manifesto',
      nav_format: 'The Format',
      nav_motion: 'Motion',
      nav_system: 'Direction 07',
      nav_archive: 'Issues',

      hero_pill: 'AI MEDIA LAB • @SEMNUMERO.ED',
      hero_code: 'ADDRESS S/N // DIRECTION 07',
      hero_h1_pre: 'Where ideas live when they',
      hero_h1_italic: 'refuse',
      hero_h1_post: 'a street number.',
      hero_lead: 'An authored editorial studio and visual lab where AI acts as the camera and human art direction signs the final cut. Short fiction, unlikely objects, and cultural micro-essays bound by one locked aesthetic.',
      hero_cta_motion: 'Watch Motion Bumpers ↓',
      hero_cta_editions: 'Explore Issues ↓',
      hero_meta_1_k: 'CREATED BY:',
      hero_meta_1_v: 'André Carvalho',
      hero_meta_2_k: 'VOICE:',
      hero_meta_2_v: 'Dry irony + genuine reflection',
      hero_meta_3_k: 'MEDIUM:',
      hero_meta_3_v: 'Google Flow · Carousels · 35mm',
      stamp_btn: 'Stamp dispatch',
      stamp_dispatch: 'DISPATCH',
      stamp_status_ready: 'READY FOR DISPATCH',
      stamp_status_done: 'STAMPED • POSTAGE FREE',

      sec2_index: '02 // MANIFESTO & PIPELINE',
      sec2_note: 'AI AS CAMERA • CURATION AS VOICE',
      sec2_h2_pre: 'Open themes. An',
      sec2_h2_italic: 'uncompromising',
      sec2_h2_post: ' aesthetic.',
      sec2_p1: 'Most AI media projects suffer from the same symptom: every post looks like it came from a different planet. Sem Número starts from the opposite rule — topics can roam from a skipped elevator floor to a roadside milestone, while the tactile visual world stays tightly locked.',
      sec2_p2: 'Instead of hiding the craft, every issue treats publishing like an underground postal dispatch: cotton paper, warm charcoal, analog film grain, and a single terracotta accent.',
      sec2_quote: '“Where ideas live when they refuse a street number — yet never refuse art direction.”',
      sec2_cite: 'Manifesto 00 // @semnumero.ed',
      pipe_1_n: '01 // BRIEF',
      pipe_1_t: 'Raw Idea',
      pipe_1_d: 'An absurd question or everyday detail becomes the issue brief and recurring physical subject.',
      pipe_2_n: '02 // LOCK',
      pipe_2_t: 'Script & Style Lock',
      pipe_2_d: 'Locked prompts enforcing practical lighting, 35mm grain, and one terracotta physical detail.',
      pipe_3_n: '03 // AI CAMERA',
      pipe_3_t: 'AI Generation (Flow)',
      pipe_3_d: '9:16 clips generated in Google Flow (Veo) paired with clean visual plates built for mobile reading.',
      pipe_4_n: '04 // CUT',
      pipe_4_t: '35mm Cut & S/N Stamp',
      pipe_4_d: 'Transparent intro micro-stamp, film grading, and official perforated postal outro bumper.',

      sec3_index: '03 // ANATOMY OF AN ISSUE · ED. 01 STUDY',
      sec3_note: '1 IDEA → 1 FULL ROW ON THE GRID (3 COLUMNS)',
      sec3_h2_pre: 'The 3 pieces of',
      sec3_h2_italic: 'Issue 01',
      ed01_title: 'ADDRESS S/N DOSSIER: Where things live beyond postal codes',
      ed01_desc: 'A visual investigation into highway signs marked “S/N”, elevators skipping the 13th floor, unnumbered promo records, and the quiet freedom of living off the official register.',
      ed01_pill: 'INAUGURAL THEME',
      tab_col1: '01 · Reel',
      tab_col2: '02 · Illustrated',
      tab_col3: '03 · Essay',
      col1_pill: 'COLUMN 01 // REEL',
      col1_title: 'Short Film + Micro-Stamp',
      col1_desc: 'Scene 1 starts alive at 0.0s to protect retention: the transparent micro-stamp overlays at 0.14s (1.4s total) and the postal bumper closes the final 2.4s.',
      col1_cta: 'Watch player ↓',
      col2_pill: 'COLUMN 02 // ILLUSTRATED',
      col2_title: 'Hero Art + Postal Frame',
      col2_desc: 'Alternating between full-bleed stamped scenes and perforated postal frames for dry, ironic spec sheets.',
      col2_s1_top: 'MODE A • FULL-BLEED',
      col2_s1_title: 'The highway milestone pointing nowhere at all.',
      col2_s1_desc: 'Artwork generated with Style Lock 35mm + native terracotta detail in the shot.',
      col2_s1_foot: 'ED. 01 // COVER',
      col2_s2_top: 'MODE B • POSTAL FRAME',
      col2_s2_kicker: 'IRONIC SPEC SHEET',
      col2_s2_title: 'Object: S/N Button',
      col2_s2_desc: 'Installed between the 12th and 14th floor. Missing from city hall blueprints, yet glowing terracotta-amber every Tuesday.',
      col2_s2_foot_l: 'CLANDESTINE POST',
      col2_s2_foot_r: 'POSTAGE: FREE',
      col2_s3_top: 'CLOSING // PROMPT',
      col2_s3_q_pre: '“Which spot in your city deserves an ',
      col2_s3_q_end: ' sign?”',
      col2_s3_foot: 'CULT ARCHIVE',
      col3_pill: 'COLUMN 03 // ESSAY',
      col3_title: 'Micro-Essay in Paper & Charcoal',
      col3_desc: 'Clean reading on Cotton Paper (#F2EDE4) punctuated by the signature Slide 04 dark break (#141312) for the turning point.',
      col3_s1_top: 'SLIDE 01 • PAPER COVER',
      col3_s1_pill: 'ESSAY 01',
      col3_s1_title: 'The quiet peace of existing off the official register.',
      col3_s1_desc: 'Why everything numbered feels settled — while everything marked “S/N” still keeps a story.',
      col3_s1_foot: 'SWIPE TO READ →',
      col3_s2_top: 'SLIDE 04 • DARK BREAK',
      col3_s2_q_pre: '“To number something is to tame ',
      col3_s2_q_hi: 'chance',
      col3_s2_q_post: ' before even meeting it.”',
      col3_s3_top: 'SLIDE 07 • SYNTHESIS',
      col3_s3_t1: '01. No fixed ZIP',
      col3_s3_d1: 'Open-ended topics without turning into a generic trivia feed.',
      col3_s3_t2: '02. One direction',
      col3_s3_d2: 'Same paper, same charcoal, same postal stamp on every dispatch.',
      prev_btn: '← Prev',
      next_btn: 'Next →',

      sec4_index: '04 // 9:16 PROJECTION ROOM',
      sec4_note: 'OFFICIAL MOTION BUMPERS RENDERED AT 1080×1920 @ 30FPS',
      sec4_h2_pre: 'Tactile motion to',
      sec4_h2_italic: 'open and sign',
      sec4_h2_post: 'the frame.',
      btn_replay: '↺ Replay',
      btn_sound_off: 'Sound: Muted',
      btn_sound_on: 'Sound: Unmuted',

      sec5_index: '05 // LOCKED VISUAL SYSTEM 07',
      sec5_note: '60-30-10 RULE • ZERO PURE WHITE • ZERO PURE BLACK • ZERO NEON',
      sec5_h2_pre: 'Palette, type &',
      sec5_h2_italic: 'vector marks',
      sec5_copy_hint: 'Click any swatch below to copy its HEX code.',
      swatch_copy: 'COPY',
      swatch_structure: 'STRUCTURE',
      sw1_name: 'Cotton Paper',
      sw1_desc: 'Light canvas, essay reading & postal frames.',
      sw2_name: 'Warm Charcoal',
      sw2_desc: 'Cinema base, dark break slides & dark seal.',
      sw3_name: 'Graphite',
      sw3_desc: 'Long-form body copy & secondary surfaces.',
      sw4_name: 'Sand / Taupe',
      sw4_desc: '1px hairlines, perforations, grids & metadata.',
      sw5_name: 'Editorial Terracotta',
      sw5_desc: 'Single accent: stamps, / slash & poetic highlights.',
      spec_label: 'LIVE TYPOGRAPHY SPECIMEN',
      spec_paper: 'Paper Surface',
      spec_charcoal: 'Charcoal Surface',
      spec_sample_pre: 'The address is',
      spec_sample_italic: 'invisible',
      spec_sample_post: 'to anyone reading only ZIP codes.',
      spec_r1_k: 'DISPLAY & BODY // BRICOLAGE GROTESQUE 800/400',
      spec_r1_v: 'Aa Bb Cc — S/N Editorial Dispatch',
      spec_r2_k: 'POETIC EMPHASIS // INSTRUMENT SERIF ITALIC',
      spec_r2_v: 'Sem Número · Postage Free',
      spec_r3_k: 'METADATA & STAMPS // SPACE MONO 400/700',
      brandbook_cta: 'Open Technical Brandbook & 13 SVGs ↗',

      sec6_index: '06 // ISSUES ARCHIVE',
      sec6_note: 'MODULAR CATALOG • READY FOR NEW DISPATCHES',
      sec6_h2_pre: 'Open archive of',
      sec6_h2_italic: 'dispatches',

      footer_title: 'Sem Número',
      footer_sub: 'Authored AI media studio & editorial art direction by André Carvalho.',
      footer_col_sn: 'S/N Project',
      footer_brandbook: 'Official Brandbook 07 ↗',
      footer_col_site: 'andrecarvalhodev.com.br',
      footer_home: 'Portfolio Home',
      footer_work: 'All Projects',
      footer_about: 'About André Carvalho',
      footer_contact: 'Get in Touch',
      footer_copy_l: 'S/N (SEM NÚMERO) • @SEMNUMERO.ED • POSTAGE: FREE',
      footer_copy_r: 'LOCKED PALETTE: #F2EDE4 • #141312 • #2A2826 • #A89F91 • #C84B28',
      copied: 'COPIED ✓'
    }
  };

  const BUMPERS = [
    {
      id: 'outro-carvao',
      src: 'assets/motion/vinheta-outro-carvao-1080x1920.mp4',
      poster: 'assets/motion/posters/vinheta-outro-carvao-1080x1920.jpg',
      badge: '2.4s · #141312',
      title: {
        pt: '01. Outro — Carvão Quente (Padrão Cinema)',
        en: '01. Outro — Warm Charcoal (Cinema Default)'
      },
      sub: {
        pt: '1080×1920 • 30fps • Áudio mecânico de carimbo postal',
        en: '1080×1920 • 30fps • Mechanical postal stamp audio'
      },
      timeline: {
        pt: [
          ['0.00s – 0.20s', 'Corte seco da última cena do Google Flow para a base #141312 com grão 35mm.'],
          ['0.20s – 0.62s', 'Selo Postal Picotado assenta no quadro e a barra terracota / risca o centro.'],
          ['0.72s – 0.90s', 'Carimbo ondulado ENDEREÇO S/N bate com micro-vibração física de 4 frames.'],
          ['1.05s – 2.40s', 'Trava de leitura: Sem Número + @semnumero.ed • PORTE: LIVRE.']
        ],
        en: [
          ['0.00s – 0.20s', 'Hard cinema cut from final Google Flow shot into textured #141312 base.'],
          ['0.20s – 0.62s', 'Perforated Postal Stamp settles in while the terracotta / slash wipes up.'],
          ['0.72s – 0.90s', 'Wavy ENDEREÇO S/N postmark hits with a tactile 4-frame camera shake.'],
          ['1.05s – 2.40s', 'Clean hold: Sem Número + @semnumero.ed • POSTAGE: FREE.']
        ]
      }
    },
    {
      id: 'outro-papel',
      src: 'assets/motion/vinheta-outro-papel-1080x1920.mp4',
      poster: 'assets/motion/posters/vinheta-outro-papel-1080x1920.jpg',
      badge: '2.4s · #F2EDE4',
      title: {
        pt: '02. Outro — Papel Algodão (Variante Diurna)',
        en: '02. Outro — Cotton Paper (Daylight Variant)'
      },
      sub: {
        pt: '1080×1920 • 30fps • Ideal para cenas externas e ensaios claros',
        en: '1080×1920 • 30fps • Built for daylight shots & bright essays'
      },
      timeline: {
        pt: [
          ['0.00s – 0.20s', 'Corte seco para base tátil em Papel Algodão #F2EDE4 com película leve.'],
          ['0.20s – 0.62s', 'Selo claro picotado entra com contraste tipográfico em Carvão #141312.'],
          ['0.72s – 0.90s', 'Impacto do carimbo circular em Terracota #C84B28 com som seco de papel.'],
          ['1.05s – 2.40s', 'Assinatura estabilizada para loop limpo no Reels.']
        ],
        en: [
          ['0.00s – 0.20s', 'Hard cut into tactile Cotton Paper #F2EDE4 surface with light film grain.'],
          ['0.20s – 0.62s', 'Perforated paper stamp lands with high-contrast Charcoal #141312 ink.'],
          ['0.72s – 0.90s', 'Terracotta #C84B28 postmark impact with crisp paper-press sound.'],
          ['1.05s – 2.40s', 'Stabilized lockup ready for seamless Reels looping.']
        ]
      }
    },
    {
      id: 'intro-micro',
      src: 'assets/motion/intro-micro-carimbo-demo.mp4',
      poster: 'assets/motion/posters/intro-micro-carimbo-demo.jpg',
      badge: '1.4s · ALPHA',
      title: {
        pt: '03. Intro — Micro-Carimbo Transparente',
        en: '03. Intro — Transparent Micro-Stamp'
      },
      sub: {
        pt: '1080×1920 • Entra por cima da Cena 1 sem roubar retenção',
        en: '1080×1920 • Overlays Scene 1 directly to protect 0.0s hook retention'
      },
      timeline: {
        pt: [
          ['0.00s', 'Cena 1 do Google Flow já começa viva no primeiro frame — zero tela preta.'],
          ['0.14s', 'Etiqueta serrilhada REMESSA // ED. 01 desliza no topo seguro (y: 230px).'],
          ['0.24s', 'Carimbo circular ENDEREÇO S/N aparece no canto superior direito.'],
          ['1.08s – 1.26s', 'Ambos saem com fade curto de 0.18s deixando o quadro livre.']
        ],
        en: [
          ['0.00s', 'Google Flow Scene 1 opens alive on frame one — zero black title screen.'],
          ['0.14s', 'Serrated label REMESSA // ED. 01 slides in inside the safe top margin.'],
          ['0.24s', 'Circular ENDEREÇO S/N postmark stamps the top-right corner.'],
          ['1.08s – 1.26s', 'Both elements fade out cleanly in 0.18s leaving full frame clarity.']
        ]
      }
    }
  ];

  let currentLang = 'pt';
  let activeBumperIdx = 0;
  let dispatchCount = 1;

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') return saved;
    } catch (e) {}
    return 'pt';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    saveLang(currentLang);
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

    const dict = I18N[currentLang];
    if (dict.page_title) document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_desc) metaDesc.setAttribute('content', dict.meta_desc);

    document.querySelectorAll('[data-sn-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-sn-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('.sn-lang-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === currentLang);
    });

    updateDispatchReadout(document.getElementById('snLivePostmark')?.classList.contains('is-stamped'));
    updateBumperUI(false);
    renderArchive();
    syncSoundButtonLabel();
  }

  function updateDispatchReadout(stamped) {
    const out = document.getElementById('snDispatchReadout');
    if (!out) return;
    const dict = I18N[currentLang];
    const num = String(dispatchCount).padStart(4, '0');
    const status = stamped ? dict.stamp_status_done : dict.stamp_status_ready;
    out.innerHTML = `${dict.stamp_dispatch} #${num} · <strong>${status}</strong>`;
  }

  function initStampInteraction() {
    const btn = document.getElementById('snStampBtn');
    const card = document.getElementById('snHeroStampCard');
    const mark = document.getElementById('snLivePostmark');
    if (!btn || !card || !mark) return;

    btn.addEventListener('click', function () {
      dispatchCount += 1;
      mark.classList.remove('is-stamped');
      card.classList.remove('is-shaking');
      void mark.offsetWidth;
      mark.classList.add('is-stamped');
      card.classList.add('is-shaking');
      updateDispatchReadout(true);
      setTimeout(function () {
        card.classList.remove('is-shaking');
      }, 280);
    });
  }

  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach(function (box) {
      const slides = box.querySelectorAll('.sn-slide');
      const counter = box.querySelector('[data-carousel-counter]');
      const prev = box.querySelector('[data-carousel-prev]');
      const next = box.querySelector('[data-carousel-next]');
      let idx = 0;

      function show(i) {
        idx = (i + slides.length) % slides.length;
        slides.forEach(function (s, sIdx) {
          s.classList.toggle('is-active', sIdx === idx);
        });
        if (counter) {
          counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
        }
      }

      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      show(0);
    });

    const tabs = document.querySelectorAll('[data-col-tab]');
    const cols = document.querySelectorAll('[data-col-panel]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = tab.getAttribute('data-col-tab');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t.getAttribute('data-col-tab') === target);
        });
        cols.forEach(function (c) {
          c.classList.toggle('is-tab-visible', c.getAttribute('data-col-panel') === target);
        });
      });
    });
  }

  function syncSoundButtonLabel() {
    const video = document.getElementById('snCinemaVideo');
    const soundBtn = document.getElementById('snVideoSound');
    if (!video || !soundBtn) return;
    const dict = I18N[currentLang];
    soundBtn.textContent = video.muted ? dict.btn_sound_off : dict.btn_sound_on;
    soundBtn.classList.toggle('is-on', !video.muted);
  }

  function updateBumperUI(autoplay) {
    const bumper = BUMPERS[activeBumperIdx] || BUMPERS[0];
    const video = document.getElementById('snCinemaVideo');
    const switcher = document.getElementById('snReelSwitcher');
    const timeline = document.getElementById('snTimelineBox');

    if (video) {
      const currentSrc = video.getAttribute('src');
      if (currentSrc !== bumper.src) {
        video.pause();
        video.setAttribute('poster', bumper.poster);
        video.setAttribute('src', bumper.src);
        video.load();
      }
      if (autoplay) {
        video.currentTime = 0;
        video.play().catch(function () {});
      }
    }

    if (switcher) {
      switcher.innerHTML = BUMPERS.map(function (item, idx) {
        const activeClass = idx === activeBumperIdx ? ' is-active' : '';
        return `
          <button type="button" class="sn-reel-option${activeClass}" data-bumper-idx="${idx}">
            <div>
              <strong>${item.title[currentLang]}</strong>
              <span>${item.sub[currentLang]}</span>
            </div>
            <span class="sn-reel-badge">${item.badge}</span>
          </button>`;
      }).join('');

      switcher.querySelectorAll('[data-bumper-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeBumperIdx = Number(btn.getAttribute('data-bumper-idx')) || 0;
          updateBumperUI(true);
        });
      });
    }

    if (timeline) {
      timeline.innerHTML = bumper.timeline[currentLang].map(function (row) {
        return `<div class="sn-tl-row"><span class="sn-tl-time">${row[0]}</span><span>${row[1]}</span></div>`;
      }).join('');
    }
  }

  function initCinemaControls() {
    const video = document.getElementById('snCinemaVideo');
    const replayBtn = document.getElementById('snVideoReplay');
    const soundBtn = document.getElementById('snVideoSound');

    if (replayBtn && video) {
      replayBtn.addEventListener('click', function () {
        video.currentTime = 0;
        video.play().catch(function () {});
      });
    }

    if (soundBtn && video) {
      soundBtn.addEventListener('click', function () {
        video.muted = !video.muted;
        if (!video.muted && video.paused) {
          video.play().catch(function () {});
        }
        syncSoundButtonLabel();
      });
    }

    updateBumperUI(false);
    syncSoundButtonLabel();
  }

  function initPaletteCopy() {
    document.querySelectorAll('[data-copy-hex]').forEach(function (card) {
      const statusEl = card.querySelector('[data-copy-status]');
      card.addEventListener('click', function () {
        const hex = card.getAttribute('data-copy-hex');
        if (!hex) return;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(hex).catch(function () {});
        }
        if (statusEl) {
          statusEl.textContent = I18N[currentLang].copied;
          setTimeout(function () {
            statusEl.textContent = I18N[currentLang].swatch_copy;
          }, 1300);
        }
      });
    });
  }

  function initSpecimenToggle() {
    const box = document.getElementById('snSpecimenBox');
    const btns = document.querySelectorAll('[data-specimen-mode]');
    if (!box || !btns.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.getAttribute('data-specimen-mode');
        box.classList.toggle('is-dark-mode', mode === 'charcoal');
        btns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
      });
    });
  }

  function renderArchive() {
    const grid = document.getElementById('snArchiveGrid');
    if (!grid || !Array.isArray(window.SN_EDITIONS)) return;

    grid.innerHTML = window.SN_EDITIONS.map(function (ed) {
      const isUpcoming = ed.statusKey === 'upcoming';
      const pillClass = isUpcoming ? 'sn-serrated-pill is-dark' : 'sn-serrated-pill';
      const cardClass = isUpcoming ? 'sn-edition-card is-upcoming' : 'sn-edition-card';
      const targetAttr = ed.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const btnClass = isUpcoming ? 'sn-btn is-ghost' : 'sn-btn';
      const fmtList = Array.isArray(ed.formats)
        ? ed.formats
        : (ed.formats && (ed.formats[currentLang] || ed.formats.pt)) || [];
      const tags = fmtList.map(function (t) {
        return `<span class="sn-tag">${t}</span>`;
      }).join('');

      return `
        <article class="${cardClass}">
          <div class="sn-edition-top">
            <span class="sn-edition-code">${ed.code} • ${ed.year}</span>
            <span class="${pillClass}">${ed.status[currentLang]}</span>
          </div>
          <h3>${ed.title[currentLang]}</h3>
          <p>${ed.synopsis[currentLang]}</p>
          <p class="sn-kicker" style="font-size:10.5px;">${ed.terracottaDetail[currentLang]}</p>
          <div class="sn-tags-row">${tags}</div>
          <div style="margin-top:auto;padding-top:10px;">
            <a class="${btnClass}" href="${ed.ctaHref}"${targetAttr}>${ed.ctaLabel[currentLang]}</a>
          </div>
        </article>`;
    }).join('');
  }

  function revealInOrAboveViewport(els) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    els.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 80) {
        el.classList.add('is-visible');
      }
    });
  }

  function initReveal() {
    const els = Array.from(document.querySelectorAll('.sn-reveal'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -16px 0px' });

    els.forEach(function (el) { io.observe(el); });
    revealInOrAboveViewport(els);
    window.addEventListener('scroll', function () { revealInOrAboveViewport(els); }, { passive: true });
    window.addEventListener('hashchange', function () {
      setTimeout(function () { revealInOrAboveViewport(els); }, 60);
    });
  }

  function initLangSwitch() {
    document.querySelectorAll('.sn-lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lang = btn.getAttribute('data-lang');
        if (lang) applyLanguage(lang);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitch();
    initStampInteraction();
    initCarousels();
    initCinemaControls();
    initPaletteCopy();
    initSpecimenToggle();
    initReveal();
    applyLanguage(getSavedLang());
  });
})();
