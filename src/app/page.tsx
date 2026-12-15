import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Cookie, Gift, Heart, Instagram, MapPin, MessageCircle, PackageCheck, Sparkles } from 'lucide-react';
import GiftOrder from '@/components/landing/GiftOrder';
import QuoteForm from '@/components/landing/QuoteForm';
import { business, faq, landingMetadata, landingStructuredData, catalog } from '@/lib/landing-content';
import styles from './landing.module.css';

export const metadata = landingMetadata;

const contact = `${business.whatsapp}?text=${encodeURIComponent('Olá! Quero fazer uma encomenda de Natal. Podemos combinar os detalhes?')}`;

export default function Home() {
  return (
    <div className={styles.landing}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingStructuredData).replace(/</g, '\\u003c') }} />
      <a href="#conteudo" className={styles.skipLink}>Pular para o conteúdo</a>
      <div className={styles.announcement}><Gift size={14} aria-hidden="true" /> Encomendas de Natal até 22/12/2026</div>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="Bolachas da Mel — início">
            <Image src="/images/system/logo.png" alt="" width={52} height={52} sizes="52px" />
            <span>bolachas <span className={styles.brandBottom}>da <b>Mel</b><span className={styles.brandDot}>.</span></span></span>
          </Link>
          <nav className={styles.nav} aria-label="Navegação principal">
            <a href="#personalizados">Catálogo de Natal</a><a href="#empresas">Para empresas</a><a href="#como-funciona">Como encomendar</a><a href="#sobre">Nossa história</a>
          </nav>
          <a href={contact} className={styles.headerCta}>WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <main id="conteudo">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.container} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span /> NATAL 2026 · CURITIBA, PR</p>
              <h1 id="hero-title"><span>Bolachas</span><em>de Natal</em></h1>
              <p className={styles.heroDescription}>Da lembrancinha de R$ 4,50 ao kit para decorar em família. Escolha seu presente e encomende pelo WhatsApp.</p>
              <div className={styles.heroActions}>
                <a href="#personalizados" className={styles.button}>Ver catálogo e preços <ArrowDown size={19} aria-hidden="true" /></a>
                <a href={contact} className={styles.textLink}>Pedir pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
              <div className={styles.heroNote}><Heart size={15} aria-hidden="true" /><span>Pagamento via Pix · 50% na confirmação do pedido.</span></div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.heroImage}><Image src="/images/landing/natal/caneca.webp" alt="Caneca de Natal com cookie de gotas de chocolate" fill priority sizes="(max-width: 600px) 85vw, 42vw" /></div>
              <div className={styles.seal}><Gift size={22} aria-hidden="true" /><span>Natal<br /><strong>2026</strong></span></div>
              <a href="#natal-14" className={styles.photoInset}>
                <div className={styles.insetImage}><Image src="/images/landing/natal/14.jpg" alt="Lanche do Bom Velhinho" fill sizes="190px" /></div>
                <span>Caneca + cookie · R$ 50,00</span>
              </a>
              <div className={styles.imageCaption}><span className={styles.captionDot} /> Lanche do Bom Velhinho</div>
            </div>
          </div>
        </section>

        <div className={styles.promiseBar} aria-label="O que faz cada encomenda especial">
          <span><Cookie aria-hidden="true" size={21} /> Produção artesanal</span><span className={styles.barStar} aria-hidden="true">✳</span>
          <span><Sparkles aria-hidden="true" size={21} /> Personalização com significado</span><span className={styles.barStar} aria-hidden="true">✳</span>
          <span><Gift aria-hidden="true" size={21} /> Presentes para equipes</span><span className={styles.barStar} aria-hidden="true">✳</span>
          <span><MessageCircle aria-hidden="true" size={21} /> Atendimento próximo</span>
        </div>

        <section id="personalizados" className={`${styles.container} ${styles.section}`} aria-labelledby="creations-title">
          <div className={styles.sectionHeading}>
            <div><p className={styles.kicker}>Catálogo de Natal 2026</p><h2 id="creations-title">Escolha <em>seu presente</em></h2></div>
            <p>Escolha uma opção e toque em Pedir. O WhatsApp abre com o produto e o preço. Inclua a quantidade e a data desejada antes de enviar.</p>
          </div>
          <div className={styles.gallery}>
            {catalog.map(item => (
              <article key={item.page} id={`natal-${item.page}`} className={styles.galleryItem}>
                <div className={styles.poster}>
                  <Image src={`/images/landing/natal/${item.page}.jpg`} alt={item.name} fill sizes="(max-width: 600px) 90vw, 33vw" />
                </div>
                <h3>{item.name}</h3>
                <GiftOrder {...item} />
              </article>
            ))}
          </div>
          <p className={styles.galleryFoot}>Quer personalizar seu pedido? <a href="#orcamento">Vamos combinar <ArrowRight size={15} aria-hidden="true" /></a></p>
        </section>

        <section id="empresas" className={styles.audienceSection} aria-labelledby="audience-title">
          <div className={styles.container}>
            <div className={styles.centerHeading}><p className={styles.kicker}>Presentes personalizados</p><h2 id="audience-title">Para quem <em>é o presente?</em></h2></div>
            <div className={styles.audiences}>
              <article className={styles.businessCard}>
                <div className={styles.audienceTop}><span>PARA EMPRESAS & EQUIPES</span><Gift size={29} strokeWidth={1.3} aria-hidden="true" /></div>
                <h3>Uma equipe inteira.<br />O mesmo cuidado.</h3>
                <p>Presenteie clientes e colegas com bolachas personalizadas com a sua marca.</p>
                <ul><li><Check size={17} aria-hidden="true" /> Lembranças para clientes e parceiros</li><li><Check size={17} aria-hidden="true" /> Personalização para a empresa ou equipe</li><li><Check size={17} aria-hidden="true" /> Quantidades e embalagens sob consulta</li></ul>
                <a href={`${business.whatsapp}?text=${encodeURIComponent('Olá! Quero um orçamento para o Natal, para presentear a equipe da minha empresa.')}`} target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.lightButton}`}>Pedir orçamento para minha equipe <ArrowUpRight size={18} aria-hidden="true" /></a>
                <span className={styles.audienceNote}>Conte a sua ideia. Alinhamos os detalhes com você.</span>
              </article>
              <article className={styles.personalCard}>
                <div className={styles.audienceTop}><span>PARA FAMÍLIA E AMIGOS</span><Heart size={29} strokeWidth={1.3} aria-hidden="true" /></div>
                <h3>Para abrir juntos<br />na noite de Natal.</h3>
                <p>Leve uma lata de bolachas para a ceia ou reúna a família para decorar árvores, bonecos e meias de Natal.</p>
                <ul><li><Check size={17} aria-hidden="true" /> Lembranças para o amigo secreto</li><li><Check size={17} aria-hidden="true" /> Kits para decorar em família</li><li><Check size={17} aria-hidden="true" /> Ideias e mensagens personalizadas</li></ul>
                <a href={`${business.whatsapp}?text=${encodeURIComponent('Olá! Quero conhecer os presentes e pedir um orçamento para o Natal.')}`} target="_blank" rel="noopener noreferrer" className={`${styles.button} ${styles.outlineButton}`}>Quero ajuda para escolher <ArrowUpRight size={18} aria-hidden="true" /></a>
                <span className={styles.audienceNote}>Conte para quem é. A gente ajuda com as possibilidades.</span>
              </article>
            </div>
          </div>
        </section>

        <section id="como-funciona" className={`${styles.container} ${styles.section}`} aria-labelledby="process-title">
          <div className={styles.sectionHeading}><div><p className={styles.kicker}>É mais simples do que parece</p><h2 id="process-title">Sua encomenda começa<br /><em>com uma conversa.</em></h2></div><a href="#orcamento" className={styles.textLink}>Começar meu pedido <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <ol className={styles.steps}>
            <li><span className={styles.stepNumber}>01</span><h3>Conte quem vai receber</h3><p>Compartilhe sua ideia, a quantidade e quando precisa do presente.</p></li>
            <li><span className={styles.stepNumber}>02</span><h3>Combinamos os detalhes</h3><p>Alinhamos personalização, embalagem, valores e disponibilidade antes de confirmar sua encomenda.</p></li>
            <li><span className={styles.stepNumber}>03</span><h3>É hora de encantar</h3><p>Com tudo aprovado, preparamos suas bolachas com cuidado e combinamos a entrega ou retirada.</p></li>
          </ol>
        </section>

        <section id="sobre" className={styles.storySection} aria-labelledby="story-title">
          <div className={`${styles.container} ${styles.storyGrid}`}>
            <div className={styles.storyImage}><Image src="/images/system/about-us.png" alt="A família por trás da Bolachas da Mel" fill sizes="(max-width: 600px) 90vw, 40vw" /><span>Uma história de mãe. Um mundo de afeto.</span></div>
            <div className={styles.storyCopy}><Heart size={34} strokeWidth={1.2} aria-hidden="true" /><p className={styles.kicker}>Muito prazer, somos a Bolachas da Mel</p><h2 id="story-title">Tudo começou<br /><em>com um grande amor.</em></h2><p>A chegada da nossa menina trouxe cor, doçura e a coragem de começar um novo caminho. Assim nasceu a Bolachas da Mel.</p><p>De Curitiba, levamos esse carinho para cada fornada. Porque, para a gente, uma bolachinha pode ser muito mais: um agradecimento, uma celebração, um pedacinho da sua história.</p><a href={business.instagram} target="_blank" rel="noopener noreferrer" className={styles.textLink}><Instagram size={19} aria-hidden="true" /> Acompanhe nosso dia a dia <ArrowUpRight size={16} aria-hidden="true" /></a></div>
          </div>
        </section>

        <section id="duvidas" className={`${styles.container} ${styles.section} ${styles.faqGrid}`} aria-labelledby="faq-title">
          <div><p className={styles.kicker}>Antes de adoçar o seu dia</p><h2 id="faq-title">Podemos<br /><em>te ajudar?</em></h2><p className={styles.faqIntro}>Algumas respostas para tirar sua ideia do papel. E, se faltar alguma coisa, é só chamar.</p><a href={contact} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Falar com a gente <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <div className={styles.faqList}>{faq.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </section>

        <section id="orcamento" className={styles.quoteSection} aria-labelledby="quote-title">
          <div className={`${styles.container} ${styles.quoteGrid}`}>
            <div className={styles.quoteCopy}><p className={styles.kicker}>Encomendas personalizadas</p><h2 id="quote-title">Vamos adoçar<br />seu <em>Natal?</em></h2><p>Conte para quem é o presente e o que você imagina. Levamos os detalhes para o WhatsApp e confirmamos as opções e a disponibilidade por lá.</p><div className={styles.quoteBenefits}><span><MessageCircle size={19} aria-hidden="true" /> Atendimento de gente para gente</span><span><PackageCheck size={19} aria-hidden="true" /> Detalhes combinados antes da confirmação</span></div><a href={contact} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Prefiro falar direto no WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a></div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerTop}`}>
          <div><Link href="/" className={styles.footerBrand}>bolachas da <em>Mel.</em></Link><p>Pequenos biscoitos. Grandes significados.</p></div>
          <div className={styles.footerLinks}><a href={business.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true" /> {business.instagramHandle}</a><a href={contact} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> {business.phoneDisplay}</a><span><MapPin size={17} aria-hidden="true" /> Curitiba, Paraná</span></div>
        </div>
        <div className={`${styles.container} ${styles.footerBottom}`}><span>© {new Date().getFullYear()} Bolachas da Mel. Feitas com carinho.</span><div><Link href="/old" prefetch={false}>Catálogo original</Link><a href="#duvidas">Dúvidas frequentes</a></div></div>
      </footer>
      <a className={styles.floatingContact} href={contact} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Bolachas da Mel no WhatsApp"><MessageCircle size={23} aria-hidden="true" /><span>Vamos conversar?</span></a>
    </div>
  );
}
