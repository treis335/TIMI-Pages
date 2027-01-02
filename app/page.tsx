import Link from "next/link";
import { ArrowUpRight, Bike, Globe2, Play, Sparkles } from "lucide-react";
import "./timi-funnel.css";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function JoinLink({ className = "" }: { className?: string }) {
  return (
    <a className={`timi-cta ${className}`} href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
      Registar gratuitamente <ArrowUpRight size={19} strokeWidth={2.3} />
    </a>
  );
}

export default function Home() {
  return (
    <main className="timi-page">
      <header className="timi-header">
        <Link href="/" className="timi-logo" aria-label="TIMI">TIMI<span>®</span></Link>
        <nav className="timi-nav" aria-label="Navegação principal">
          <a href="#video">Apresentação</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#videos">Vídeos</a>
        </nav>
      </header>

      <section className="timi-hero">
        <div className="timi-hero-image" role="img" aria-label="Bicicleta elétrica numa cidade" />
        <div className="timi-hero-content">
          <span className="timi-eyebrow"><i /> MOBILIDADE EM MOVIMENTO</span>
          <h1>Há uma nova forma de <em>ir mais longe.</em></h1>
          <p>Descobre a TIMI e a sua proposta de mobilidade partilhada para deslocações urbanas.</p>
          <div className="timi-hero-actions">
            <JoinLink />
            <a className="timi-watch-link" href="#video"><Play size={16} fill="currentColor" /> Ver apresentação</a>
          </div>
          <span className="timi-hero-note"><i /> Registo gratuito. Sem compromisso.</span>
        </div>
        <span className="timi-image-note">TIMI · MOBILIDADE PARTILHADA</span>
      </section>

      <section className="timi-intro-strip" aria-label="Sobre a TIMI">
        <div><Bike size={19} /><span>BICICLETAS PARTILHADAS</span></div>
        <div><Sparkles size={18} /><span>MOBILIDADE ELÉTRICA</span></div>
        <div><Globe2 size={19} /><span>UM PROJETO INTERNACIONAL</span></div>
      </section>

      <section className="timi-video" id="video" aria-labelledby="timi-video-title">
        <div className="timi-video-heading">
          <span>ENTRA NO UNIVERSO TIMI</span>
          <h2>Vê. Descobre. <em>Imagina.</em></h2>
          <p>Começa por conhecer melhor o projeto através desta apresentação.</p>
        </div>
        <div className="timi-video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/--sCm6fQ2_A?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3"
            title="Vídeo de apresentação da TIMI"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section className="timi-how" id="como-funciona">
        <div className="timi-section-heading">
          <span>COMEÇA POR AQUI</span>
          <h2>Conhecer é o primeiro passo.</h2>
          <p>Conhece a proposta, explora a plataforma e decide com toda a informação.</p>
        </div>
        <div className="timi-steps">
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><Play size={22} /></span><span className="timi-step-number">01 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Vê a apresentação</h3><p>Conhece a ideia e percebe como funciona o conceito de mobilidade partilhada.</p></div>
          </article>
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><Bike size={24} /></span><span className="timi-step-number">02 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Explora o projeto</h3><p>Descobre a proposta da TIMI, as bicicletas e a informação disponível na plataforma.</p></div>
          </article>
          <article className="timi-step-card">
            <div className="timi-step-top"><span className="timi-step-icon"><ArrowUpRight size={23} /></span><span className="timi-step-number">03 <i>/ 03</i></span></div>
            <div className="timi-step-copy"><h3>Decide ao teu ritmo</h3><p>Depois de conheceres a plataforma, decides se queres avançar para a ativação.</p></div>
          </article>
        </div>
      </section>

      <section className="timi-testimonials" aria-labelledby="timi-testimonials-title">
        <div className="timi-testimonials-heading">
          <span>EXPERIÊNCIAS TIMI</span>
          <h2>Histórias que dão <em>rosto</em> ao projeto.</h2>
          <p>Conheça diferentes pontos de vista sobre a experiência TIMI.</p>
        </div>
        <div className="timi-testimonial-grid">
          {[
            { name: "Ana Ferreira", role: "🇧🇷 Brasil", image: "https://images.unsplash.com/photo-1598292254404-da6a31f7fa75?auto=format&fit=crop&crop=faces&w=900&h=1100&q=90", quote: "Conheci a TIMI e achei a proposta muito interessante. Quero continuar acompanhando e entendendo melhor o projeto." },
            { name: "Rui Santos", role: "Portugal", image: "https://images.unsplash.com/photo-1604857209516-fe60ee97246b?auto=format&fit=crop&crop=faces&w=900&h=1100&q=90", quote: "Gostei do conceito de mobilidade compartilhada e da facilidade para conhecer melhor a proposta." },
            { name: "Carla Mendes", role: "Portugal", image: "https://images.unsplash.com/photo-1617694941773-d01368cdbe6e?auto=format&fit=crop&crop=faces&w=900&h=1100&q=90", quote: "Foi muito legal conhecer melhor essa proposta de mobilidade e entender como funciona." },
            { name: "Pedro Almeida", role: "Portugal", image: "https://images.unsplash.com/photo-1601576084861-5de423553c0f?auto=format&fit=crop&crop=faces&w=900&h=1100&q=90", quote: "Estou acompanhando o projeto e consultando as informações e condições diretamente na plataforma." },
          ].map((item) => (
            <article className="timi-testimonial-tile" key={item.name}>
              <div className="timi-testimonial-person">
                <img src={item.image} alt={`Fotografia de perfil de ${item.name}`} />
                <div><strong>{item.name}</strong><span>{item.role}</span></div>
              </div>
              <blockquote>{item.quote}</blockquote>
            </article>
          ))}
        </div>
      </section>

      <section className="timi-video-testimonials" id="videos" aria-labelledby="timi-video-testimonials-title">
        <div className="timi-testimonials-heading">
          <span>CONHECE MELHOR A TIMI</span>
          <h2 id="timi-video-testimonials-title">Vídeos para descobrir <em>o projeto.</em></h2>
          <p>Conteúdos diferentes para ficares a conhecer várias dimensões da TIMI.</p>
        </div>
        <div className="timi-video-testimonial-grid">
          {[
            { title: "Vídeo de negócio", id: "uumqD1TLe64" },
            { title: "Conteúdo misto", id: "tL32K_bqeyU" },
            { title: "Sorteio presencial", id: "AXi8ye9-iDQ" },
            { title: "Vídeo TIMI", id: "NtgN-Xu0bYI" },
            { title: "Vídeo TIMI", id: "L7Zc_r5pr24" },
          ].map((video) => (
            <article className="timi-video-placeholder" key={video.id}>
              <div className="timi-video-embed">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="timi-video-placeholder-caption"><strong>{video.title}</strong><span>Vídeo TIMI</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="timi-final">
        <span>O PRÓXIMO PASSO É TEU</span>
        <h2>O futuro está em movimento.<br /><em>Vem descobri-lo.</em></h2>
        <p>Cria a tua conta gratuitamente, conhece a plataforma e decide depois se queres avançar.</p>
        <JoinLink />
        <small>O registo é gratuito. A ativação é uma decisão posterior.</small>
      </section>

      <footer className="timi-footer">
        <div className="timi-footer-top">
          <Link href="/" className="timi-logo">TIMI<span>®</span></Link>
        </div>
        <p className="timi-footer-disclosure">Apresentação independente. Não representa a TIMI. Consulta as condições oficiais antes de aderir.</p>
        <nav className="timi-footer-links" aria-label="Informação legal">
          <Link href="/informacao">Sobre esta página</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/termos">Termos</Link>
        </nav>
        <small>© {new Date().getFullYear()} · Apresentação independente</small>
      </footer>

    </main>
  );
}
