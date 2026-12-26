import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Compass, MessageCircle, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";

const highlights = [
  { icon: Compass, title: "Uma apresentação clara", text: "Explica quem és, o que partilhas e porque vale a pena conversar contigo." },
  { icon: Users, title: "Uma relação pessoal", text: "A tua página dá contexto antes da primeira conversa, sem mensagens confusas." },
  { icon: MessageCircle, title: "Contacto sem barreiras", text: "Quem visita sabe como falar contigo, diretamente a partir do telemóvel." },
];

export default function DemoPage() {
  return <main className="showcase-page">
    <header className="showcase-nav">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <div className="showcase-nav-actions"><span className="showcase-demo-label">EXEMPLO INTERATIVO</span><Link href="/" className="showcase-back"><ArrowLeft size={15}/> Início</Link></div>
    </header>

    <div className="showcase-notice"><span/> ESTÁS A VER UM EXEMPLO DE WEBSITE <i>·</i> CONTEÚDO FICTÍCIO</div>

    <section className="showcase-hero">
      <div className="showcase-hero-copy">
        <span className="showcase-kicker">A MINHA PÁGINA PESSOAL</span>
        <h1>Olá, sou o <em>Alex.</em><br/>Vamos conversar?</h1>
        <p>Gosto de conhecer pessoas, trocar ideias e partilhar projetos que podem fazer sentido para diferentes estilos de vida. Criei este espaço para te apresentar melhor aquilo que faço.</p>
        <div className="showcase-hero-actions"><a href="#contacto" className="showcase-primary">Fala comigo <ArrowRight size={17}/></a><a href="#sobre" className="showcase-secondary">Conhece-me melhor</a></div>
        <div className="showcase-trust"><span><Check size={14}/> Informação organizada</span><span><Check size={14}/> Contacto direto</span></div>
      </div>
      <div className="showcase-portrait-wrap">
        <div className="showcase-portrait"><div className="showcase-portrait-shape"/><div className="showcase-portrait-initial">A</div><span className="showcase-photo-caption">ESPAÇO PARA A TUA FOTOGRAFIA</span></div>
        <div className="showcase-floating-card"><span><Sparkles size={16}/></span><div><b>Um espaço só teu</b><small>A tua identidade, num só link.</small></div></div>
      </div>
      <a href="#sobre" className="showcase-scroll">DESCOBRE A MINHA HISTÓRIA <ChevronDown size={15}/></a>
    </section>

    <section className="showcase-highlights" id="sobre"><div className="showcase-section-head"><span className="showcase-kicker">MAIS DO QUE UM LINK</span><h2>Uma apresentação com<br/><em>espaço para ser tua.</em></h2><p>Uma página pessoal deve facilitar a primeira conversa e ajudar quem chega até ti a perceber o que queres partilhar.</p></div>
      <div className="showcase-highlight-grid">{highlights.map(({icon:Icon,title,text})=><article key={title}><span className="showcase-highlight-icon"><Icon size={20}/></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="showcase-story"><div className="showcase-story-inner"><div><span className="showcase-kicker">UM POUCO SOBRE MIM</span><h2>Gosto de criar<br/><em>ligações genuínas.</em></h2></div><div><p>Para mim, tudo começa com uma boa conversa. Nesta página encontras uma breve apresentação, algum contexto sobre os projetos que acompanho e uma forma simples de entrar em contacto.</p><p>O conteúdo, as fotografias e a identidade visual são escolhidos por cada pessoa. Este exemplo mostra apenas uma das muitas formas de organizar a informação.</p><a href="#contacto" className="showcase-inline-link">Vamos falar <ArrowRight size={16}/></a></div></div></section>

    <section className="showcase-steps"><div className="showcase-section-head"><span className="showcase-kicker">TUDO NO MESMO LUGAR</span><h2>O essencial para<br/><em>começar uma conversa.</em></h2></div><div className="showcase-step-grid"><article><span>01</span><Zap size={19}/><h3>Conhece a pessoa</h3><p>Uma apresentação simples, com fotografia, nome e contexto.</p></article><article><span>02</span><Compass size={19}/><h3>Percebe a proposta</h3><p>Informação organizada para saberes o que podes perguntar.</p></article><article><span>03</span><MessageCircle size={19}/><h3>Entra em contacto</h3><p>Um caminho direto para continuar a conversa.</p></article></div></section>

    <section className="showcase-contact" id="contacto"><div><span className="showcase-kicker">A PRÓXIMA CONVERSA COMEÇA AQUI</span><h2>Faz sentido falarmos?</h2><p>Se quiseres saber mais, envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões.</p></div><a href="https://wa.me/" className="showcase-contact-button" aria-label="Exemplo de contacto, número fictício">Exemplo de botão de contacto <ArrowRight size={17}/></a></section>

    <section className="showcase-faq"><div><span className="showcase-kicker">PERGUNTAS FREQUENTES</span><h2>Informação simples.<br/><em>Sem complicações.</em></h2></div><div className="showcase-faq-list"><details><summary>Esta é uma página real? <ChevronDown size={17}/></summary><p>Não. É um exemplo visual com nome e conteúdo fictícios, criado para demonstrar a estrutura de uma página pessoal.</p></details><details><summary>Posso escolher o aspeto da minha página? <ChevronDown size={17}/></summary><p>Sim. A identidade visual, a composição e os conteúdos serão definidos contigo antes da preparação da página.</p></details><details><summary>Como posso saber as condições? <ChevronDown size={17}/></summary><p>Envia um pedido de informação. Todas as condições serão confirmadas antes de qualquer contratação ou pagamento.</p></details></div></section>

    <section className="showcase-final"><span className="showcase-kicker">A TUA HISTÓRIA, A TUA PÁGINA</span><h2>Agora imagina este espaço<br/><em>com a tua identidade.</em></h2><p>Explora as possibilidades e descobre como podes apresentar-te online de forma simples.</p><Link href="/checkout" className="showcase-primary">Quero saber mais <ArrowRight size={17}/></Link></section>

    <footer className="showcase-footer"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><span>Exemplo de demonstração · Serviço independente.</span><Link href="/">Voltar ao início</Link></footer>
    <div className="showcase-mobile-cta"><a href="#contacto">Fala comigo <ArrowRight size={17}/></a></div>
    <div className="showcase-disclaimer"><ShieldCheck size={14}/> Demonstração fictícia. O botão de contacto não representa um contacto real.</div>
  </main>;
}
