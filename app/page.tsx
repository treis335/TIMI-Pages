import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, LayoutTemplate, MessageCircle, ShieldCheck, Sparkles, Zap } from "lucide-react";

const benefits = [
  { icon: LayoutTemplate, title: "A tua página, com a tua identidade", text: "Apresenta-te, explica o que partilhas e dá às pessoas um ponto de contacto claro." },
  { icon: MessageCircle, title: "Contactos num só lugar", text: "Facilita pedidos de informação através dos teus canais de contacto." },
  { icon: Globe2, title: "Sempre pronta a partilhar", text: "Um endereço simples para colocares na bio, enviares por mensagem ou partilhares nas redes." },
];

const steps = [
  ["01", "Mostras-nos quem és", "Preenches um formulário curto com os teus dados e contactos."],
  ["02", "Recebemos o teu pedido", "A equipa analisa a informação e entra em contacto contigo."],
  ["03", "Preparas o lançamento", "Quando o serviço estiver ativo, confirmas as condições antes de pagar e publicar."],
];

function Brand() {
  return <a className="brand" href="#" aria-label="TIMI Pages início"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></a>;
}

export default function Home() {
  return <main>
    <nav className="nav wrap">
      <Brand />
      <div className="nav-links"><a href="/demo">Ver modelo</a><a href="#vantagens">Vantagens</a><a href="#como-funciona">Como funciona</a><a href="#preco">Preço</a></div>
      <a className="nav-cta" href="/checkout">Pedir a minha página <ArrowRight size={16}/></a>
    </nav>

    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> PARA PROMOTORES TIMI</div>
        <h1>A tua atividade.<br/><em>A tua página.</em><br/>O teu próximo contacto.</h1>
        <p className="hero-text">Uma presença digital profissional, simples de partilhar e feita para apresentar quem és, o que fazes e como podem falar contigo.</p>
        <div className="hero-actions"><a className="button button-primary" href="/checkout">Quero a minha página <ArrowRight size={18}/></a><a className="text-link" href="/demo">Ver modelo completo <span>↗</span></a></div>
        <div className="hero-proof"><span><Check size={15}/> Sem mensalidades</span><span><Check size={15}/> Adaptada a telemóvel</span><span><Check size={15}/> Alojamento previsto por 12 meses</span></div>
      </div>
      <div className="visual-stage" aria-label="Pré-visualização de uma página pessoal">
        <div className="orb orb-one"/><div className="orb orb-two"/>
        <div className="browser-card">
          <div className="browser-top"><div className="dots"><i/><i/><i/></div><span>timipages.pt/p/teu-nome</span><span className="browser-lock">●</span></div>
          <div className="profile-cover"><div className="cover-glow"/></div>
          <div className="profile-content">
            <div className="avatar">A</div><div className="profile-tag">PROMOTOR INDEPENDENTE</div>
            <h3>Olá, sou o Alex.</h3><p>Bem-vindo à minha página pessoal.</p>
            <div className="profile-divider"/>
            <div className="profile-feature"><span className="feature-icon"><Zap size={17}/></span><div><b>Conhece a proposta TIMI</b><small>Informação e oportunidades</small></div><ArrowRight size={16}/></div>
            <div className="profile-feature"><span className="feature-icon"><MessageCircle size={17}/></span><div><b>Fala comigo</b><small>Esclarece as tuas dúvidas</small></div><ArrowRight size={16}/></div>
            <div className="profile-button">Entrar em contacto <ArrowRight size={15}/></div>
            <small className="demo-note">EXEMPLO ILUSTRATIVO · DADOS FICTÍCIOS</small>
          </div>
        </div>
        <div className="float-note"><span className="float-check"><Check size={15}/></span><div><b>Pronta a partilhar</b><small>Um link. Mais clareza.</small></div></div>
        <a className="button button-primary" href="/demo">Ver este modelo por dentro <ArrowRight size={17}/></a>
      </div>
      <a className="scroll-cue" href="#vantagens"><ArrowDown size={15}/> DESCOBRE COMO FUNCIONA</a>
    </section>

    <section className="trust-strip"><div className="wrap trust-inner"><span>UMA SOLUÇÃO SIMPLES PARA</span><b>APRESENTAR</b><i/><b>PARTILHAR</b><i/><b>CRIAR CONTACTOS</b></div></section>

    <section className="section wrap" id="vantagens">
      <div className="section-heading"><div className="eyebrow">PRESENÇA DIGITAL, SEM COMPLICAÇÕES</div><h2>Mais do que um link.<br/><em>Uma primeira impressão cuidada.</em></h2><p>Em vez de informação dispersa por mensagens e redes sociais, reúne o essencial numa página tua.</p></div>
      <div className="benefit-grid">{benefits.map(({icon:Icon,title,text})=><article className="benefit-card" key={title}><div className="icon-box"><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="how-section" id="como-funciona"><div className="wrap how-layout">
      <div><div className="eyebrow">SEM PROCESSOS COMPLICADOS</div><h2>Da ideia ao teu link<br/><em>em três passos.</em></h2><p className="muted">Um processo simples, sem editor complicado nem configurações técnicas. Nesta fase, o formulário serve para manifestar interesse — ainda não há cobrança nem publicação.</p><a className="text-link" href="#preco">Pedir a minha página <ArrowRight size={16}/></a></div>
      <div className="steps">{steps.map(([n,title,text])=><div className="step" key={n}><span className="step-number">{n}</span><div><h3>{title}</h3><p>{text}</p></div><Check className="step-check" size={18}/></div>)}</div>
    </div></section>

    <section className="price-section wrap" id="preco">
      <div className="price-copy"><div className="eyebrow"><Sparkles size={14}/> PREÇO SIMPLES E TRANSPARENTE</div><h2>A tua página.<br/><em>Sem mensalidades.</em></h2><p>Uma página pessoal, pronta a apresentar-te e a facilitar novos contactos. Sem mensalidades.</p><div className="price-includes"><span><Check/> Página pessoal personalizada</span><span><Check/> Alojamento e manutenção técnica durante 12 meses</span><span><Check/> Design adaptado a telemóvel e computador</span><span><Check/> Endereço para partilhares</span></div></div>
      <div className="price-card"><div className="price-label">PLANO ANUAL</div><div className="price"><span>€</span>29<small> / 12 meses</small></div><p>Preço previsto para 12 meses. Nesta fase, o pedido é gratuito e não cria qualquer obrigação.</p><div className="price-rule"/><div className="renewal"><ShieldCheck size={18}/><span>Renovação anual: <b>29 €</b><small>A renovação será opcional quando o serviço estiver ativo.</small></span></div><a className="button button-primary button-wide" href="/checkout">Pedir a minha página <ArrowRight size={18}/></a><small className="secure-note">Ainda não estás a comprar. O preço e as condições serão confirmados antes de qualquer pagamento. Serviço independente; não é o site oficial da TIMI.</small></div>
    </section>

    <section className="faq-section"><div className="wrap faq-layout"><div><div className="eyebrow">AINDA TENS DÚVIDAS?</div><h2>O essencial,<br/><em>sem letras pequenas.</em></h2></div><div className="faq-list">
      <details><summary>O pagamento é mensal? <ChevronDown size={18}/></summary><p>Não. O preço previsto é 29 € por 12 meses, pago uma única vez quando o serviço estiver ativo. Neste momento só estamos a recolher pedidos de interesse — não há cobrança.</p></details>
      <details><summary>O que preciso de enviar? <ChevronDown size={18}/></summary><p>Os dados básicos para personalizar a página: nome, apresentação, fotografia (opcional) e contactos. Os detalhes serão confirmados no processo de adesão.</p></details>
      <details><summary>Quando tenho de pagar? <ChevronDown size={18}/></summary><p>Não tens de pagar agora. Primeiro recolhemos o teu pedido e, quando a adesão estiver disponível, confirmamos contigo o preço e as condições. Só avançamos com a tua autorização.</p></details>
      <details><summary>Posso abrir a página no telemóvel? <ChevronDown size={18}/></summary><p>Sim. O design adapta-se a telemóveis, tablets e computadores.</p></details>
      <details><summary>É um serviço oficial da TIMI? <ChevronDown size={18}/></summary><p>Não. TIMI Pages é um serviço independente de criação de páginas para promotores. A utilização de marcas e materiais TIMI depende das respetivas autorizações e regras oficiais.</p></details>
    </div></div></section>

    <footer className="footer"><div className="wrap footer-inner"><Brand/><span>Uma presença digital mais simples.</span><small>© {new Date().getFullYear()} TIMI Pages · Serviço independente.</small></div></footer>
  </main>;
}
