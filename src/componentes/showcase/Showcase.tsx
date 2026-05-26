import { forwardRef, useState } from "react";
import { CabecalhoShowcase } from "./CabecalhoShowcase";
import { IconeSvg } from "./IconeSvg";
import { PaginaEmail, PaginaSocial, PaginaVideos } from "./PaginasShowcase";
import { RodapeShowcase } from "./RodapeShowcase";
import { SecoesShowcase } from "./SecoesShowcase";
import type { VisibilidadeSecoes } from "@/types/tema";

type AbaShowcase = "landing" | "social" | "videos" | "email";

type ShowcaseProps = {
  nomeTema: string;
  visibilidadeSecoes: VisibilidadeSecoes;
  aoAbrirModal: () => void;
  aoVoltarTopo: () => void;
};

// === ÁREA DE PRÉVIA DO TEMA | inicio ===
export const Showcase = forwardRef<HTMLElement, ShowcaseProps>(function Showcase({ nomeTema, visibilidadeSecoes, aoAbrirModal, aoVoltarTopo }, ref) {
  const [abaAtiva, setAbaAtiva] = useState<AbaShowcase>("landing");

  const abas: { id: AbaShowcase; label: string }[] = [
    { id: "landing", label: "Landing" },
    { id: "social", label: "Redes sociais" },
    { id: "videos", label: "Videos" },
    { id: "email", label: "Email" },
  ];
  const abaAtual = abas.find((aba) => aba.id === abaAtiva)?.label ?? "Landing";

  return (
    <main ref={ref} className="md:col-span-3 lg:col-span-4 rounded-2xl border border-border bg-surface-secondary overflow-y-auto h-full relative" id="showcase-area">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none grade-tema" />
      <div className="absolute top-0 left-0 right-0 z-[60] bg-surface/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-2">
          <div className="grid grid-cols-4 rounded-lg border border-border bg-background overflow-hidden">
            {abas.map((aba) => (
              <button
                key={aba.id}
                type="button"
                onClick={() => setAbaAtiva(aba.id)}
                className={`min-w-0 px-2 py-2.5 font-mono text-[10px] md:text-xs uppercase font-bold transition-colors ${
                  abaAtiva === aba.id ? "bg-primary text-primary" : "text-muted hover:bg-surface-hover hover:text-text"
                }`}
              >
                <span className="block truncate">{aba.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-10 pt-[57px]">
        <CabecalhoShowcase nomeTema={nomeTema} />
        <div className="max-w-6xl mx-auto px-6 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-muted uppercase">
            <a href="#" className="hover:text-link">Home</a><span className="text-placeholder">/</span>
            <a href="#cards" className="hover:text-link">Componentes</a><span className="text-placeholder">/</span>
            <span className="text-text font-bold">{abaAtual}</span>
          </div>
        </div>
        {abaAtiva === "landing" && <SecoesShowcase visibilidadeSecoes={visibilidadeSecoes} aoAbrirModal={aoAbrirModal} />}
        {abaAtiva === "social" && <PaginaSocial aoAbrirModal={aoAbrirModal} />}
        {abaAtiva === "videos" && <PaginaVideos />}
        {abaAtiva === "email" && <PaginaEmail />}
        <RodapeShowcase />
        <button type="button" onClick={aoVoltarTopo} className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary-hover hover:scale-110 active:scale-95 transition-all z-40 group" aria-label="Voltar ao topo">
          <IconeSvg nome="topo" className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </main>
  );
});
// === ÁREA DE PRÉVIA DO TEMA | fim ===
