import { IconeSvg } from "./IconeSvg";
import type { VisibilidadeSecoes } from "@/types/tema";

type SecoesShowcaseProps = {
  visibilidadeSecoes: VisibilidadeSecoes;
  aoAbrirModal: () => void;
};

// === SEÇÕES DO SHOWCASE | inicio ===
export function SecoesShowcase({ visibilidadeSecoes, aoAbrirModal }: SecoesShowcaseProps) {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 py-16 text-center border-b border-border">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-surface text-link border-border text-[10px] font-mono uppercase tracking-widest mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Sistema Operante
        </div>
        <h1 className="font-title text-4xl md:text-6xl font-bold uppercase tracking-tight leading-tight mb-6 max-w-4xl mx-auto">
          Biblioteca Completa de <br /><span className="text-link">Interface de Usuário</span>
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore todos os elementos do design system em um único lugar. Botões, formulários, tipografia e layouts adaptativos gerenciados por tokens semânticos em React.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#typo" className="font-mono text-sm uppercase font-bold tracking-wider px-8 py-3.5 rounded-lg bg-primary text-primary hover:bg-primary-hover active:bg-primary-active border border-focus shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
            <IconeSvg nome="play" className="w-4 h-4" /> Explorar Componentes
          </a>
          <button type="button" onClick={aoAbrirModal} className="font-mono text-sm uppercase font-bold tracking-wider px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-hover border border-border text-text transition-all">
            Abrir Modal
          </button>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <IndiceInterno visibilidadeSecoes={visibilidadeSecoes} />
        <div className="lg:col-span-3 space-y-16">
          {visibilidadeSecoes.tipografia && <SecaoTipografia />}
          {visibilidadeSecoes.cards && <SecaoCards />}
          {visibilidadeSecoes.midia && <SecaoMidia />}
          {visibilidadeSecoes.parallax && <SecaoParallax />}
          {visibilidadeSecoes.grid && <SecaoGrid />}
          {visibilidadeSecoes.universe && <SecaoUniverse />}
          {visibilidadeSecoes.animacoes && <SecaoAnimacoes />}
          {visibilidadeSecoes.fundos && <SecaoFundos />}
          {visibilidadeSecoes.formulario && <SecaoFormulario />}
          {visibilidadeSecoes.feedback && <SecaoFeedback />}
        </div>
      </div>
    </>
  );
}
// === SEÇÕES DO SHOWCASE | fim ===

// === ÍNDICE INTERNO | inicio ===
function IndiceInterno({ visibilidadeSecoes }: { visibilidadeSecoes: VisibilidadeSecoes }) {
  const links = [
    { href: "#typo", label: "Tipografia", visivel: visibilidadeSecoes.tipografia },
    { href: "#cards", label: "Cards & Grid", visivel: visibilidadeSecoes.cards },
    { href: "#parallax", label: "Parallax", visivel: visibilidadeSecoes.parallax },
    { href: "#grid", label: "Grid", visivel: visibilidadeSecoes.grid },
    { href: "#universe", label: "Universe", visivel: visibilidadeSecoes.universe },
    { href: "#animacoes", label: "Animações", visivel: visibilidadeSecoes.animacoes },
    { href: "#fundos", label: "Fundos", visivel: visibilidadeSecoes.fundos },
    { href: "#media", label: "Mídia & Carrossel", visivel: visibilidadeSecoes.midia },
    { href: "#forms", label: "Formulários", visivel: visibilidadeSecoes.formulario },
    { href: "#feedback", label: "Feedback & Badges", visivel: visibilidadeSecoes.feedback },
  ];

  return (
    <aside className="hidden lg:block lg:col-span-1">
      <div className="bg-surface rounded-xl border border-border p-5 sticky top-24">
        <h3 className="font-mono text-xs uppercase text-muted font-bold tracking-wider mb-4 border-b border-border pb-2">Índice da Página</h3>
        <ul className="space-y-3 font-sans text-sm">
          {links.map((link) => 
            link.visivel && (
              <li key={link.href}>
                <a href={link.href} className="text-link font-medium flex items-center justify-between group hover:text-link">
                  {link.label} <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </a>
              </li>
            )
          )}
        </ul>

        <div className="mt-8 bg-surface-secondary border border-border rounded-lg p-4 text-center">
          <div className="w-10 h-10 mx-auto bg-secondary text-link rounded-full flex items-center justify-center mb-3">
            <IconeSvg nome="info" className="w-5 h-5" />
          </div>
          <h4 className="font-title font-bold mb-1">Suporte</h4>
          <p className="text-xs text-muted mb-3">Precisa de ajuda com o sistema?</p>
          <button type="button" className="w-full text-[10px] font-mono uppercase bg-background border border-border rounded py-2 hover:border-focus text-text transition-colors">Documentação</button>
        </div>
      </div>
    </aside>
  );
}
// === ÍNDICE INTERNO | fim ===

