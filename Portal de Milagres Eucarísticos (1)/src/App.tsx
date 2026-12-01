import { FormEvent, useMemo, useState } from "react";
import heroImage from "./assets/news-hero.png";

type NewsItem = {
  section: string;
  title: string;
  summary: string;
  time: string;
  image?: string;
  color?: string;
};

const news: NewsItem[] = [
  {
    section: "Brasil",
    title: "Frente fria avança e capitais entram em alerta para temporais",
    summary: "Defesa Civil orienta moradores de áreas de risco; previsão indica chuva forte até a madrugada.",
    time: "Há 18 minutos",
    image: heroImage,
  },
  {
    section: "Economia",
    title: "Mercado reduz previsão de inflação pela terceira semana seguida",
    summary: "Analistas também revisaram as estimativas para o crescimento da economia neste ano.",
    time: "Há 42 minutos",
    color: "bg-[#184e77]",
  },
  {
    section: "Tecnologia",
    title: "Nova geração de IA muda rotina de pequenas empresas",
    summary: "Ferramentas já ajudam em tarefas de atendimento, estoque e planejamento.",
    time: "Há 1 hora",
    color: "bg-[#5d3c6f]",
  },
  {
    section: "Mundo",
    title: "Líderes chegam a acordo para ampliar ajuda humanitária",
    summary: "Documento conjunto prevê novos corredores e monitoramento internacional.",
    time: "Há 2 horas",
    color: "bg-[#356859]",
  },
  {
    section: "Cultura",
    title: "Festival anuncia atrações nacionais e programação gratuita",
    summary: "Evento ocupará parques e centros culturais durante dois fins de semana.",
    time: "Há 2 horas",
    color: "bg-[#d36635]",
  },
  {
    section: "Saúde",
    title: "Campanha de vacinação terá horário estendido neste sábado",
    summary: "Postos estarão abertos em todas as regiões; veja quem pode se vacinar.",
    time: "Há 3 horas",
    color: "bg-[#187f78]",
  },
];

