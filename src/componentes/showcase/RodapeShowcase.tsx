import { IconeSvg } from "./IconeSvg";

// === RODAPÉ DO SHOWCASE | inicio ===
export function RodapeShowcase() {
  return (
    <footer className="bg-surface border-t border-border pt-12 pb-6 px-6 mt-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary font-bold">
            <IconeSvg nome="raio" className="w-4 h-4" />
          </div>
          <span className="font-title text-lg font-bold tracking-widest uppercase text-muted">Nexus<span className="text-text">Corp</span></span>
        </div>

        <div className="flex items-center gap-1 font-mono text-xs">
          {['«', '1', '2', '3', '»'].map((item) => (
            <button key={item} type="button" className={`w-8 h-8 flex items-center justify-center rounded border border-border transition-colors ${item === '1' ? 'bg-primary text-primary' : 'text-muted hover:bg-surface-hover hover:text-text'}`}>{item}</button>
          ))}
        </div>

        <div className="flex gap-4">
          <a href="#" className="text-muted hover:text-link transition-colors" aria-label="Twitter"><IconeSvg nome="twitter" className="w-5 h-5" /></a>
          <a href="#" className="text-muted hover:text-link transition-colors" aria-label="Instagram"><IconeSvg nome="instagram" className="w-5 h-5" /></a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto text-center border-t border-border pt-6">
        <p className="font-mono text-xs text-placeholder">© 2026 Sistema de Interface Nexus. Todos os direitos de dobra reservados.</p>
      </div>
    </footer>
  );
}
// === RODAPÉ DO SHOWCASE | fim ===
