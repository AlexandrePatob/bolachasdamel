import type { Metadata } from 'next';

export const SITE_URL = 'https://www.bolachasdamel.com.br';

// Phone verified in the official Instagram bio; location from the original site.
export const business = {
  name: 'Bolachas da Mel',
  phone: '+5541998038007',
  phoneDisplay: '(41) 99803-8007',
  whatsapp: 'https://wa.me/5541998038007',
  instagram: 'https://www.instagram.com/bolachasdamel_/',
  instagramHandle: '@bolachasdamel_',
  location: 'Curitiba, PR',
  city: 'Curitiba',
  state: 'PR',
  country: 'BR',
} as const;

export const catalog = [
  { page: 7, name: 'Trio de Árvores', options: [['Caixa com três árvores', 27]] },
  { page: 2, name: 'Árvore Recheada', options: [['Árvore 3D com 11 bolachas amanteigadas', 18, '11 bolachas amanteigadas']] },
  { page: 14, name: 'Lanche do Bom Velhinho', options: [['Caneca personalizada e cookie grande com gotas de chocolate', 50, 'Caneca personalizada + cookie']] },
  { page: 11, name: 'Bolachas avulsas', options: [
    ['Amanteigada', 4.5],
    ['Recheada com doce de leite ou goiabada', 5.75, 'Doce de leite ou goiabada'],
    ['Recheada e coberta com chocolate preto ou branco', 7.5, 'Com cobertura'],
  ] },
  { page: 5, name: 'Envelopes de Natal', options: [['6 amanteigadas', 15], ['6 decoradas', 20]] },
  { page: 4, name: 'Tubinhos', options: [['10 amanteigadas', 15.5], ['8 bolachas com chocolate', 18, '8 com chocolate']] },
  { page: 13, name: 'Cookie de Natal', options: [['Cookie grande com gotas de chocolate', 13.2, 'Cookie grande com gotas de chocolate']] },
  { page: 6, name: 'Tirinha de Bonecos', options: [['4 bolachas amanteigadas decoradas', 14.9, '4 bolachas decoradas']] },
  { page: 3, name: 'Quadradinhos com chocolate', options: [['8 amanteigadas com quadradinhos de chocolate', 17, '8 amanteigadas com chocolate']] },
  { page: 9, name: 'Passa Tempo de Natal', options: [['10 bolachas amanteigadas', 16]] },
  { page: 8, name: 'Presépio', options: [['Lata com 9 bolachas amanteigadas', 22, 'Lata com 9 amanteigadas']] },
  { page: 10, name: 'Lata Recheada', options: [['8 bolachas com doce de leite e cobertura de chocolate', 35, '8 bolachas com doce de leite e chocolate']] },
  { page: 12, name: 'Para decorar', options: [['15 bolachas e glacê verde, vermelho, branco e laranja', 56, '15 bolachas e 4 cores de glacê']] },
] as const;

export const faq = [
  {
    question: 'Até quando posso encomendar?',
    answer: 'Recebemos encomendas de Natal até 22 de dezembro de 2026. Confirme a disponibilidade do modelo e a data de entrega ou retirada pelo WhatsApp.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer: 'O pagamento é via Pix, com 50% do valor na confirmação do pedido.',
  },
  {
    question: 'Posso personalizar os presentes?',
    answer: 'Sim. Envie sua ideia, a quantidade e a data desejada para consultar modelos, embalagens e valores.',
  },
  {
    question: 'Qual é o pedido mínimo e o prazo de produção?',
    answer:
      'A quantidade mínima e o prazo dependem do modelo, da personalização e da disponibilidade da agenda. Informe a quantidade estimada e a data em que pretende presentear. A equipe confirma a viabilidade antes de você fechar o pedido.',
  },
  {
    question: 'Como consultar entrega ou retirada?',
    answer:
      'A Bolachas da Mel está em Curitiba, no Paraná. Envie sua cidade e seu CEP pelo WhatsApp para consultar as possibilidades de entrega ou retirada, os custos e os prazos do seu pedido.',
  },
  {
    question: 'Como pedir um orçamento?',
    answer:
      'Conte a ocasião, a quantidade, a data e a cidade pelo WhatsApp. Você também pode organizar essas informações no formulário desta página. A equipe confirma as opções e os valores; enviar a mensagem não confirma uma compra.',
  },
] as const;

const title = 'Bolachas de Natal 2026 em Curitiba | Bolachas da Mel';
const description = 'Veja o catálogo de Natal com bolachas a partir de R$ 4,50 e kits para presentear. Encomendas até 22/12 pelo WhatsApp.';
const shareImage = {
  url: '/images/landing/natal/1.jpg',
  width: 1055,
  height: 1491,
  alt: 'Catálogo de Natal 2026 da Bolachas da Mel',
};

export const landingMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: business.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: `${SITE_URL}/`,
    title,
    description,
    siteName: business.name,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
};

export const landingStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: business.name,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/system/logo.png`,
      image: `${SITE_URL}${shareImage.url}`,
      description,
      telephone: business.phone,
      sameAs: [business.instagram],
      address: {
        '@type': 'PostalAddress',
        addressLocality: business.city,
        addressRegion: business.state,
        addressCountry: business.country,
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Orçamentos e atendimento',
        telephone: business.phone,
        url: business.whatsapp,
        availableLanguage: 'Portuguese',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: business.name,
      description,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    ...catalog.flatMap(({ page, name, options }) =>
      options.map(([detail, price]) => ({
        '@type': 'Product',
        name: `${name} — ${detail}`,
        image: `${SITE_URL}/images/landing/natal/${page}.jpg`,
        offers: {
          '@type': 'Offer',
          price,
          priceCurrency: 'BRL',
          priceValidUntil: '2026-12-22',
          url: `${SITE_URL}/#natal-${page}`,
          seller: { '@id': `${SITE_URL}/#organization` },
        },
      })),
    ),
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#duvidas`,
      url: `${SITE_URL}/#duvidas`,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: faq.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};
