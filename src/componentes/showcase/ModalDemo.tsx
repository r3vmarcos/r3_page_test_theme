import { IconeSvg } from "./IconeSvg";

type ModalDemoProps = {
  aberto: boolean;
  aoFechar: () => void;
};

// === MODAL DE DEMONSTRAÇÃO | inicio ===
export function ModalDemo({ aberto, aoFechar }: ModalDemoProps) {
  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-overlay backdrop-blur-sm p-4">
      <div className="bg-popover border border-border rounded-xl shadow-2xl max-w-md w-full p-6 relative">
        <button type="button" onClick={aoFechar} className="absolute top-4 right-4 text-muted hover:text-text" aria-label="Fechar modal">
          <IconeSvg nome="fechar" className="w-6 h-6" />
        </button>
        <h3 className="font-title text-2xl font-bold mb-2">Acesso Restrito</h3>
        <p className="text-muted mb-6">Autenticação necessária para acessar os vetores de dobra espacial. Confirme sua credencial.</p>
        <div className="flex gap-3 justify-end">
          <button type="button" onClick={aoFechar} className="px-4 py-2 rounded-lg font-mono text-sm border border-border hover:bg-surface-hover">
            Cancelar
          </button>
          <button type="button" onClick={aoFechar} className="px-4 py-2 rounded-lg font-mono text-sm bg-primary text-primary hover:bg-primary-hover shadow-lg">
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
// === MODAL DE DEMONSTRAÇÃO | fim ===
