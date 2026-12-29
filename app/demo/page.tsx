import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Eye, LayoutTemplate, Smartphone, Sparkles } from "lucide-react";

const designs = [
  { id: "signature", name: "Signature", style: "Moderno e sofisticado", description: "Uma presença marcante, com tons escuros, contraste e detalhes luminosos.", kicker: "A TUA PRÓXIMA ETAPA", headline: "Dá forma às tuas ideias.", copy: "Um espaço pensado para apresentar o teu percurso e iniciar novas conversas.", label: "Vamos conversar" },
  { id: "editorial", name: "Editorial", style: "Elegante e intemporal", description: "Tipografia expressiva, tons naturais e uma apresentação com personalidade.", kicker: "PESSOAS. IDEIAS. POSSIBILIDADES.", headline: "As boas histórias começam aqui.", copy: "Partilha o que te inspira e dá a conhecer o teu trabalho com clareza.", label: "Conhece a minha história" },
  { id: "minimal", name: "Minimal", style: "Claro e essencial", description: "Uma composição leve, organizada e sem elementos desnecessários.", kicker: "OLÁ, SOU ALEX", headline: "Simplesmente, eu.", copy: "O essencial sobre mim, aquilo que faço e a melhor forma de entrar em contacto.", label: "Fala comigo" },
  { id: "studio", name: "Studio", style: "Criativo e arrojado", description: "Contraste forte, energia visual e títulos que não passam despercebidos.", kicker: "IDEIAS EM MOVIMENTO", headline: "PENSA. PARTILHA. CONECTA.", copy: "Uma identidade visual com atitude para uma apresentação que se destaca.", label: "Bora conversar" },
  { id: "horizon", name: "Horizon", style: "Luminoso e contemporâneo", description: "Azuis suaves, linhas limpas e uma experiência fresca em qualquer ecrã.", kicker: "UM NOVO HORIZONTE", headline: "O próximo passo começa contigo.", copy: "Apresenta a tua visão e deixa a porta aberta a novas oportunidades.", label: "Descobre mais" },
  { id: "atelier", name: "Atelier", style: "Orgânico e acolhedor", description: "Tons quentes, composição editorial e uma sensação mais pessoal.", kicker: "COM TEMPO E INTENÇÃO", headline: "Cada percurso tem uma história.", copy: "Um lugar cuidado para partilhares o teu caminho e criares ligações genuínas.", label: "Vamos falar" },
] as const;

export default function DemoPage() {
  return <main className="showroom-page">
    <header className="showroom-nav">
      <Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link>
      <div className="showroom-nav-actions"><span><Eye size={14}/> GALERIA DE EXEMPLOS</span><Link href="/" className="showcase-back"><ArrowLeft size={15}/> Início</Link></div>
    </header>

    <section className="showroom-hero">
      <div className="showroom-hero-copy">
        <span className="showcase-kicker"><Sparkles size={13}/> DESCOBRE O TEU PRÓXIMO ESPAÇO ONLINE</span>
        <h1>Não tens de imaginar.<br/><em>Vê como pode ficar.</em></h1>
        <p>Explora seis estilos para uma página pessoal onde podes apresentar a oportunidade que partilhas, contar a tua história e facilitar o contacto. O conteúdo e a identidade visual são teus.</p>
        <div className="showroom-hero-actions"><Link href="/preview" className="showcase-primary">Personalizar um exemplo <ArrowRight size={17}/></Link><a href="#modelos" className="showcase-secondary">Ver os seis modelos <ChevronDown size={16}/></a></div>
        <div className="showroom-proof"><span><Check size={14}/> Adaptado a telemóvel</span><span><Check size={14}/> Conteúdo personalizável</span><span><Check size={14}/> Um link para partilhar</span></div>
      </div>
      <div className="showroom-hero-art">
        <div className="showroom-device showroom-device-back"><div className="showroom-device-top"/><div className="showroom-device-lines"/><div className="showroom-device-photo"/></div>
        <div className="showroom-device showroom-device-front"><div className="showroom-device-top"/><div className="showroom-device-photo"/><b>Olá, sou Alex.</b><span>Um espaço só teu.</span><i>Fala comigo <ArrowRight size={10}/></i></div>
        <div className="showroom-floating-label"><Smartphone size={16}/><span><b>Mobile first</b><small>Feito para todos os ecrãs</small></span></div>
      </div>
    </section>

    <section className="showroom-gallery-section" id="modelos">
      <div className="showroom-section-heading"><div><span className="showcase-kicker">SEIS FORMAS DE TE APRESENTARES</span><h2>Escolhe a identidade<br/><em>que fala por ti.</em></h2></div><p>Não são apenas cores diferentes. Cada tema tem uma linguagem visual própria, para que a tua página tenha personalidade.</p></div>
      <div className="showroom-grid">
        {designs.map((design,index)=><article className="showroom-card" key={design.id}>
          <div className={"showroom-screen shot-"+design.id}>
            <div className="showroom-screen-nav"><b>t.</b><span>Sobre mim</span><span>Contacto</span><i/></div>
            <div className="showroom-screen-content"><small>{design.kicker}</small><strong>{design.headline}</strong><p>{design.copy}</p><span className="showroom-screen-button">{design.label} <ArrowRight size={11}/></span></div>
            <div className="showroom-screen-portrait"><span>A</span><small>ALEX MORGAN</small></div>
            <div className="showroom-screen-bottom"><i/><i/><i/></div>
            <span className="showroom-screen-number">0{index+1}</span>
          </div>
          <div className="showroom-card-copy"><div><span className="showroom-card-index">0{index+1} / 06</span><h3>{design.name}</h3><span>{design.style}</span></div><p>{design.description}</p></div>
        </article>)}
      </div>
      <div className="showroom-gallery-footer"><span>Todos os exemplos usam conteúdo fictício.</span><Link href="/preview">Experimentar e personalizar <ArrowRight size={16}/></Link></div>
    </section>

    <section className="showroom-process"><div className="showroom-process-inner"><div><span className="showcase-kicker">DA IDEIA À TUA PÁGINA</span><h2>O teu espaço.<br/><em>Sem complicações.</em></h2><p>Escolhe o estilo que gostas, indica como queres apresentar-te e confirma todos os detalhes antes de avançar.</p><Link href="/preview" className="showcase-primary">Personalizar o meu exemplo <ArrowRight size={17}/></Link></div><div className="showroom-process-steps"><article><b>01</b><div><h3>Escolhe o visual</h3><p>Explora os temas e a composição que melhor representam a tua identidade.</p></div></article><article><b>02</b><div><h3>Personaliza a mensagem</h3><p>Nome, fotografia, apresentação da oportunidade e formas de contacto.</p></div></article><article><b>03</b><div><h3>Revê antes de publicar</h3><p>As condições e os detalhes são confirmados contigo antes de qualquer compromisso.</p></div></article></div></div></section>

    <section className="showroom-final"><span className="showcase-kicker">PRONTO PARA EXPERIMENTAR?</span><h2>Vê a tua página<br/><em>ganhar forma.</em></h2><p>Experimenta diferentes temas, altera os textos e vê uma pré-visualização em tempo real.</p><Link href="/preview" className="showcase-primary">Personalizar a minha página <ArrowRight size={17}/></Link></section>
    <footer className="showcase-footer"><Link href="/" className="brand"><span className="brand-mark">t<span>.</span></span><span>TIMI <b>Pages</b></span></Link><span>Exemplos visuais · Conteúdo fictício · Serviço independente.</span><Link href="/">Voltar ao início</Link></footer>
  </main>;
}
