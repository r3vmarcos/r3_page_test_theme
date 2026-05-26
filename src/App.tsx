import { useEffect, useMemo, useRef, useState } from "react";
import { MotorDesign } from "@/componentes/layout/MotorDesign";
import { ModalDemo } from "@/componentes/showcase/ModalDemo";
import { Showcase } from "@/componentes/showcase/Showcase";
import { fontesPadrao } from "@/dados/fontes";
import { temasPorCategoria } from "@/dados/temas";
import type { CategoriaTemaId, SelecoesFonte, VisibilidadeSecoes } from "@/types/tema";
import { aplicarFontes, aplicarTokens, gerarTokensTema } from "@/utils/gerarTokens";

// === VISIBILIDADE PADRÃO DAS SEÇÕES ===
const SECOES_PADRAO: VisibilidadeSecoes = {
  tipografia: true,
  cards: true,
  midia: true,
  formulario: true,
  feedback: true,
  parallax: true,
  grid: true,
  universe: true,
  animacoes: true,
  fundos: true,
};

// === APLICAÇÃO PRINCIPAL | inicio ===
export default function App() {
  const [categoriaAtiva, setCategoriaAtiva] = useState<CategoriaTemaId>("dark");
  const [indiceTemaAtivo, setIndiceTemaAtivo] = useState(0);
  const [fontesAtivas, setFontesAtivas] = useState<SelecoesFonte>(fontesPadrao);
  const [modalAberto, setModalAberto] = useState(false);
  const [visibilidadeSecoes, setVisibilidadeSecoes] = useState<VisibilidadeSecoes>(SECOES_PADRAO);
  const showcaseRef = useRef<HTMLElement | null>(null);

  const temasDaCategoria = temasPorCategoria[categoriaAtiva];
  const temaAtivo = useMemo(() => temasDaCategoria[indiceTemaAtivo] ?? temasDaCategoria[0], [indiceTemaAtivo, temasDaCategoria]);

  useEffect(() => {
    aplicarTokens(gerarTokensTema(temaAtivo, categoriaAtiva));
  }, [categoriaAtiva, temaAtivo]);

  useEffect(() => {
    aplicarFontes(fontesAtivas);
  }, [fontesAtivas]);

  function alterarCategoria(categoria: CategoriaTemaId): void {
    setCategoriaAtiva(categoria);
    setIndiceTemaAtivo(0);
  }

  function alterarFonte(campo: keyof SelecoesFonte, valor: string): void {
    setFontesAtivas((fontesAtuais) => ({ ...fontesAtuais, [campo]: valor }));
  }

  function alterarVisibilidadeSecao(secao: string, visivel: boolean): void {
    setVisibilidadeSecoes((atuais) => ({
      ...atuais,
      [secao]: visivel,
    }));
  }

  function voltarAoTopo(): void {
    showcaseRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="bg-background text-text min-h-screen p-4 md:p-6 font-sans">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-6 h-auto md:h-[95vh]">
        <MotorDesign
          categoriaAtiva={categoriaAtiva}
          temaAtivo={temaAtivo}
          temasDaCategoria={temasDaCategoria}
          indiceTemaAtivo={indiceTemaAtivo}
          fontesAtivas={fontesAtivas}
          visibilidadeSecoes={visibilidadeSecoes}
          aoAlterarCategoria={alterarCategoria}
          aoAlterarTema={setIndiceTemaAtivo}
          aoAlterarFonte={alterarFonte}
          aoAlterarVisibilidadeSecao={alterarVisibilidadeSecao}
        />
        <Showcase ref={showcaseRef} nomeTema={temaAtivo.name.toUpperCase()} visibilidadeSecoes={visibilidadeSecoes} aoAbrirModal={() => setModalAberto(true)} aoVoltarTopo={voltarAoTopo} />
      </div>
      <ModalDemo aberto={modalAberto} aoFechar={() => setModalAberto(false)} />
    </div>
  );
}
// === APLICAÇÃO PRINCIPAL | fim ===
