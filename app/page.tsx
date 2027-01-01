import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d0c] text-[#f2f6f3]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-xl font-semibold tracking-tight">TIMI <span className="text-[#a8f36b]">Pages</span></Link>
        <Link href="/entrar" className="text-sm text-[#c4d1c7] hover:text-white">Entrar <ArrowRight className="ml-1 inline" size={14}/></Link>
      </header>

      <section className="mx-auto grid min-h-[78vh] w-full max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1fr_0.85fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#344238] px-3 py-2 text-xs tracking-wide text-[#a8f36b]"><span className="h-2 w-2 rounded-full bg-[#a8f36b]"/> UM MODELO. UM LINK. SIMPLES.</div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">A tua página TIMI.<br/><span className="text-[#a8f36b]">Pronta a partilhar.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#aebbb2]">Cria uma página pessoal para te apresentares e partilhares os teus contactos. Nós tratamos da página e do alojamento.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="/entrar?mode=register" className="inline-flex items-center gap-3 rounded-xl bg-[#a8f36b] px-6 py-4 font-semibold text-[#101710]">Criar a minha página <ArrowRight size={18}/></Link>
            <Link href="/preview" className="text-sm text-[#c4d1c7] underline decoration-[#526356] underline-offset-4">Ver exemplo</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#91a097]"><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Um único modelo</span><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Feito para telemóvel</span><span><Check className="mr-2 inline text-[#a8f36b]" size={15}/>Editável</span></div>
        </div>

        <div className="mx-auto w-full max-w-sm rounded-[2rem] border border-[#344238] bg-[#111a14] p-3 shadow-2xl shadow-black/40">
          <div className="rounded-[1.5rem] bg-[#e9eee8] px-6 py-8 text-[#172019]">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#cbd8c8] text-2xl font-semibold">A</div>
            <p className="text-center text-[10px] font-semibold tracking-[0.2em] text-[#667568]">A MINHA PÁGINA</p>
            <h2 className="mt-3 text-center text-3xl font-semibold">Olá, sou Alex.</h2>
            <p className="mt-3 text-center text-sm leading-6 text-[#5b685d]">Este é o meu espaço para me apresentar e partilhar a minha atividade.</p>
            <div className="mt-7 border-t border-[#d1d9d0] pt-5"><p className="text-xs font-semibold tracking-wide text-[#647166]">SOBRE MIM</p><p className="mt-2 text-sm leading-6 text-[#37443a]">Conhece um pouco mais sobre mim e entra em contacto.</p></div>
            <div className="mt-6 rounded-xl bg-[#18251b] px-4 py-3 text-center text-sm font-semibold text-white">Entrar em contacto <ArrowRight className="ml-2 inline" size={15}/></div>
          </div>
          <p className="py-3 text-center text-[10px] tracking-[0.18em] text-[#8d9b90]">UM MODELO · A TUA INFORMAÇÃO</p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#26352c] px-6 py-6 text-xs text-[#829087]">
        <span>© {new Date().getFullYear()} TIMI Pages · Serviço independente.</span>
        <div className="flex gap-5"><Link href="/privacidade">Privacidade</Link><Link href="/termos">Condições</Link></div>
      </footer>
    </main>
  );
}