const latest = [
  ["10:42", "Congresso inicia votação de novas regras para o transporte público"],
  ["10:28", "Dólar opera em queda e bolsa abre em alta nesta manhã"],
  ["10:11", "Seleção encerra preparação para o amistoso de amanhã"],
  ["09:56", "Universidades divulgam calendário do segundo semestre"],
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
      <path d="m8 5 11 7-11 7V5Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<NewsItem | null>(null);
  const [newsletter, setNewsletter] = useState(false);

  const filtered = useMemo(
    () => news.filter((item) => `${item.section} ${item.title} ${item.summary}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletter(true);
  }

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      <div className="bg-[#f5f5f5] text-[11px] text-[#5f6368]">
        <div className="mx-auto flex h-9 max-w-[1240px] items-center justify-between px-4 sm:px-6">
          <div className="flex gap-5 font-semibold">
            <a href="#">Notícias</a><a href="#esportes">Esportes</a><a href="#entretenimento">Entretenimento</a>
          </div>
          <div className="hidden gap-5 sm:flex"><span>Ouça ao vivo</span><span>Previsão do tempo: 24°</span></div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-[#c4170c] text-white shadow-md">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-5">
            <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide" aria-label="Abrir menu">
              <span className="flex w-5 flex-col gap-1.5"><span className="h-0.5 bg-white" /><span className="h-0.5 bg-white" /><span className="h-0.5 bg-white" /></span>
              <span className="hidden sm:inline">Menu</span>
            </button>
            <div className="hidden h-8 w-px bg-white/30 sm:block" />
            <span className="hidden text-xs font-semibold uppercase tracking-widest sm:inline">Portal de notícias</span>
          </div>
          <a href="#" className="font-display text-[34px] font-black leading-none tracking-[-.08em]">PULSO<span className="text-[#ffcc00]">.</span></a>
          <button onClick={() => setSearchOpen(!searchOpen)} className="flex h-10 items-center gap-3 rounded bg-[#a7140b] px-3 text-sm sm:w-52" aria-label="Abrir busca">
            <SearchIcon /><span className="hidden text-white/75 sm:inline">Buscar</span>
          </button>
        </div>
        {searchOpen && (
          <div className="border-t border-white/20 bg-[#a7140b]">
            <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-4 sm:px-6">
              <SearchIcon />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-lg outline-none placeholder:text-white/60" placeholder="O que você procura?" />
              {query && <button onClick={() => setQuery("")} className="text-xs font-bold uppercase">Limpar</button>}
            </div>
          </div>
        )}
        {menuOpen && (
          <nav className="absolute left-0 top-full w-full bg-white text-[#202124] shadow-xl">
            <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-8 px-6 py-7 text-sm font-bold sm:grid-cols-4">
              {["Últimas", "Brasil", "Política", "Economia", "Mundo", "Tecnologia", "Saúde", "Cultura"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="border-b border-[#ededed] py-3 hover:text-[#c4170c]">{item}</a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <div className="border-b border-[#e0e0e0] bg-white">
        <nav className="scrollbar-none mx-auto flex max-w-[1240px] gap-7 overflow-x-auto px-4 py-4 text-[12px] font-bold uppercase tracking-wide text-[#5f6368] sm:px-6">
          {["Últimas", "Brasil", "Política", "Economia", "Mundo", "Tecnologia", "Saúde", "Cultura", "Podcasts"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="whitespace-nowrap transition hover:text-[#c4170c]">{item}</a>
          ))}
        </nav>
      </div>

      <main className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6">
        {query && (
          <section className="mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#c4170c]">Resultados da busca</p>
            <h1 className="mt-2 text-3xl font-bold">Notícias sobre “{query}”</h1>
            <div className="mt-6 divide-y divide-[#e0e0e0]">
              {filtered.map((item) => (
                <button key={item.title} onClick={() => setSelected(item)} className="block w-full py-5 text-left">
                  <span className="text-xs font-bold uppercase text-[#c4170c]">{item.section}</span>
                  <h2 className="mt-1 text-xl font-bold">{item.title}</h2>
                </button>
              ))}
              {!filtered.length && <p className="py-10 text-[#5f6368]">Nenhuma notícia encontrada.</p>}
            </div>
          </section>
        )}

        {!query && (
          <>
            <section className="mb-10 flex items-center gap-3 border-b border-[#e0e0e0] pb-4">
              <span className="rounded-sm bg-[#c4170c] px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white">Ao vivo</span>
              <p className="text-sm font-semibold">Acompanhe as principais notícias desta manhã</p>
              <span className="ml-auto hidden text-xs text-[#5f6368] sm:block">Atualizado há 3 min</span>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.55fr_.85fr]">
              <button onClick={() => setSelected(news[0])} className="group relative min-h-[520px] overflow-hidden rounded-sm text-left text-white sm:min-h-[590px]">
                <img src={heroImage} alt="Cidade brasileira após forte temporal" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                  <span className="inline-block rounded-sm bg-[#c4170c] px-2 py-1 text-[10px] font-black uppercase tracking-wider">Tempo severo</span>
                  <h1 className="mt-4 max-w-3xl text-[36px] font-black leading-[1.05] tracking-[-.035em] sm:text-[52px]">Frente fria avança e capitais entram em alerta para temporais</h1>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">Defesa Civil orienta moradores de áreas de risco; chuva forte deve seguir até a madrugada.</p>
                </div>
              </button>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <button onClick={() => setSelected(news[1])} className="news-panel group flex min-h-[282px] flex-col justify-end bg-[#f7f3ed] p-7 text-left">
                  <span className="news-label">Economia</span>
                  <h2 className="mt-3 text-[28px] font-black leading-[1.08] tracking-[-.025em] group-hover:text-[#c4170c]">Mercado reduz previsão de inflação pela terceira semana seguida</h2>
                  <p className="mt-3 text-sm text-[#5f6368]">Veja as novas projeções</p>
                </button>
                <button onClick={() => setSelected(news[2])} className="news-panel group flex min-h-[282px] flex-col justify-end bg-[#202124] p-7 text-left text-white">
                  <div className="mb-auto flex size-12 items-center justify-center rounded-full bg-[#c4170c]"><PlayIcon /></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#ff7a70]">Tecnologia</span>
                  <h2 className="mt-3 text-[27px] font-black leading-[1.08] tracking-[-.025em]">Como a nova geração de IA muda a rotina de pequenas empresas</h2>
                </button>
              </div>
            </section>

            <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
              <div>
                <div className="section-heading"><h2>Mais notícias</h2><a href="#">Ver todas <ArrowIcon /></a></div>
                <div className="divide-y divide-[#dedede]">
                  {news.slice(3).map((item) => (
                    <article key={item.title} className="grid gap-5 py-7 sm:grid-cols-[200px_1fr]">
                      <button onClick={() => setSelected(item)} className={`relative aspect-[16/10] overflow-hidden ${item.color}`}>
                        <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(135deg,transparent_40%,white_41%,transparent_42%),linear-gradient(45deg,transparent_60%,white_61%,transparent_62%)]" />
                        <span className="absolute left-5 top-5 text-5xl font-black text-white/25">{item.section.slice(0, 1)}</span>
                      </button>
                      <button onClick={() => setSelected(item)} className="text-left">
                        <span className="news-label">{item.section}</span>
                        <h3 className="mt-2 text-[24px] font-extrabold leading-tight tracking-[-.02em] hover:text-[#c4170c]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-[#5f6368]">{item.summary}</p>
                        <p className="mt-3 text-xs text-[#777]">{item.time}</p>
                      </button>
                    </article>
                  ))}
                </div>
              </div>

              <aside id="últimas">
                <div className="border-t-4 border-[#c4170c] bg-[#f7f7f7] p-6">
                  <h2 className="text-xl font-black">Últimas notícias</h2>
                  <div className="mt-5 divide-y divide-[#ddd]">
                    {latest.map(([time, title]) => (
                      <a href="#" key={title} className="block py-4">
                        <span className="text-xs font-bold text-[#c4170c]">{time}</span>
                        <p className="mt-1 text-sm font-bold leading-5 hover:text-[#c4170c]">{title}</p>
                      </a>
                    ))}
                  </div>
                  <a href="#" className="mt-5 flex items-center gap-2 text-xs font-black uppercase text-[#c4170c]">Veja todas <ArrowIcon /></a>
                </div>

                <div className="mt-7 border border-[#ddd] p-6">
                  <p className="text-xs font-black uppercase tracking-wider text-[#c4170c]">Newsletter</p>
                  <h3 className="mt-2 text-2xl font-black leading-tight">O dia começa aqui.</h3>
                  <p className="mt-2 text-sm leading-5 text-[#5f6368]">As notícias essenciais da manhã, direto no seu e-mail.</p>
                  {newsletter ? (
                    <p className="mt-5 rounded bg-[#e8f5e9] p-3 text-sm font-bold text-[#256029]">Cadastro realizado com sucesso.</p>
                  ) : (
                    <form onSubmit={submitNewsletter} className="mt-5">
                      <input type="email" required placeholder="Digite seu e-mail" className="h-11 w-full border border-[#bbb] px-3 text-sm outline-none focus:border-[#c4170c]" />
                      <button className="mt-2 h-11 w-full bg-[#c4170c] text-xs font-black uppercase tracking-wider text-white hover:bg-[#a7140b]">Quero receber</button>
                    </form>
                  )}
                </div>
              </aside>
            </section>

            <section id="esportes" className="mt-16 bg-[#0c6938] px-6 py-10 text-white sm:px-9">
              <div className="flex items-end justify-between border-b border-white/25 pb-5">
                <div><p className="text-xs font-bold uppercase tracking-widest text-white/65">Esportes</p><h2 className="mt-1 text-3xl font-black">Rodada de hoje</h2></div>
                <a href="#" className="hidden items-center gap-2 text-xs font-bold uppercase sm:flex">Ver tabela <ArrowIcon /></a>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[["19:00", "Atlético", "Cruzeiro"], ["21:00", "Flamengo", "Bahia"], ["21:30", "Palmeiras", "Fortaleza"]].map(([time, teamA, teamB]) => (
                  <div key={teamA} className="bg-white p-5 text-[#202124]">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#777]">Campeonato Brasileiro · {time}</p>
                    <div className="mt-4 flex items-center justify-between font-extrabold"><span>{teamA}</span><span className="text-[#aaa]">×</span><span>{teamB}</span></div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bg-[#a7140b] text-white">
        <div className="mx-auto max-w-[1240px] px-6 py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-display text-3xl font-black tracking-[-.08em]">PULSO<span className="text-[#ffcc00]">.</span></span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold"><a href="#">Sobre</a><a href="#">Termos de uso</a><a href="#">Privacidade</a><a href="#">Contato</a></div>
          </div>
          <p className="mt-8 border-t border-white/20 pt-5 text-[11px] text-white/65">© 2025 Pulso Notícias. Informação em tempo real, com contexto e responsabilidade.</p>
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelected(null)}>
          <article className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white" onClick={(e) => e.stopPropagation()}>
            {selected.image && <img src={selected.image} alt="" className="h-60 w-full object-cover" />}
            <button onClick={() => setSelected(null)} className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white text-2xl shadow-lg" aria-label="Fechar">×</button>
            <div className="p-7 sm:p-10">
              <span className="news-label">{selected.section}</span>
              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{selected.title}</h2>
              <p className="mt-4 text-lg leading-7 text-[#5f6368]">{selected.summary}</p>
              <p className="mt-5 text-xs text-[#777]">{selected.time} · Por Redação Pulso</p>
              <div className="my-7 h-px bg-[#ddd]" />
              <p className="leading-7 text-[#3c4043]">A notícia está em atualização. Equipes acompanham os desdobramentos e novas informações serão adicionadas a esta reportagem ao longo do dia.</p>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
