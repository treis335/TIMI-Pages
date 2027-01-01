import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Bike, CheckCircle2, MessageCircle, ShieldCheck, Users, Zap } from "lucide-react";

const REGISTER_URL = "https://timikfu.com/#/pages/login/registerView?code=da8l64";

function RegisterButton({ children }: { children: ReactNode }) {
  return (
    <a href={REGISTER_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#159b39] px-6 py-4 font-bold text-white shadow-lg shadow-green-950/20 transition hover:bg-[#117f30]">
      {children}<ArrowRight size={18}/>
    </a>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d0c] text-[#f2f6f3]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-black tracking-tight text-white">TIMI<span className="text-[#a8f36b]">.</span></Link>
        <a href={REGISTER_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#526b55] px-4 py-2.5 text-sm font-bold text-[#c5f5ae] transition hover:bg-white/5">Inscrição oficial <ArrowRight size={15}/></a>
      </header>

      <section className="relative mx-auto grid min-h-[690px] w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_.95fr]">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-500/10 blur-[110px]"/>
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#344238] px-3 py-2 text-[10px] font-bold tracking-[.18em] text-[#a8f36b]"><span className="h-2 w-2 rounded-full bg-[#a8f36b]"/> MOBILIDADE ELÉTRICA · MODELO DE PARCERIA</div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">Descobre uma nova forma de olhar para a <span className="text-[#a8f36b]">mobilidade.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#b3c0b6]">Conhece a TIMI, explora os seus equipamentos de mobilidade elétrica e percebe como funciona o modelo de parceria. Consulta a informação, esclarece as tuas dúvidas e decide ao teu ritmo.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4"><RegisterButton>Quero aderir à TIMI</RegisterButton><a href="#conhecer" className="rounded-xl border border-[#344238] px-6 py-4 font-semibold text-[#dce7de] transition hover:bg-white/5">Conhecer a proposta</a></div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#91a097]"><span><CheckCircle2 className="mr-2 inline text-[#a8f36b]" size={16}/>Informação sobre os equipamentos</span><span><CheckCircle2 className="mr-2 inline text-[#a8f36b]" size={16}/>Condições a consultar oficialmente</span></div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute inset-8 rounded-full bg-green-400/10 blur-[90px]"/>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#3b4c3e] bg-gradient-to-br from-[#1b2b20] via-[#111a14] to-[#0d1510] p-5 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.2em] text-[#a8f36b]">CONHECE A TIMI</span><Zap className="text-[#a8f36b]" size={20}/></div>
            <div className="mt-5 overflow-hidden rounded-2xl bg-[#e8f0e5]">
              <div className="relative flex h-[330px] items-center justify-center bg-gradient-to-br from-[#e7f5df] via-[#dcebd8] to-[#b9d8bd]">
                <div className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-[9px] font-black tracking-widest text-[#42734a]">MOBILIDADE ELÉTRICA</div>
                <div className="relative flex flex-col items-center text-[#27653b]">
                  <Bike size={154} strokeWidth={1.1}/>
                  <span className="mt-3 text-xs font-black tracking-[.25em]">MOVE WITH TIMI</span>
                </div>
              </div>
              <div className="p-5 text-[#172019]"><h2 className="text-2xl font-extrabold tracking-tight">Mais mobilidade.<br/><span className="text-[#159b39]">Mais possibilidades.</span></h2><p className="mt-2 text-sm leading-6 text-[#58675a]">Descobre os equipamentos e conhece o modelo de parceria TIMI.</p></div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl border border-[#405443] bg-white/[.04] p-3"><Bike className="text-[#a8f36b]" size={21}/><b className="mt-2 block text-sm">Equipamentos</b><span className="text-xs text-[#9baa9d]">Mobilidade elétrica</span></div><div className="rounded-xl border border-[#405443] bg-white/[.04] p-3"><Users className="text-[#a8f36b]" size={21}/><b className="mt-2 block text-sm">Parceria</b><span className="text-xs text-[#9baa9d]">Conhece o funcionamento</span></div></div>
          </div>
        </div>
      </section>

      <section id="conhecer" className="border-y border-[#26352c] bg-[#0d1510]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl"><span className="text-xs font-bold tracking-[.2em] text-[#a8f36b]">CONHECE A PROPOSTA</span><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Uma experiência que começa por conhecer.</h2><p className="mt-5 leading-7 text-[#aebbb2]">A TIMI reúne uma proposta ligada à mobilidade elétrica e um modelo de parceria. O primeiro passo é conhecer os produtos, perceber as condições e obter informação diretamente através dos canais oficiais.</p></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-[#344238] bg-[#111a14] p-6"><Bike className="text-[#a8f36b]" size={27}/><h3 className="mt-5 text-xl font-semibold">Equipamentos de mobilidade</h3><p className="mt-3 text-sm leading-6 text-[#9eada2]">Explora as soluções de mobilidade elétrica disponibilizadas pela TIMI e consulta as características de cada equipamento.</p></article>
            <article className="rounded-2xl border border-[#344238] bg-[#111a14] p-6"><Users className="text-[#a8f36b]" size={27}/><h3 className="mt-5 text-xl font-semibold">Modelo de parceria</h3><p className="mt-3 text-sm leading-6 text-[#9eada2]">Conhece como funciona a participação, quais os passos envolvidos e que regras se aplicam.</p></article>
            <article className="rounded-2xl border border-[#344238] bg-[#111a14] p-6"><ShieldCheck className="text-[#a8f36b]" size={27}/><h3 className="mt-5 text-xl font-semibold">Decisão informada</h3><p className="mt-3 text-sm leading-6 text-[#9eada2]">Confirma preços, recompensas e condições na documentação oficial em vigor antes de aderires.</p></article>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2">
        <div><span className="text-xs font-bold tracking-[.2em] text-[#a8f36b]">COMO COMEÇAR</span><h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">Três passos simples.</h2><div className="mt-8 space-y-6"><div className="flex gap-4"><b className="text-2xl text-[#a8f36b]">01</b><div><h3 className="font-semibold">Conhece os equipamentos</h3><p className="mt-1 text-sm leading-6 text-[#9eada2]">Consulta a informação sobre os produtos e as respetivas características.</p></div></div><div className="flex gap-4"><b className="text-2xl text-[#a8f36b]">02</b><div><h3 className="font-semibold">Esclarece as tuas dúvidas</h3><p className="mt-1 text-sm leading-6 text-[#9eada2]">Percebe o modelo de parceria e confirma todos os detalhes nos canais oficiais.</p></div></div><div className="flex gap-4"><b className="text-2xl text-[#a8f36b]">03</b><div><h3 className="font-semibold">Faz a inscrição oficial</h3><p className="mt-1 text-sm leading-6 text-[#9eada2]">Se decidires avançar, utiliza o formulário de registo oficial da TIMI.</p></div></div></div></div>
        <div className="flex flex-col justify-center rounded-3xl border border-[#344238] bg-[#111a14] p-8 md:p-10"><MessageCircle className="text-[#a8f36b]" size={30}/><h2 className="mt-5 text-3xl font-semibold">Queres dar o próximo passo?</h2><p className="mt-4 leading-7 text-[#aebbb2]">Consulta a informação oficial e faz a tua inscrição diretamente na plataforma TIMI. A adesão é uma decisão tua — informa-te primeiro sobre os termos e condições aplicáveis.</p><div className="mt-7"><RegisterButton>Ir para o registo TIMI</RegisterButton></div></div>
      </section>

      <section className="border-y border-[#26352c] bg-[#0d1510]">
        <div className="mx-auto max-w-4xl px-6 py-16"><span className="text-xs font-bold tracking-[.2em] text-[#a8f36b]">INFORMAÇÃO IMPORTANTE</span><h2 className="mt-3 text-3xl font-semibold">Antes de aderires</h2><div className="mt-7 space-y-4 text-sm leading-7 text-[#aebbb2]"><p>Consulta sempre os termos, preços, regras de participação e condições atualizadas diretamente nas fontes oficiais da TIMI.</p><p>Qualquer referência a recompensas ou resultados depende das regras aplicáveis e da atividade realizada. Não existem rendimentos garantidos. Esta página é uma apresentação informativa independente e não substitui a documentação oficial nem representa uma validação da TIMI.</p></div><a href={REGISTER_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#a8f36b]">Aceder ao registo oficial <ArrowRight size={17}/></a></div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-[#829087]"><span>Apresentação independente da proposta TIMI.</span><div className="flex gap-5"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div></footer>
    </main>
  );
}