// === SEÇÃO TIPOGRAFIA | inicio ===
function SecaoTipografia() {
  const icones = ["home", "cubo", "grafico", "engrenagem"] as const;

  return (
    <section id="typo">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Tipografia e Ícones</h2>
      <div className="bg-surface rounded-xl border border-border p-6 md:p-8 space-y-6">
        <BlocoTipografia marcador="Heading 1 (H1)"><h1 className="font-title text-4xl font-bold text-text">O Rápido Raposo Marrom</h1></BlocoTipografia>
        <BlocoTipografia marcador="Heading 2 (H2)"><h2 className="font-mono text-2xl font-bold text-text">Pula Sobre o Cão Preguiçoso</h2></BlocoTipografia>
        <BlocoTipografia marcador="Heading 3 (H3)"><h3 className="font-sans text-xl font-bold text-muted">Testando a legibilidade em subtítulos menores.</h3></BlocoTipografia>
        <BlocoTipografia marcador="Paragraph (P)">
          <p className="font-sans text-base text-muted leading-relaxed max-w-2xl">
            Este é um parágrafo de texto padrão. O design system utiliza Tailwind CSS combinado com variáveis CSS dinâmicas para garantir que o contraste acompanhe o tema selecionado no menu lateral.
          </p>
        </BlocoTipografia>

        <div className="pt-4 border-t border-border">
          <span className="text-[10px] font-mono text-placeholder uppercase block mb-3">Pacote de Ícones Base</span>
          <div className="flex flex-wrap gap-4 text-muted">
            {icones.map((icone) => (
              <div key={icone} className="p-3 bg-surface-secondary border border-border rounded-lg hover:text-link transition-colors cursor-pointer">
                <IconeSvg nome={icone} className="w-6 h-6" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
// === SEÇÃO TIPOGRAFIA | fim ===

type BlocoTipografiaProps = {
  marcador: string;
  children: React.ReactNode;
};

function BlocoTipografia({ marcador, children }: BlocoTipografiaProps) {
  return (
    <div>
      <span className="text-[10px] font-mono text-placeholder uppercase">{marcador}</span>
      {children}
    </div>
  );
}

// === SEÇÃO CARDS | inicio ===
function SecaoCards() {
  const cards = [
    {
      modulo: "Módulo 01",
      titulo: "Análise de Dados",
      texto: "Cards interativos projetados para exibir informações cruciais com hierarquia visual clara.",
      classe: "text-link"
    },
    {
      modulo: "Módulo 02",
      titulo: "Processador Lógico",
      texto: "A grade ajusta-se automaticamente em dispositivos móveis para manter a usabilidade.",
      classe: "text-warning"
    }
  ];

  return (
    <section id="cards">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Cards e Grade</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <div key={card.titulo} className="bg-surface rounded-xl border border-border overflow-hidden hover:border-focus transition-colors group">
            <div className="h-40 bg-muted flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-secondary opacity-30 group-hover:opacity-50 transition-opacity" />
              <IconeSvg nome="imagem" className="w-12 h-12 text-placeholder relative z-10" />
            </div>
            <div className="p-6">
              <span className={`text-[10px] font-mono uppercase tracking-wider mb-2 block ${card.classe}`}>{card.modulo}</span>
              <h3 className="font-title text-xl font-bold mb-2">{card.titulo}</h3>
              <p className="font-sans text-sm text-muted mb-4">{card.texto}</p>
              <a href="#forms" className="font-mono text-xs text-text hover:text-link flex items-center gap-1 font-bold">Ler Documentação <span className="group-hover:translate-x-1 transition-transform">→</span></a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
// === SEÇÃO CARDS | fim ===

// === SEÇÃO PARALLAX | inicio ===
function SecaoParallax() {
  return (
    <section id="parallax">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Efeito Parallax</h2>
      <div className="relative h-96 rounded-xl overflow-hidden border border-border group">
        {/* Camada de fundo (mais lenta) */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-secondary to-primary opacity-20 transition-transform duration-100"
          style={{
            transform: "translateY(0px)"
          }}
        />
        
        {/* Camada intermediária */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-transform duration-75"
          style={{
            transform: "translateY(-5px)"
          }}
        >
          <div className="text-center pointer-events-none">
            <h3 className="text-4xl font-title font-bold text-text mb-2">Parallax Scroll</h3>
            <p className="text-muted font-sans">Mova o mouse sobre a área para ver o efeito</p>
          </div>
        </div>

        {/* Camada rápida (mais rápida) */}
        <div 
          className="absolute inset-0 flex items-end justify-between p-8 transition-transform duration-50"
          style={{
            transform: "translateY(10px)"
          }}
        >
          <div className="w-20 h-20 rounded-lg bg-primary opacity-30 blur-lg" />
          <div className="w-24 h-24 rounded-lg bg-secondary opacity-30 blur-lg" />
          <div className="w-20 h-20 rounded-lg bg-warning opacity-30 blur-lg" />
        </div>
      </div>
      
      <div className="mt-6 bg-surface rounded-xl border border-border p-6">
        <p className="font-sans text-sm text-muted mb-4">
          O efeito parallax cria profundidade ao mover diferentes camadas em velocidades variadas. Este componente demonstra a técnica com gradientes e elementos layered.
        </p>
        <code className="block bg-background text-code p-3 rounded text-xs font-mono text-muted border border-border">
          translateY(var) - Valores negativos para camadas rápidas, positivos para lentas
        </code>
      </div>
    </section>
  );
}
// === SEÇÃO PARALLAX | fim ===

// === SEÇÃO GRID | inicio ===
function SecaoGrid() {
  const itensGrid = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    titulo: `Item ${i + 1}`,
    cor: `hsl(${(i * 30) % 360}, 70%, 60%)`
  }));

  return (
    <section id="grid">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Sistema de Grid Responsivo</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {itensGrid.map((item) => (
          <div
            key={item.id}
            className="aspect-square rounded-lg border border-border bg-surface overflow-hidden hover:border-focus transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
          >
            <div 
              className="w-full h-2/3 transition-all group-hover:h-3/4"
              style={{ backgroundColor: item.cor, opacity: 0.3 }}
            />
            <div className="p-3 flex items-center justify-center h-1/3">
              <span className="font-mono text-xs text-muted font-bold group-hover:text-link transition-colors">
                {item.titulo}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-surface rounded-xl border border-border p-6">
        <p className="font-sans text-sm text-muted">
          Grid flexível que se adapta: 2 colunas em mobile, 3 em tablet e 4 em desktop. Perfeito para galerias, portfolios e layouts de produtos.
        </p>
      </div>
    </section>
  );
}
// === SEÇÃO GRID | fim ===

// === SEÇÃO UNIVERSE | inicio ===
function SecaoUniverse() {
  const particulas = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: i * 0.1,
    tamanho: Math.random() * 8 + 2,
    distancia: Math.random() * 150 + 50
  }));

  return (
    <section id="universe">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Universe - Animação Orbital</h2>
      <div className="relative w-full h-96 rounded-xl border border-border bg-background overflow-hidden">
        {/* Stella Central */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-warning shadow-lg shadow-primary/50 flex items-center justify-center">
            <div className="w-4 h-4 bg-primary rounded-full" />
          </div>
        </div>

        {/* Órbitas */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-32 h-32 rounded-full border border-border/30 animate-spin" style={{ animationDuration: "20s" }} />
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-56 h-56 rounded-full border border-border/20 animate-spin" style={{ animationDuration: "40s", animationDirection: "reverse" }} />
        </div>

        {/* Planetas/Partículas */}
        {particulas.map((p) => (
          <div
            key={p.id}
            className="absolute top-1/2 left-1/2 animate-spin"
            style={{
              width: p.distancia * 2,
              height: p.distancia * 2,
              animationDuration: `${30 + p.id * 2}s`,
              animationDelay: `-${p.delay}s`,
              transform: "translate(-50%, -50%)"
            }}
          >
            <div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 rounded-full bg-secondary shadow-lg shadow-secondary/50"
              style={{
                width: p.tamanho,
                height: p.tamanho
              }}
            />
          </div>
        ))}

        {/* Label */}
        <div className="absolute bottom-4 left-4 font-mono text-xs text-muted bg-background/80 px-3 py-2 rounded border border-border backdrop-blur-sm">
          Sistema Solar Dinâmico
        </div>
      </div>

      <div className="mt-6 bg-surface rounded-xl border border-border p-6">
        <p className="font-sans text-sm text-muted">
          Simulação visual de um universo com órbitas rotacionais. Perfeito para dashboards, visualizações de dados e interfaces de ciência/tecnologia.
        </p>
      </div>
    </section>
  );
}
// === SEÇÃO UNIVERSE | fim ===

// === SEÇÃO ANIMAÇÕES | inicio ===
function SecaoAnimacoes() {
  return (
    <section id="animacoes">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Animações Avançadas</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pulse */}
        <div className="bg-surface rounded-xl border border-border p-8 flex flex-col items-center justify-center min-h-40">
          <div className="w-16 h-16 bg-primary rounded-lg animate-pulse shadow-lg shadow-primary/30 mb-4" />
          <span className="font-mono text-xs text-muted uppercase">Pulse Animation</span>
        </div>

        {/* Bounce */}
        <div className="bg-surface rounded-xl border border-border p-8 flex flex-col items-center justify-center min-h-40">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-4 h-4 bg-secondary rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-muted uppercase mt-4">Bounce Animation</span>
        </div>

        {/* Shimmer */}
        <div className="bg-surface rounded-xl border border-border p-8 flex flex-col items-center justify-center min-h-40">
          <div className="w-32 h-12 bg-gradient-to-r from-surface via-primary to-surface bg-200% rounded-lg animate-shimmer mb-4" />
          <span className="font-mono text-xs text-muted uppercase">Shimmer Effect</span>
        </div>

        {/* Rotate */}
        <div className="bg-surface rounded-xl border border-border p-8 flex flex-col items-center justify-center min-h-40">
          <div className="w-16 h-16 bg-gradient-to-br from-warning to-primary rounded-lg animate-spin mb-4" />
          <span className="font-mono text-xs text-muted uppercase">Rotate Animation</span>
        </div>
      </div>
    </section>
  );
}
// === SEÇÃO ANIMAÇÕES | fim ===

// === SEÇÃO FUNDOS | inicio ===
function SecaoFundos() {
  return (
    <section id="fundos">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Padrões de Fundo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gradiente Sutileza */}
        <div className="h-48 rounded-xl border border-border bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden flex items-center justify-center">
          <span className="font-mono text-sm text-muted">Gradiente Sutil</span>
        </div>

        {/* Padrão Grid */}
        <div 
          className="h-48 rounded-xl border border-border overflow-hidden flex items-center justify-center"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, .05) 25%, rgba(255, 255, 255, .05) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, .05) 75%, rgba(255, 255, 255, .05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "50px 50px"
          }}
        >
          <span className="font-mono text-sm text-muted">Padrão Grid</span>
        </div>

        {/* Dots */}
        <div 
          className="h-48 rounded-xl border border-border overflow-hidden flex items-center justify-center"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "20px 20px"
          }}
        >
          <span className="font-mono text-sm text-muted">Padrão Pontilhado</span>
        </div>

        {/* Waves */}
        <div 
          className="h-48 rounded-xl border border-border overflow-hidden flex items-center justify-center bg-surface"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(var(--primary), 0.1) 20%, transparent 20%),
              radial-gradient(circle at 80% 80%, rgba(var(--secondary), 0.1) 20%, transparent 20%)
            `
          }}
        >
          <span className="font-mono text-sm text-muted">Padrão Ondulado</span>
        </div>
      </div>
    </section>
  );
}
// === SEÇÃO FUNDOS | fim ===

// === SEÇÃO MÍDIA | inicio ===
function SecaoMidia() {
  return (
    <section id="media">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Mídia e Carrossel</h2>
      <div className="bg-surface border border-border rounded-xl p-4 mb-6 relative group overflow-hidden">
        <div className="aspect-[21/9] bg-background rounded-lg border border-input flex flex-col items-center justify-center relative min-h-[180px]">
          <span className="font-mono text-muted uppercase tracking-widest">Banner Principal</span>
          <span className="text-xs text-placeholder mt-2">1920 x 820</span>
          <button type="button" className="absolute left-4 w-10 h-10 rounded-full bg-surface/80 border border-border flex items-center justify-center text-text hover:bg-surface-hover backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Slide anterior"><IconeSvg nome="setaEsquerda" /></button>
          <button type="button" className="absolute right-4 w-10 h-10 rounded-full bg-surface/80 border border-border flex items-center justify-center text-text hover:bg-surface-hover backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Próximo slide"><IconeSvg nome="setaDireita" /></button>
          <div className="absolute bottom-4 flex gap-2"><div className="w-2 h-2 rounded-full bg-primary" /><div className="w-2 h-2 rounded-full bg-border" /><div className="w-2 h-2 rounded-full bg-border" /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-video bg-muted rounded-xl border border-border flex items-center justify-center relative group">
          <div className="w-16 h-16 rounded-full bg-primary text-primary flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg shadow-primary/30">
            <span className="ml-1 text-3xl leading-none">▶</span>
          </div>
          <span className="absolute bottom-3 left-4 text-xs font-mono text-muted bg-background/80 px-2 py-1 rounded backdrop-blur-md">Vídeo Incorporado</span>
        </div>
        <div className="grid grid-cols-2 grid-rows-2 gap-2 min-h-[220px]">
          <div className="bg-surface rounded-lg border border-border" /><div className="bg-surface rounded-lg border border-border" /><div className="bg-surface rounded-lg border border-border" />
          <div className="bg-surface rounded-lg border border-border flex items-center justify-center font-mono text-xs text-muted cursor-pointer hover:bg-surface-hover">+3 Fotos</div>
        </div>
      </div>
    </section>
  );
}
// === SEÇÃO MÍDIA | fim ===

// === SEÇÃO FORMULÁRIO | inicio ===
function SecaoFormulario() {
  return (
    <section id="forms">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Interação e Formulários</h2>
      <div className="bg-surface rounded-xl border border-border p-6 md:p-8">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CampoTexto rotulo="Nome do Operador" tipo="text" placeholder="Ex: Comandante Shepard" />
            <CampoTexto rotulo="Credencial (Email)" tipo="email" placeholder="identificacao@nexus.com" />
          </div>
          <div className="space-y-2">
            <label className="block font-sans text-sm font-bold text-text" htmlFor="relatorio">Relatório da Missão</label>
            <textarea id="relatorio" rows={4} placeholder="Descreva os vetores encontrados..." className="w-full bg-background border border-input focus:border-focus focus:ring-1 focus:ring-ring rounded-lg px-4 py-3 text-text placeholder-placeholder outline-none transition-all resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-surface-secondary border border-border rounded-lg">
            <GrupoChecks />
            <GrupoRadios />
          </div>
          <div className="flex justify-end pt-4">
            <button type="button" className="font-mono text-sm uppercase font-bold tracking-wider px-8 py-4 rounded-lg bg-primary text-primary hover:bg-primary-hover active:bg-primary-active border border-focus shadow-lg w-full md:w-auto transition-all">Transmitir Dados</button>
          </div>
        </form>
      </div>
    </section>
  );
}
// === SEÇÃO FORMULÁRIO | fim ===

type CampoTextoProps = {
  rotulo: string;
  tipo: "text" | "email";
  placeholder: string;
};

function CampoTexto({ rotulo, tipo, placeholder }: CampoTextoProps) {
  const id = rotulo.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div className="space-y-2">
      <label className="block font-sans text-sm font-bold text-text" htmlFor={id}>{rotulo}</label>
      <input id={id} type={tipo} placeholder={placeholder} className="w-full bg-background border border-input focus:border-focus focus:ring-1 focus:ring-ring rounded-lg px-4 py-3 text-text placeholder-placeholder outline-none transition-all" />
    </div>
  );
}

function GrupoChecks() {
  return (
    <div className="space-y-3">
      <span className="block font-mono text-xs uppercase text-muted mb-2">Permissões (Checkboxes)</span>
      <label className="flex items-center gap-3 cursor-pointer group"><input type="checkbox" defaultChecked className="w-4 h-4 rounded border-input text-primary bg-background focus:ring-focus" /><span className="text-sm text-text group-hover:text-link transition-colors">Acesso ao Log Principal</span></label>
      <label className="flex items-center gap-3 cursor-pointer group"><input type="checkbox" className="w-4 h-4 rounded border-input text-primary bg-background focus:ring-focus" /><span className="text-sm text-text group-hover:text-link transition-colors">Notificações por Telemetria</span></label>
    </div>
  );
}

function GrupoRadios() {
  return (
    <div className="space-y-3">
      <span className="block font-mono text-xs uppercase text-muted mb-2">Nível de Segurança (Radios)</span>
      <label className="flex items-center gap-3 cursor-pointer group"><input type="radio" name="seguranca" defaultChecked className="w-4 h-4 border-input text-primary bg-background focus:ring-focus" /><span className="text-sm text-text group-hover:text-link transition-colors">Padrão (Alpha)</span></label>
      <label className="flex items-center gap-3 cursor-pointer group"><input type="radio" name="seguranca" className="w-4 h-4 border-input text-primary bg-background focus:ring-focus" /><span className="text-sm text-text group-hover:text-link transition-colors">Restrito (Omega)</span></label>
    </div>
  );
}

// === SEÇÃO FEEDBACK | inicio ===
function SecaoFeedback() {
  return (
    <section id="feedback" className="pb-10">
      <h2 className="font-mono text-xl text-link font-bold mb-6 flex items-center gap-2"><span className="text-placeholder">#</span> Avaliações & Estados</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <AlertaVisual tipo="sucesso" titulo="Operação Bem Sucedida" texto="Sistemas operando dentro dos parâmetros normais." />
        <AlertaVisual tipo="erro" titulo="Falha Crítica Detectada" texto="Ruptura no casco do setor 7. Evacuação recomendada." />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Depoimento nome="Dra. Sarah Lin" cargo="Engenheira Chefe" texto="A implementação deste Design System reduziu o tempo de desenvolvimento orbital em 40%. A adaptação de cores é impecável." />
        <Depoimento nome="Cmd. Taggart" cargo="Piloto Tático" texto="Os tokens semânticos escalam perfeitamente para qualquer interface, do painel de controle ao HUD da nave." />
      </div>
    </section>
  );
}
// === SEÇÃO FEEDBACK | fim ===

type AlertaVisualProps = {
  tipo: "sucesso" | "erro";
  titulo: string;
  texto: string;
};

function AlertaVisual({ tipo, titulo, texto }: AlertaVisualProps) {
  const sucesso = tipo === "sucesso";
  return (
    <div className={`p-4 rounded-lg border flex gap-3 items-start ${sucesso ? "bg-success border-[var(--text-success)]" : "bg-error border-[var(--text-destructive)]"}`}>
      <IconeSvg nome={sucesso ? "check" : "alerta"} className={`w-5 h-5 mt-0.5 ${sucesso ? "text-success" : "text-destructive"}`} />
      <div>
        <h4 className={`font-bold text-sm ${sucesso ? "text-success" : "text-destructive"}`}>{titulo}</h4>
        <p className="text-xs text-text mt-1 opacity-80">{texto}</p>
      </div>
    </div>
  );
}

type DepoimentoProps = {
  nome: string;
  cargo: string;
  texto: string;
};

function Depoimento({ nome, cargo, texto }: DepoimentoProps) {
  return (
    <div className="bg-surface p-6 rounded-xl border border-border relative">
      <IconeSvg nome="aspas" className="w-8 h-8 text-primary absolute top-4 right-4 opacity-20" />
      <p className="font-sans text-muted italic mb-6">“{texto}”</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-surface-secondary border border-border" />
        <div>
          <h4 className="font-bold text-sm text-text">{nome}</h4>
          <span className="text-xs font-mono text-placeholder">{cargo}</span>
        </div>
      </div>
    </div>
  );
}
