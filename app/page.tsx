import Link from "next/link";
import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, LayoutTemplate, Smartphone, Palette, ShieldCheck, Sparkles } from "lucide-react";

const benefits = [
  { icon: Palette, title: "Uma identidade visual tua", text: "Escolhe entre seis identidades visuais e diferentes composições para a página não parecer mais um perfil igual a todos os outros." },
  { icon: LayoutTemplate, title: "Uma apresentação completa", text: "Nome, fotografia, apresentação da oportunidade e contacto direto reunidos num endereço próprio." },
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
      <div className="nav-links"><a href="/oportunidade">Conhecer a oportunidade</a><a href="#modelo">Ver exemplo</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a></div>
      <a className="nav-login" href="/entrar">Entrar <ArrowRight size={14}/></a>
      <a className="nav-cta" href="/demo">Explorar modelos <ArrowRight size={16}/></a>
    </nav>

    <section className="hero wrap" id="conteudo">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> A TUA PRESENÇA DIGITAL</div>
        <h1>A tua apresentação.<br/><em>Num link que é só teu.</em></h1>
        <p className="hero-text">Uma página pessoal para apresentares a oportunidade TIMI: mobilidade elétrica, equipamentos, modelo de participação e formas de contacto. Com a tua identidade, a tua história e um percurso claro para quem quer saber mais.</p>
        <div className="hero-actions"><a className="button button-primary" href="/oportunidade">Conhecer a oportunidade <ArrowRight size={18}/></a><a className="text-link" href="/demo">Ver exemplos de páginas <ArrowRight size={15}/></a></div>
        <div className="hero-proof"><span><Check size={15}/> Design à tua medida</span><span><Check size={15}/> Condições claras antes de avançar</span><span><Check size={15}/> Sem configurações técnicas</span></div>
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

    <section className="funnel-strip"><div className="wrap funnel-strip-inner"><span>1. EXPLORA A DEMONSTRAÇÃO</span><ArrowRight/><span>2. PERSONALIZA O TEU EXEMPLO</span><ArrowRight/><span>3. PEDE INFORMAÇÕES</span></div></section>

    <section className="section wrap" id="vantagens">
      <div className="section-heading"><div className="eyebrow">O TEU ESPAÇO, A TUA IDENTIDADE</div><h2>Mais do que um perfil.<br/><em>Uma página feita para te apresentar.</em></h2><p>Uma apresentação clara para quem quer conhecer-te, perceber o que partilhas e dar o primeiro passo para falar contigo.</p></div>
      <div className="benefit-grid">{benefits.map(({icon:Icon,title,text})=><article className="benefit-card" key={title}><div className="icon-box"><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="how-section" id="como-funciona"><div className="wrap how-layout">
      <div><div className="eyebrow">SIMPLES DO INÍCIO AO FIM</div><h2>Da primeira ideia<br/><em>ao teu pedido.</em></h2><p className="muted">Vê primeiro como funciona. Depois, personaliza um exemplo com o teu estilo e envia um pedido com as tuas escolhas. A equipa confirma contigo as condições antes de qualquer contratação. Não tens de instalar nada nem aprender a usar um editor.</p><a className="text-link" href="/oportunidade">Conhecer a oportunidade TIMI <ArrowRight size={16}/></a></div>
      <div className="steps">
        <div className="step"><span className="step-number">01</span><div><h3>Explora os modelos</h3><p>Compara seis identidades visuais e vê como a tua página pode ficar.</p></div><Check className="step-check" size={18}/></div>
        <div className="step"><span className="step-number">02</span><div><h3>Personaliza o exemplo</h3><p>Escolhe o estilo, a composição e experimenta a tua apresentação.</p></div><Check className="step-check" size={18}/></div>
        <div className="step"><span className="step-number">03</span><div><h3>Envia um pedido</h3><p>A tua escolha fica registada. A equipa contacta-te para explicar as condições, sem pagamento ou compromisso.</p></div><Check className="step-check" size={18}/></div>
      </div>
    </div></section>

    <section className="conditions-section wrap" id="condicoes">
      <div className="conditions-copy">
        <div className="eyebrow"><ShieldCheck size={14}/> SEM SURPRESAS</div>
        <h2>Primeiro conheces.<br/><em>Depois decides.</em></h2>
        <p>Explora os exemplos, escolhe a apresentação que combina contigo e envia um pedido quando estiveres pronto. Antes de qualquer contratação, confirmamos contigo todas as condições.</p>
      </div>
      <div className="conditions-card">
        <div className="conditions-card-mark"><Check size={18}/></div>
        <h3>O que fica definido antes de avançares</h3>
        <ul>
          <li><Check size={16}/> O valor e o que está incluído</li>
          <li><Check size={16}/> O período de alojamento</li>
          <li><Check size={16}/> A apresentação e os conteúdos</li>
          <li><Check size={16}/> Os próximos passos e prazos</li>
        </ul>
        <p>Enviar um pedido nesta fase não implica pagamento nem compromisso.</p>
        <a className="button button-primary button-wide" href="/demo">Explorar os modelos <ArrowRight size={18}/></a>
      </div>
    </section>

    <section className="faq-section" id="duvidas"><div className="wrap faq-layout"><div><div className="eyebrow">ANTES DE AVANÇARES</div><h2>Tudo claro.<br/><em>Sem surpresas.</em></h2></div><div className="faq-list">
      <details><summary>O que recebo com a minha página? <ChevronDown size={18}/></summary><p>Uma página pessoal com identidade visual, apresentação da oportunidade, link próprio e formas de contacto definidas contigo antes da contratação.</p></details>
      <details><summary>Como sei quais são as condições? <ChevronDown size={18}/></summary><p>Antes de qualquer contratação, confirmamos o valor, o que está incluído, o prazo e os próximos passos. Nesta fase, não existe pagamento.</p></details>
      <details><summary>Estou a comprar a página ao preencher o formulário? <ChevronDown size={18}/></summary><p>Não. Nesta fase, o formulário regista um pedido sem pagamento nem compromisso. A compra só poderá avançar quando o serviço estiver disponível e depois de aceitares as condições finais.</p></details>
      <details><summary>Tenho de saber criar websites? <ChevronDown size={18}/></summary><p>Não. A equipa prepara a página com os dados e conteúdos que enviares. Não precisas de instalar software nem configurar alojamento.</p></details>
      <details><summary>É um serviço oficial da TIMI? <ChevronDown size={18}/></summary><p>Não. TIMI Pages é um serviço independente de criação de páginas pessoais. A utilização de marcas e materiais TIMI depende das respetivas autorizações e regras oficiais.</p></details>
    </div></div></section>

    <section className="last-cta"><div className="wrap last-cta-inner"><div><div className="eyebrow">COMEÇA POR VER O RESULTADO</div><h2>Imagina esta página<br/><em>com a tua identidade.</em></h2><p>Explora a demonstração e vê como poderá ficar a tua apresentação online.</p></div><div className="last-cta-actions"><a className="button button-primary" href="/demo">Ver demonstração <ArrowRight size={18}/></a><a className="text-link" href="/demo">Explorar modelos</a></div></div></section>
    <footer className="footer"><div className="wrap footer-inner"><Brand/><span>Uma presença digital mais simples.</span><div className="footer-legal"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div><small>© {new Date().getFullYear()} TIMI Pages · Serviço independente.</small></div></footer>
    <div className="mobile-sticky-cta"><a href="/demo">Ver demonstração <ArrowRight size={17}/></a></div>
  </main>;
}
