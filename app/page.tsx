import Link from "next/link";
import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, LayoutTemplate, Smartphone, Palette, ShieldCheck, Sparkles } from "lucide-react";

const benefits = [
  { icon: Palette, title: "Uma identidade visual tua", text: "Escolhe entre cinco temas visuais e diferentes composições para a página não parecer mais um perfil igual a todos os outros." },
  { icon: LayoutTemplate, title: "Uma apresentação completa", text: "Nome, fotografia, texto de apresentação e formas de contacto reunidos num endereço próprio." },
  { icon: Smartphone, title: "Feita para qualquer ecrã", text: "Uma experiência cuidada em telemóveis, tablets e computadores, sem precisares de conhecimentos técnicos." },
  { icon: Globe2, title: "Um link pronto a partilhar", text: "Coloca a tua página na bio, envia por WhatsApp ou partilha o QR Code em conversas e eventos." },
];

function Brand() {
  return <a className="brand" href="#top" aria-label="TIMI Pages início"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></a>;
}

export default function Home() {
  return <main id="top">
    <a className="skip-link" href="#conteudo">Saltar para conteúdo</a>
    <nav className="nav wrap">
      <Brand />
      <div className="nav-links"><a href="#modelo">Ver exemplo</a><a href="#vantagens">O que recebes</a><a href="#preco">Preço</a><a href="#duvidas">Dúvidas</a></div>
      <a className="nav-login" href="/entrar">Entrar <ArrowRight size={14}/></a>
      <a className="nav-cta" href="/checkout">Quero a minha página <ArrowRight size={16}/></a>
    </nav>

    <section className="hero wrap" id="conteudo">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> A TUA PRESENÇA DIGITAL</div>
        <h1>A tua apresentação.<br/><em>Num link que é só teu.</em></h1>
        <p className="hero-text">Uma página pessoal profissional para te apresentares, partilhares informação e receberes contactos — sem dependeres de mensagens soltas ou de um perfil nas redes sociais.</p>
        <div className="hero-actions"><a className="button button-primary" href="/demo">Ver a página por dentro <ArrowRight size={18}/></a><a className="text-link" href="#preco">Ver preços <ArrowRight size={15}/></a></div>
        <div className="hero-proof"><span><Check size={15}/> Pagamento único previsto</span><span><Check size={15}/> 12 meses de alojamento</span><span><Check size={15}/> Sem editor complicado</span></div>
        <p className="hero-account-link">Já tens uma página? <a href="/entrar">Entrar na tua conta <ArrowRight size={13}/></a></p>
      </div>
      <div className="visual-stage" id="modelo" aria-label="Exemplo visual de uma página pessoal">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="browser-card">
          <div className="browser-top"><div className="dots"><i/><i/><i/></div><span>timipages.pt/p/o-teu-nome</span><span className="browser-lock">●</span></div>
          <div className="profile-cover"><div className="cover-glow"/></div>
          <div className="profile-content">
            <div className="avatar">A</div><div className="profile-tag">APRESENTAÇÃO PESSOAL</div>
            <h3>Olá, sou o Alex.</h3><p>Bem-vindo à minha página.</p>
            <div className="profile-divider"/>
            <div className="profile-feature"><span className="feature-icon"><Sparkles size={17}/></span><div><b>O que quero partilhar</b><small>Uma apresentação clara e pessoal</small></div><ArrowRight size={16}/></div>
            <div className="profile-feature"><span className="feature-icon"><Smartphone size={17}/></span><div><b>Fala comigo</b><small>Contacto direto num só lugar</small></div><ArrowRight size={16}/></div>
            <div className="profile-button">Entrar em contacto <ArrowRight size={15}/></div>
            <small className="demo-note">MODELO DE DEMONSTRAÇÃO · DADOS FICTÍCIOS</small>
          </div>
        </div>
        <div className="float-note"><span className="float-check"><Check size={15}/></span><div><b>O teu espaço online</b><small>Um endereço fácil de partilhar.</small></div></div><a className="button button-primary model-button" href="/demo">Explorar demonstração completa <ArrowRight size={17}/></a>
      </div>
      <a className="scroll-cue" href="#vantagens"><ArrowDown size={15}/> DESCOBRE O QUE ESTÁ INCLUÍDO</a>
    </section>

    <section className="funnel-strip"><div className="wrap funnel-strip-inner"><span>1. EXPLORA A DEMONSTRAÇÃO</span><ArrowRight/><span>2. ESCOLHE A TUA PÁGINA</span><ArrowRight/><span>3. ENVIA O PEDIDO</span></div></section>

    <section className="section wrap" id="vantagens">
      <div className="section-heading"><div className="eyebrow">O TEU ESPAÇO, A TUA IDENTIDADE</div><h2>Mais do que um perfil.<br/><em>Uma página feita para te apresentar.</em></h2><p>Uma presença digital simples, organizada e pronta para partilhares com quem quer conhecer-te melhor.</p></div>
      <div className="benefit-grid">{benefits.map(({icon:Icon,title,text})=><article className="benefit-card" key={title}><div className="icon-box"><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="how-section" id="como-funciona"><div className="wrap how-layout">
      <div><div className="eyebrow">SIMPLES DO INÍCIO AO FIM</div><h2>Da demonstração<br/><em>à tua página.</em></h2><p className="muted">Vê primeiro como funciona. Depois, envia os teus dados e a equipa prepara a tua página com a identidade visual e os conteúdos que escolheres. Não tens de instalar nada nem aprender a usar um editor.</p><a className="text-link" href="/demo">Ver demonstração completa <ArrowRight size={16}/></a></div>
      <div className="steps">
        <div className="step"><span className="step-number">01</span><div><h3>Explora o exemplo</h3><p>Vê a estrutura, os conteúdos e a experiência em telemóvel.</p></div><Check className="step-check" size={18}/></div>
        <div className="step"><span className="step-number">02</span><div><h3>Escolhe a tua página</h3><p>Indica os teus dados e a forma como queres apresentar-te.</p></div><Check className="step-check" size={18}/></div>
        <div className="step"><span className="step-number">03</span><div><h3>Confirma as condições</h3><p>Antes de qualquer pagamento ou publicação, receberás a confirmação do preço, prazo e disponibilidade.</p></div><Check className="step-check" size={18}/></div>
      </div>
    </div></section>

    <section className="price-section wrap" id="preco">
      <div className="price-copy"><div className="eyebrow"><Sparkles size={14}/> UMA OFERTA FÁCIL DE PERCEBER</div><h2>Um preço claro.<br/><em>Sem mensalidades.</em></h2><p>Uma única página pessoal, preparada para apresentar-te online durante 12 meses. Sem subscrições mensais nem ferramentas complicadas.</p><div className="price-includes"><span><Check/> Página pessoal personalizada</span><span><Check/> Cinco temas visuais à escolha</span><span><Check/> Composição adaptada a telemóvel e computador</span><span><Check/> Alojamento previsto durante 12 meses</span><span><Check/> Link pessoal e QR Code para partilhar</span></div></div>
      <div className="price-card"><div className="price-label">PAGAMENTO ÚNICO · 12 MESES</div><div className="price"><span>€</span>100</div><p>Preço direto previsto para a página pessoal.</p><div className="price-rule"/><div className="renewal"><ShieldCheck size={18}/><span><b>50 € com link de recomendação válido</b><small>O desconto é aplicado automaticamente depois de validarmos o link.</small></span></div><a className="button button-primary button-wide" href="/checkout">Quero preparar a minha página <ArrowRight size={18}/></a><small className="secure-note">Pré-lançamento: o formulário regista apenas um pedido. Não existe cobrança nem publicação automática nesta fase. As condições finais serão confirmadas antes de qualquer contratação.</small></div>
    </section>

    <section className="faq-section" id="duvidas"><div className="wrap faq-layout"><div><div className="eyebrow">ANTES DE AVANÇARES</div><h2>Tudo claro.<br/><em>Sem surpresas.</em></h2></div><div className="faq-list">
      <details><summary>O que recebo pelos 100 €? <ChevronDown size={18}/></summary><p>Uma página pessoal personalizada, com um dos cinco temas visuais, composição responsiva, link próprio e alojamento previsto durante 12 meses. O conteúdo final e as condições serão confirmados antes da contratação.</p></details>
      <details><summary>Como funciona o preço de 50 €? <ChevronDown size={18}/></summary><p>Se entrares através de um link de recomendação válido de um representante, o preço previsto passa de 100 € para 50 €. O desconto é validado no formulário.</p></details>
      <details><summary>Estou a comprar a página ao preencher o formulário? <ChevronDown size={18}/></summary><p>Não. Nesta fase, o formulário regista um pedido sem pagamento nem compromisso. A compra só poderá avançar quando o serviço estiver disponível e depois de aceitares as condições finais.</p></details>
      <details><summary>Tenho de saber criar websites? <ChevronDown size={18}/></summary><p>Não. A equipa prepara a página com os dados e conteúdos que enviares. Não precisas de instalar software nem configurar alojamento.</p></details>
      <details><summary>É um serviço oficial da TIMI? <ChevronDown size={18}/></summary><p>Não. TIMI Pages é um serviço independente de criação de páginas pessoais. A utilização de marcas e materiais TIMI depende das respetivas autorizações e regras oficiais.</p></details>
    </div></div></section>

    <section className="last-cta"><div className="wrap last-cta-inner"><div><div className="eyebrow">COMEÇA POR VER O RESULTADO</div><h2>Imagina esta página<br/><em>com a tua identidade.</em></h2><p>Explora a demonstração e vê como poderá ficar a tua apresentação online.</p></div><div className="last-cta-actions"><a className="button button-primary" href="/demo">Ver demonstração <ArrowRight size={18}/></a><a className="text-link" href="/checkout">Enviar pedido</a></div></div></section>
    <footer className="footer"><div className="wrap footer-inner"><Brand/><span>Uma presença digital mais simples.</span><div className="footer-legal"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div><small>© {new Date().getFullYear()} TIMI Pages · Serviço independente.</small></div></footer>
    <div className="mobile-sticky-cta"><a href="/demo">Ver demonstração <ArrowRight size={17}/></a></div>
  </main>;
}
