import { IconeSvg } from "./IconeSvg";

type PaginaSocialProps = {
  aoAbrirModal: () => void;
};

// === PAGINA SOCIAL | inicio ===
export function PaginaSocial({ aoAbrirModal }: PaginaSocialProps) {
  const posts = [
    { titulo: "Lancamento visual", metrica: "12.8k", texto: "Novo pacote de componentes aplicado com tokens dinamicos.", tag: "Design" },
    { titulo: "Relatorio semanal", metrica: "8.4k", texto: "Crescimento de engajamento em todos os canais digitais.", tag: "Dados" },
    { titulo: "Bastidores", metrica: "5.1k", texto: "Uma previa da identidade sendo testada em formatos reais.", tag: "Equipe" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6">
        <div className="bg-surface rounded-xl border border-border p-6 md:p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-primary text-primary flex items-center justify-center border border-focus shadow-lg shadow-primary/20">
              <IconeSvg nome="raio" className="w-9 h-9" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-link mb-1">@nexuscorp</p>
              <h1 className="font-title text-3xl md:text-5xl font-bold uppercase">Canal Social</h1>
              <p className="text-muted mt-2">Conteudo, comunidade e lancamentos em um feed tematico.</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              ["128k", "seguidores"],
              ["4.8%", "engajamento"],
              ["36", "campanhas"],
            ].map(([valor, rotulo]) => (
              <div key={rotulo} className="bg-surface-secondary rounded-lg border border-border p-4">
                <strong className="font-title text-2xl text-text block">{valor}</strong>
                <span className="font-mono text-[10px] uppercase text-muted">{rotulo}</span>
              </div>
            ))}
          </div>

          <button type="button" onClick={aoAbrirModal} className="font-mono text-xs uppercase font-bold px-5 py-3 rounded-lg bg-primary text-primary border border-focus hover:bg-primary-hover transition-all">
            Abrir campanha
          </button>
        </div>

        <aside className="bg-background rounded-xl border border-border p-5">
          <h2 className="font-mono text-sm uppercase text-link mb-4">Agenda de publicacao</h2>
          <div className="space-y-3">
            {["Carrossel de produto", "Video curto", "Post institucional", "Enquete da comunidade"].map((item, indice) => (
              <div key={item} className="flex items-center justify-between rounded-lg border border-border bg-surface p-3">
                <span className="text-sm text-text">{item}</span>
                <span className="font-mono text-[10px] text-muted">D+{indice + 1}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {posts.map((post) => (
          <article key={post.titulo} className="bg-surface rounded-xl border border-border overflow-hidden">
            <div className="aspect-[4/3] bg-muted relative">
              <div className="absolute inset-0 bg-secondary opacity-30" />
              <div className="absolute bottom-4 left-4 rounded-full bg-background/80 border border-border px-3 py-1 font-mono text-[10px] uppercase text-link backdrop-blur">
                {post.tag}
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-title text-xl font-bold">{post.titulo}</h3>
                <span className="font-mono text-xs text-link">{post.metrica}</span>
              </div>
              <p className="text-sm text-muted">{post.texto}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
// === PAGINA SOCIAL | fim ===

// === PAGINA VIDEOS | inicio ===
export function PaginaVideos() {
  const videos = ["Primeiros passos", "Design tokens", "Componentes", "Publicacao"];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <section className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="aspect-video bg-background flex items-center justify-center relative">
          <div className="absolute inset-0 bg-secondary opacity-20" />
          <button type="button" className="relative z-10 w-20 h-20 rounded-full bg-primary text-primary border border-focus shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 transition-transform" aria-label="Reproduzir video">
            <IconeSvg nome="play" className="w-10 h-10" />
          </button>
          <div className="absolute left-5 bottom-5 right-5">
            <p className="font-mono text-xs uppercase text-link mb-2">Video destaque</p>
            <h1 className="font-title text-3xl md:text-5xl font-bold text-text">Guia visual da interface</h1>
          </div>
        </div>
        <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-muted max-w-2xl">Uma pagina para validar players, cards de aula, estados ativos e listas de conteudo com a paleta aplicada.</p>
          <button type="button" className="font-mono text-xs uppercase font-bold px-5 py-3 rounded-lg bg-primary text-primary border border-focus hover:bg-primary-hover transition-all">Assistir agora</button>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-[0.7fr_1.3fr] gap-6">
        <aside className="bg-surface rounded-xl border border-border p-5">
          <h2 className="font-mono text-sm uppercase text-link mb-4">Playlist</h2>
          <div className="space-y-3">
            {videos.map((video, indice) => (
              <button key={video} type="button" className={`w-full text-left rounded-lg border p-3 transition-colors ${indice === 0 ? "border-focus bg-surface-selected" : "border-border bg-surface-secondary hover:bg-surface-hover"}`}>
                <span className="font-mono text-[10px] uppercase text-muted">Aula {indice + 1}</span>
                <strong className="block text-sm text-text mt-1">{video}</strong>
              </button>
            ))}
          </div>
        </aside>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {videos.map((video, indice) => (
            <article key={video} className="bg-surface rounded-xl border border-border overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <IconeSvg nome="play" className="w-10 h-10 text-link" />
              </div>
              <div className="p-4">
                <h3 className="font-title text-xl font-bold">{video}</h3>
                <p className="font-mono text-[10px] uppercase text-muted mt-1">{8 + indice * 3} min</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
// === PAGINA VIDEOS | fim ===

// === PAGINA EMAIL | inicio ===
export function PaginaEmail() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-background border border-border rounded-xl overflow-hidden shadow-lg">
        <header className="bg-surface border-b border-border px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary text-primary flex items-center justify-center">
              <IconeSvg nome="raio" className="w-5 h-5" />
            </div>
            <span className="font-title text-xl font-bold uppercase">Nexus Mail</span>
          </div>
          <span className="font-mono text-[10px] uppercase text-muted">Newsletter</span>
        </header>

        <section className="px-6 py-12 text-center border-b border-border">
          <p className="font-mono text-xs uppercase text-link mb-4">Edicao mensal</p>
          <h1 className="font-title text-4xl md:text-6xl font-bold uppercase mb-5">Atualizacao de produto</h1>
          <p className="text-muted max-w-2xl mx-auto leading-relaxed">Modelo de email para testar contraste, hierarquia, botoes, cards e blocos editoriais em todos os temas.</p>
          <button type="button" className="mt-8 font-mono text-xs uppercase font-bold px-7 py-3.5 rounded-lg bg-primary text-primary border border-focus hover:bg-primary-hover transition-all">Ver novidades</button>
        </section>

        <section className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5 border-b border-border">
          {["Resumo executivo", "Metricas do mes"].map((titulo) => (
            <article key={titulo} className="bg-surface rounded-xl border border-border p-5">
              <h2 className="font-title text-2xl font-bold mb-2">{titulo}</h2>
              <p className="text-sm text-muted leading-relaxed">Bloco modular com fundo, borda e texto controlados pelos tokens do tema ativo.</p>
            </article>
          ))}
        </section>

        <section className="p-6">
          <div className="rounded-xl border border-border bg-surface-secondary p-5">
            <h2 className="font-mono text-sm uppercase text-link mb-4">Preferencias</h2>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
              <input type="email" placeholder="seu.email@empresa.com" className="w-full bg-background border border-input focus:border-focus focus:ring-1 focus:ring-ring rounded-lg px-4 py-3 text-text placeholder-placeholder outline-none" />
              <button type="button" className="font-mono text-xs uppercase font-bold px-5 py-3 rounded-lg bg-primary text-primary border border-focus hover:bg-primary-hover transition-all">Assinar</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
// === PAGINA EMAIL | fim ===
