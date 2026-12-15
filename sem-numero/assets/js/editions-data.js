/* ==========================================================================
   S/N (Sem Número) — Catálogo Modular de Edições
   Para publicar uma nova edição, adicione um novo objeto em window.SN_EDITIONS.
   ========================================================================== */
window.SN_EDITIONS = [
  {
    code: 'ED. 01',
    slug: 'endereco-sn',
    statusKey: 'pilot',
    status: {
      pt: 'Piloto · Direção 07',
      en: 'Pilot · Direction 07'
    },
    year: '2026',
    title: {
      pt: 'Dossiê Endereço S/N: Onde moram as coisas que o CEP não alcança',
      en: 'Address S/N Dossier: Where things live beyond postal codes'
    },
    synopsis: {
      pt: 'Investigação visual e levemente absurda sobre placas de rodovia marcadas com "S/N", elevadores que pulam o 13º andar, discos promocionais não numerados e a liberdade silenciosa de existir fora do cadastro oficial.',
      en: 'A visual, gently absurd investigation into highway signs marked "S/N", elevators that skip the 13th floor, unnumbered promo records, and the quiet freedom of existing off the official register.'
    },
    formats: {
      pt: ['Reel 9:16', 'Ilustrativo 4:5', 'Artigo 4:5'],
      en: ['Reel 9:16', 'Illustrated 4:5', 'Essay 4:5']
    },
    terracottaDetail: {
      pt: 'Âncora Terracota: botão de elevador S/N & placa de estrada',
      en: 'Terracotta Anchor: S/N elevator button & roadside milestone'
    },
    ctaHref: '#formato',
    ctaLabel: {
      pt: 'Explorar as 3 peças ↑',
      en: 'Explore the 3 pieces ↑'
    }
  },
  {
    code: 'ED. 02',
    slug: 'proxima-remessa',
    statusKey: 'upcoming',
    status: {
      pt: 'Próxima remessa · Em produção',
      en: 'Next dispatch · In production'
    },
    year: '2026',
    title: {
      pt: 'Nova remessa sem CEP — aberta a objetos improváveis e ensaios em IA',
      en: 'New unaddressed dispatch — open to unlikely objects & AI visual essays'
    },
    synopsis: {
      pt: 'Estrutura pronta no pipeline Google Flow (Veo) + CapCut 35mm + Carimbo S/N. Cada nova edição estreia com 1 Reel 9:16, 1 Carrossel Ilustrativo e 1 Carrossel Artigo.',
      en: 'Ready in the Google Flow (Veo) + CapCut 35mm + S/N Stamp pipeline. Every new issue premieres with 1 Reel 9:16, 1 Illustrated Carousel, and 1 Essay Carousel.'
    },
    formats: {
      pt: ['Google Flow · Veo', 'Style Lock 07', 'Grid 3 Colunas'],
      en: ['Google Flow · Veo', 'Style Lock 07', '3-Column Grid']
    },
    terracottaDetail: {
      pt: 'Acompanhamento em tempo real via @semnumero.ed',
      en: 'Follow releases at @semnumero.ed'
    },
    ctaHref: 'https://www.instagram.com/semnumero.ed/',
    external: true,
    ctaLabel: {
      pt: 'Seguir @semnumero.ed ↗',
      en: 'Follow @semnumero.ed ↗'
    }
  }
];
