import Link from "next/link";
import { ArrowRight, Bike, Check, MessageCircle, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d0c] text-[#f2f6f3]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-xl font-semibold tracking-tight">TIMI <span className="text-[#a8f36b]">Pages</span></Link>
        <Link href="/preview" className="inline-flex items-center gap-2 rounded-full bg-[#a8f36b] px-4 py-2.5 text-sm font-bold text-[#101710]">Criar página <ArrowRight size={15}/></Link>
      </header>

      <section className="mx-auto grid min-h-[78vh] w-full max-w-6xl items-center gap-12 px-6 py-14 md:grid-cols-[1fr_.9fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#344238] px-3 py-2 text-[10px] font-bold tracking-[.16em] text-[#a8f36b]"><span className="h-2 w-2 rounded-full bg-[#a8f36b]"/> A TUA PÁGINA DE APRESENTAÇÃO TIMI</div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-tight md:text-7xl">Apresenta a TIMI.<br/><span className="text-[#a8f36b]">À tua maneira.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#aebbb2]">Cria uma página simples para explicar a proposta TIMI, apresentar os equipamentos e partilhar o teu contacto com quem quer saber mais.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/preview" className="inline-flex items-center gap-3 rounded-xl bg-[#a8f36b] px-6 py-4 font-semibold text-[#101710]">Construir a minha página <ArrowRight size={18}/></Link>
            <span className="text-sm text-[#9aa79e]">Sem registo. Começa já.</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#91a097]"><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Um único modelo</span><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Pré-visualização imediata</span><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Feito para telemóvel</span></div>
        </div>

        <div className="mx-auto w-full max-w-md rounded-[2rem] border border-[#344238] bg-[#111a14] p-3 shadow-2xl shadow-black/40">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#f4f7f2] text-[#172019]">
            <div className="bg-gradient-to-br from-[#e7f5df] via-[#f4f7f2] to-[#dcecff] px-6 pb-7 pt-7">
              <div className="flex items-center justify-between"><span className="text-lg font-black tracking-tight text-[#159b39]">TIMI</span><span className="rounded-full bg-white/80 px-3 py-1 text-[9px] font-bold tracking-wider text-[#52704e]">PÁGINA DE APRESENTAÇÃO</span></div>
              <div className="mt-8">
                <p className="text-[10px] font-bold tracking-[.2em] text-[#64805c]">CONHECE A PROPOSTA TIMI</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight">Mobilidade elétrica.<br/><span className="text-[#159b39]">Uma nova oportunidade.</span></h2>
                <p className="mt-3 text-sm leading-6 text-[#58675a]">Conhece os equipamentos, o modelo de parceria e as condições diretamente com o teu representante.</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/85 p-3"><Bike className="text-[#159b39]" size={20}/><b className="mt-2 block text-xs">Bicicletas elétricas</b><small className="text-[10px] text-[#6b786d]">Soluções de mobilidade</small></div>
                <div className="rounded-xl bg-white/85 p-3"><Users className="text-[#159b39]" size={20}/><b className="mt-2 block text-xs">Parceria TIMI</b><small className="text-[10px] text-[#6b786d]">Informação e acompanhamento</small></div>
              </div>
            </div>
            <div className="px-6 py-6">
              <p className="text-center text-[9px] font-bold tracking-[.18em] text-[#71816f]">O TEU REPRESENTANTE</p>
              <div className="mt-3 flex items-center justify-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full bg-[#dcebd5] font-bold text-[#477441]">MC</div><div><b className="block text-sm">Mariana Costa</b><small className="text-xs text-[#778477]">Parceira TIMI · Exemplo ilustrativo</small></div></div>
              <a href="https://timikfu.com/#/pages/login/registerView?code=da8l64" target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#159b39] px-4 py-3 text-sm font-bold text-white"><ArrowRight size={16}/> Quero aderir à TIMI</a>
            </div>
          </div>
          <p className="py-3 text-center text-[10px] tracking-[.14em] text-[#8d9b90]">UM MODELO · PERSONALIZADO COM OS TEUS DADOS</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 border-t border-[#26352c] px-6 py-10 md:grid-cols-3">
        <div className="flex gap-3"><Bike className="mt-1 text-[#a8f36b]" size={20}/><div><b className="text-sm">Apresenta os equipamentos</b><p className="mt-1 text-xs leading-5 text-[#91a097]">Mostra a informação essencial sobre as soluções de mobilidade TIMI.</p></div></div>
        <div className="flex gap-3"><Users className="mt-1 text-[#a8f36b]" size={20}/><div><b className="text-sm">Explica a parceria</b><p className="mt-1 text-xs leading-5 text-[#91a097]">Ajuda as pessoas a conhecer o modelo e a esclarecer dúvidas.</p></div></div>
        <div className="flex gap-3"><ShieldCheck className="mt-1 text-[#a8f36b]" size={20}/><div><b className="text-sm">Informação transparente</b><p className="mt-1 text-xs leading-5 text-[#91a097]">Condições e recompensas devem ser confirmadas na documentação oficial em vigor.</p></div></div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#26352c] px-6 py-6 text-xs text-[#829087]">
        <span>© {new Date().getFullYear()} TIMI Pages · Ferramenta independente.</span>
        <div className="flex gap-5"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div>
      </footer>
    </main>
  );
}
