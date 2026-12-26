import Link from "next/link";
import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, LayoutTemplate, MessageCircle, ShieldCheck, Sparkles, Zap } from "lucide-react";

const benefits = [
  { icon: Sparkles, title: "Recomenda e acumula saldo", text: "Cada representante tem um link próprio. Uma recomendação direta que resulte numa compra validada acumula 20 € em saldo." },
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
  return <a className="brand" href="#top" aria-label="TIMI Pages início"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></a>;
}

export default function Home() {
  return <main id="top">
    <a className="skip-link" href="#conteudo">Saltar para conteúdo</a>
    <nav className="nav wrap">
      <Brand />
      <div className="nav-links"><a href="#modelo">Ver modelo</a><a href="#vantagens">O que inclui</a><a href="#preco">Preço</a><a href="#duvidas">Dúvidas</a></div>
      <a className="nav-cta" href="/checkout">Pedir a minha página <ArrowRight size={16}/></a>
    </nav>

    <section className="hero wrap" id="conteudo">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> PARA PROMOTORES TIMI</div>
        <h1>Deixa de enviar só mensagens.<br/><em>Partilha a tua própria página.</em></h1>
        <p className="hero-text">Apresenta-te de forma profissional, explica o que partilhas e facilita o contacto com quem quer saber mais. Tudo num único link.</p>
        <div className="hero-actions"><a className="button button-primary" href="/checkout">Quero criar a minha página <ArrowRight size={18}/></a><a className="text-link" href="/preview">Explorar por dentro <ArrowRight size={15}/></a></div>
        <div className="hero-proof"><span><Check size={15}/> Sem mensalidades</span><span><Check size={15}/> Adaptada a telemóvel</span><span><Check size={15}/> Alojamento previsto por 12 meses</span></div><p className="hero-account-link">Já tens uma página? <a href="/entrar">Entra na tua área de representante <ArrowRight size={13}/></a></p>
      </div>
      <div className="visual-stage" id="modelo" aria-label="Modelo de página pessoal">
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
            <small className="demo-note">MODELO DE DEMONSTRAÇÃO · DADOS FICTÍCIOS</small>
          </div>
        </div>
        <div className="float-note"><span className="float-check"><Check size={15}/></span><div><b>O teu espaço online</b><small>Um link fácil de partilhar.</small></div></div><a className="button button-primary model-button" href="/demo">Explorar o modelo completo <ArrowRight size={17}/></a>
        
      </div>
      <a className="scroll-cue" href="#vantagens"><ArrowDown size={15}/> DESCOBRE COMO FUNCIONA</a>
    </section>

    <section className="funnel-strip"><div className="wrap funnel-strip-inner"><span>1. VÊ O MODELO</span><ArrowRight/><span>2. PERSONALIZA COM OS TEUS DADOS</span><ArrowRight/><span>3. PARTILHA O TEU LINK</span></div></section>

    <section className="section wrap" id="vantagens">
      <div className="section-heading"><div className="eyebrow">O ESSENCIAL, NUM SÓ LUGAR</div><h2>Uma página simples.<br/><em>Uma apresentação mais cuidada.</em></h2><p>Em vez de informação dispersa por mensagens e redes sociais, reúne o essencial numa página tua.</p></div>
      <div className="benefit-grid">{benefits.map(({icon:Icon,title,text})=><article className="benefit-card" key={title}><div className="icon-box"><Icon size={21}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="how-section" id="como-funciona"><div className="wrap how-layout">
      <div><div className="eyebrow">SEM PROCESSOS COMPLICADOS</div><h2>Da ideia ao teu link<br/><em>em três passos.</em></h2><p className="muted">Um processo simples, sem editor complicado nem configurações técnicas. Tu forneces os teus dados e contactos. A página é preparada com uma apresentação simples e adaptada a telemóveis e computadores.</p><a className="text-link" href="#preco">Pedir a minha página <ArrowRight size={16}/></a></div>
      <div className="steps">{steps.map(([n,title,text])=><div className="step" key={n}><span className="step-number">{n}</span><div><h3>{title}</h3><p>{text}</p></div><Check className="step-check" size={18}/></div>)}</div>
    </div></section>

    <section className="price-section wrap" id="preco">
      <div className="price-copy"><div className="eyebrow"><Sparkles size={14}/> PREÇO SIMPLES E TRANSPARENTE</div><h2>A tua página.<br/><em>Sem mensalidades.</em></h2><p>Uma ferramenta profissional para apresentar a oportunidade, captar contactos e partilhar a tua presença online. Recomenda diretamente e acumula saldo.</p><div className="price-includes"><span><Check/> Página pessoal personalizada</span><span><Check/> Alojamento e manutenção técnica durante 12 meses</span><span><Check/> Design adaptado a telemóvel e computador</span><span><Check/> Endereço para partilhares</span></div></div>
      <div className="price-card"><div className="price-label">12 MESES · PAGAMENTO ÚNICO</div><div className="price"><span>€</span>100<small> / 12 meses</small></div><p>Preço direto. Com um link de recomendação válido, pagas apenas 50 €.</p><div className="price-rule"/><div className="renewal"><ShieldCheck size={18}/><span>Recomenda diretamente: <b>ganha 20 €</b><small>Saldo em euros por cada compra referenciada e validada. Sem níveis nem comissões em cadeia.</small></span></div><a className="button button-primary button-wide" href="/checkout">Pedir a minha página <ArrowRight size={18}/></a><small className="secure-note">Pré-lançamento: o formulário é gratuito e não cobra nada. Confirmaremos preço, condições e disponibilidade antes de qualquer pagamento ou publicação.</small></div>
    </section>

    <section className="faq-section" id="duvidas"><div className="wrap faq-layout"><div><div className="eyebrow">AINDA TENS DÚVIDAS?</div><h2>Respostas diretas.<br/><em>Sem surpresas.</em></h2></div><div className="faq-list">
      <details><summary>O pagamento é mensal? <ChevronDown size={18}/></summary><p>Não. O preço direto previsto é 100 € por 12 meses. Através de um link de recomendação válido, o preço é 50 €. Nesta fase não há cobrança.</p></details>
      <details><summary>O que preciso de enviar? <ChevronDown size={18}/></summary><p>Os dados básicos para personalizar a página: nome, apresentação, fotografia (opcional) e contactos. Os detalhes serão confirmados no processo de adesão.</p></details>
      <details><summary>Quando tenho de pagar? <ChevronDown size={18}/></summary><p>Não tens de pagar agora. Primeiro recolhemos o teu pedido e, quando a adesão estiver disponível, confirmamos contigo o preço e as condições. Só avançamos com a tua autorização.</p></details>
      <details><summary>Posso abrir a página no telemóvel? <ChevronDown size={18}/></summary><p>Sim. O design adapta-se a telemóveis, tablets e computadores.</p></details>
      <details><summary>É um serviço oficial da TIMI? <ChevronDown size={18}/></summary><p>Não. TIMI Pages é um serviço independente de criação de páginas para promotores. A utilização de marcas e materiais TIMI depende das respetivas autorizações e regras oficiais.</p></details>
    </div></div></section>

    <section className="last-cta"><div className="wrap last-cta-inner"><div><div className="eyebrow">O PRÓXIMO PASSO É TEU</div><h2>Gostaste do modelo?<br/><em>Vamos preparar a tua página.</em></h2><p>Deixa os teus dados. É gratuito nesta fase e não ficas obrigado a avançar.</p></div><div className="last-cta-actions"><a className="button button-primary" href="/checkout">Quero a minha página <ArrowRight size={18}/></a><a className="text-link" href="/demo">Voltar a ver o modelo</a></div></div></section><footer className="footer"><div className="wrap footer-inner"><Brand/><span>Uma presença digital mais simples.</span><div className="footer-legal"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div><small>© {new Date().getFullYear()} TIMI Pages · Serviço independente.</small></div></footer>
    <div className="mobile-sticky-cta"><a href="/checkout">Quero a minha página · desde 50 € <ArrowRight size={17}/></a></div>
  </main>;
}
