import { useState } from "react";
import { categoriasTema } from "@/dados/temas";
import { fontesDisponiveis } from "@/dados/fontes";
import type { CategoriaTemaId, SelecoesFonte, TemaVisual, VisibilidadeSecoes } from "@/types/tema";

type AbaMotor = "categoria" | "tipografia" | "secoes";

type MotorDesignProps = {
  categoriaAtiva: CategoriaTemaId;
  temaAtivo: TemaVisual;
  temasDaCategoria: TemaVisual[];
  indiceTemaAtivo: number;
  fontesAtivas: SelecoesFonte;
  visibilidadeSecoes: VisibilidadeSecoes;
  aoAlterarCategoria: (categoria: CategoriaTemaId) => void;
  aoAlterarTema: (indice: number) => void;
  aoAlterarFonte: (campo: keyof SelecoesFonte, valor: string) => void;
  aoAlterarVisibilidadeSecao: (secao: string, visivel: boolean) => void;
};

// === MOTOR DE DESIGN | inicio ===
export function MotorDesign({
  categoriaAtiva,
  temaAtivo,
  temasDaCategoria,
  indiceTemaAtivo,
  fontesAtivas,
  visibilidadeSecoes,
  aoAlterarCategoria,
  aoAlterarTema,
  aoAlterarFonte,
  aoAlterarVisibilidadeSecao
}: MotorDesignProps) {
  const [abaAtiva, setAbaAtiva] = useState<AbaMotor>("categoria");

  const abas: { id: AbaMotor; label: string }[] = [
    { id: "categoria", label: "Categoria" },
    { id: "tipografia", label: "Tipografia" },
    { id: "secoes", label: "Seções" },
  ];

  const secoes = [
    { id: "tipografia", label: "Tipografia" },
    { id: "cards", label: "Cards" },
    { id: "midia", label: "Mídia" },
    { id: "formulario", label: "Formulário" },
    { id: "feedback", label: "Feedback" },
    { id: "parallax", label: "Parallax" },
    { id: "grid", label: "Grid" },
    { id: "universe", label: "Universe" },
    { id: "animacoes", label: "Animações" },
    { id: "fundos", label: "Fundos" },
  ] as const;

  return (
    <aside className="md:col-span-1 bg-surface p-5 md:p-6 rounded-2xl border border-border flex flex-col h-full overflow-hidden shadow-lg">
      <div className="mb-6 border-b border-border pb-4">
        <h2 className="font-mono text-lg font-bold uppercase tracking-wider">&gt; Motor de Design</h2>
        <p className="mt-2 text-xs text-muted">Tema atual: <span className="text-link font-bold">{temaAtivo.name}</span></p>
      </div>

      {/* === ABAS | inicio === */}
      <div className="grid grid-cols-3 mb-6 border-b border-border -mx-5 -mt-4 px-3 pt-4 overflow-hidden md:-mx-6 md:px-4">
        {abas.map((aba) => (
          <button
            key={aba.id}
            type="button"
            onClick={() => setAbaAtiva(aba.id)}
            className={`relative min-w-0 -ml-2 first:ml-0 rounded-t-lg border border-border border-b-2 px-1.5 py-2 font-mono text-[10px] uppercase font-bold transition-all md:px-2 md:text-[11px] ${
              abaAtiva === aba.id
                ? "z-20 bg-surface text-link border-b-link"
                : "z-10 bg-surface-secondary text-muted border-b-transparent hover:z-20 hover:text-text"
            }`}
          >
            <span className="block truncate">{aba.label}</span>
          </button>
        ))}
      </div>
      {/* === ABAS | fim === */}

      <div className="flex-1 overflow-hidden flex flex-col">
        {/* === ABA CATEGORIA === */}
        {abaAtiva === "categoria" && (
          <div className="space-y-4 overflow-y-auto pr-2 pb-4">
            <div>
              <label className="block font-mono text-[10px] uppercase text-muted mb-3" htmlFor="categoria-tema">
                Selecione a Categoria
              </label>
              <select
                id="categoria-tema"
                value={categoriaAtiva}
                onChange={(evento) => aoAlterarCategoria(evento.target.value as CategoriaTemaId)}
                className="w-full bg-surface-secondary border border-input rounded-lg p-2.5 font-sans text-sm focus:outline-none focus:border-focus focus:ring-1 focus:ring-ring text-text cursor-pointer"
              >
                {categoriasTema.map((categoria) => (
                  <option key={categoria.id} value={categoria.id}>
                    {categoria.nome}
                  </option>
                ))}
              </select>
            </div>
            <div className="border-t border-border pt-4">
              <h3 className="font-mono text-[10px] uppercase text-muted mb-3">Paletas</h3>
              <div className="space-y-2">
                {temasDaCategoria.map((tema, indice) => {
                  const ativo = indice === indiceTemaAtivo;

                  return (
                    <button
                      key={`${categoriaAtiva}-${tema.name}`}
                      type="button"
                      onClick={() => aoAlterarTema(indice)}
                      className={`w-full text-left p-3 rounded-xl border transition-all font-sans text-sm flex items-center justify-between group text-text ${
                        ativo ? "border-focus bg-surface-selected sombra-tema" : "border-border hover:bg-surface-hover"
                      }`}
                      aria-pressed={ativo}
                    >
                      <span className="truncate font-medium">{tema.name}</span>
                      <div className="flex gap-1.5 flex-shrink-0 ml-2">
                        <span className="w-3.5 h-3.5 rounded-full border border-border shadow-sm" style={{ backgroundColor: tema.bg }} />
                        <span className="w-3.5 h-3.5 rounded-full border border-border shadow-sm" style={{ backgroundColor: tema.accent }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* === ABA TIPOGRAFIA === */}
        {abaAtiva === "tipografia" && (
          <div className="space-y-4 overflow-y-auto pr-2 pb-4">
            <SeletorFonte rotulo="TÍTULO" valor={fontesAtivas.titulo} aoAlterar={(valor) => aoAlterarFonte("titulo", valor)} />
            <SeletorFonte rotulo="SUBTÍTULO" valor={fontesAtivas.subtitulo} aoAlterar={(valor) => aoAlterarFonte("subtitulo", valor)} />
            <SeletorFonte rotulo="CORPO" valor={fontesAtivas.corpo} aoAlterar={(valor) => aoAlterarFonte("corpo", valor)} />
            <p className="text-xs text-muted italic border-t border-border pt-4">
              Escolha as fontes para títulos, subtítulos e texto do corpo da página.
            </p>
          </div>
        )}

        {/* === ABA SEÇÕES === */}
        {abaAtiva === "secoes" && (
          <div className="space-y-2 overflow-y-auto pr-2 pb-4 flex-1">
            {secoes.map((secao) => (
              <label key={secao.id} className="flex items-center gap-2 cursor-pointer hover:text-link transition-colors p-2 rounded hover:bg-surface-hover text-xs">
                <input
                  type="checkbox"
                  checked={visibilidadeSecoes[secao.id as keyof VisibilidadeSecoes]}
                  onChange={(e) => aoAlterarVisibilidadeSecao(secao.id, e.target.checked)}
                  className="w-4 h-4 rounded border-input text-primary bg-background focus:ring-focus cursor-pointer"
                />
                <span className="font-sans text-text">{secao.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
// === MOTOR DE DESIGN | fim ===

type SeletorFonteProps = {
  rotulo: string;
  valor: string;
  aoAlterar: (valor: string) => void;
};

// === SELETOR DE FONTE | inicio ===
function SeletorFonte({ rotulo, valor, aoAlterar }: SeletorFonteProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[10px] uppercase text-placeholder w-16">{rotulo}</span>
      <select
        value={valor}
        onChange={(evento) => aoAlterar(evento.target.value)}
        className="flex-1 bg-surface-secondary border border-input rounded-md p-1.5 font-sans text-xs focus:outline-none focus:border-focus text-text cursor-pointer"
      >
        {fontesDisponiveis.map((fonte) => (
          <option key={`${rotulo}-${fonte.name}`} value={fonte.value}>
            {fonte.name}
          </option>
        ))}
      </select>
    </div>
  );
}
// === SELETOR DE FONTE | fim ===
