import { IconeSvg } from "./IconeSvg";

type CabecalhoShowcaseProps = {
  nomeTema: string;
};

// === CABEÇALHO DO SHOWCASE | inicio ===
export function CabecalhoShowcase({ nomeTema }: CabecalhoShowcaseProps) {
  return (
    <header className="bg-surface/80 backdrop-blur-md border-b border-border sticky top-[57px] z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary font-bold shadow-lg shadow-primary/20">
            <IconeSvg nome="raio" className="w-5 h-5" />
          </div>
          <span className="font-title text-xl font-bold tracking-widest uppercase">
            Nexus<span className="text-link">Corp</span>
          </span>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar no sistema..."
              className="w-full bg-background border border-input focus:border-focus focus:ring-1 focus:ring-ring rounded-full py-2 pl-10 pr-4 text-sm text-text placeholder-placeholder outline-none transition-all"
            />
            <IconeSvg nome="buscar" className="w-4 h-4 absolute left-4 top-3 text-placeholder" />
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
          <a href="#typo" className="text-link font-bold">Painel</a>
          <a href="#cards" className="text-muted hover:text-text transition-colors">Relatórios</a>
          <a href="#forms" className="text-muted hover:text-text transition-colors">Config</a>
        </nav>

        <div className="hidden lg:block ml-6 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] uppercase text-muted">
          {nomeTema}
        </div>

        <button type="button" className="md:hidden text-text hover:text-link" aria-label="Abrir menu">
          <IconeSvg nome="menu" className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
// === CABEÇALHO DO SHOWCASE | fim ===
