# Info Project Files

## Arquivos críticos

Arquivos essenciais para inicialização, tema, build e execução do projeto.

- [`../src/main.tsx`](../src/main.tsx) -> arquivo crítico de inicialização que monta o React no elemento `root`; usado na entrada principal do Vite; depende de `App.tsx` e `index.css`.
- [`../src/App.tsx`](../src/App.tsx) -> componente crítico da aplicação que controla categoria ativa, tema ativo, fontes e modal; usado como orquestrador da interface; depende dos dados de temas, fontes e utilitários de tokens.
- [`../src/index.css`](../src/index.css) -> arquivo global de estilos que define tokens padrão, base Tailwind e utilitários visuais; usado por toda a interface; crítico para a troca dinâmica de temas.
- [`../tailwind.config.js`](../tailwind.config.js) -> configuração crítica do Tailwind que mapeia classes para variáveis CSS; usado no build e no desenvolvimento; altera diretamente o sistema visual.
- [`../vite.config.ts`](../vite.config.ts) -> configuração crítica do Vite e alias `@/`; usado no servidor local e no build.

## Páginas

Este projeto possui uma única página principal renderizada por React.

- [`../src/App.tsx`](../src/App.tsx) -> página/componente raiz que estrutura motor de design, showcase e modal; usado no fluxo principal de teste de temas; concentra o estado global local da interface.

## Componentes

Componentes reutilizáveis responsáveis pela interface visual.

- [`../src/componentes/layout/MotorDesign.tsx`](../src/componentes/layout/MotorDesign.tsx) -> componente de painel lateral que permite selecionar categoria, paleta e fontes; usado no controle do design system; é crítico para manipulação dos temas.
- [`../src/componentes/showcase/Showcase.tsx`](../src/componentes/showcase/Showcase.tsx) -> componente de área de prévia que contém cabeçalho, seções, rodapé e botão de voltar ao topo; usado para visualizar a aplicação dos temas.
- [`../src/componentes/showcase/CabecalhoShowcase.tsx`](../src/componentes/showcase/CabecalhoShowcase.tsx) -> componente de cabeçalho sticky com logo, busca, menu e tema ativo; usado na prévia da landing.
- [`../src/componentes/showcase/SecoesShowcase.tsx`](../src/componentes/showcase/SecoesShowcase.tsx) -> componente com seções de tipografia, cards, mídia, formulário e feedback; usado para testar cobertura visual dos tokens.
- [`../src/componentes/showcase/ModalDemo.tsx`](../src/componentes/showcase/ModalDemo.tsx) -> componente de modal demonstrativo; usado para validar cores de overlay, popover, bordas e botões.
- [`../src/componentes/showcase/RodapeShowcase.tsx`](../src/componentes/showcase/RodapeShowcase.tsx) -> componente de rodapé com paginação e ícones sociais; usado no showcase.
- [`../src/componentes/showcase/IconeSvg.tsx`](../src/componentes/showcase/IconeSvg.tsx) -> componente utilitário de ícones SVG inline; usado em vários componentes; evita dependência externa de ícones.

## Features

Este projeto não usa pasta `features`, porque a aplicação é uma página única de teste visual.

## Hooks

Não há hooks customizados nesta versão. O estado local é simples e fica em `App.tsx`.

## Services

Não há services nesta versão. O projeto não faz requisições externas nem usa API.

## Utils

Funções utilitárias que isolam lógica reaproveitável.

- [`../src/utils/gerarTokens.ts`](../src/utils/gerarTokens.ts) -> utilitário que gera e aplica tokens semânticos CSS a partir da paleta ativa; usado na troca de temas; crítico para o comportamento visual dinâmico.

## Types

Tipos TypeScript compartilhados.

- [`../src/types/tema.ts`](../src/types/tema.ts) -> arquivo de tipos para categorias, tema visual, fonte e seleção de fontes; usado por dados, componentes e utilitários; garante consistência em `strict: true`.

## Assets

Não há assets de imagem nesta versão. A interface usa SVG inline e placeholders visuais.

## Configurações

Arquivos de configuração do projeto, build e ambiente local.

- [`../package.json`](../package.json) -> configuração npm com scripts e dependências; usado para instalação, dev e build.
- [`../package-lock.json`](../package-lock.json) -> lockfile npm gerado e validado; usado para instalação reproduzível.
- [`../.npmrc`](../.npmrc) -> configuração npm estável para instalação no Windows; usado pelo npm durante instalação.
- [`../postcss.config.js`](../postcss.config.js) -> configuração do PostCSS para Tailwind e Autoprefixer; usado no build CSS.
- [`../tsconfig.json`](../tsconfig.json) -> configuração base TypeScript por referências; usado pelo `tsc`.
- [`../tsconfig.app.json`](../tsconfig.app.json) -> configuração TypeScript da aplicação; usado para validar TS/TSX.
- [`../tsconfig.node.json`](../tsconfig.node.json) -> configuração TypeScript do Vite; usado para validar `vite.config.ts`.
- [`../config/servidor_dev.env`](../config/servidor_dev.env) -> configuração de host e porta para scripts BAT; usado em `z_run_dev.bat`.

## Scripts BAT

Scripts para facilitar execução no Windows.

- [`../z_menu.bat`](../z_menu.bat) -> menu raiz que mostra nome, porta e opções de execução; usado para operação rápida no Windows.
- [`../z_run_dev.bat`](../z_run_dev.bat) -> script que lê `config/servidor_dev.env` e executa Vite com host/porta; usado para rodar o projeto localmente.
- [`../z_npm_install.bat`](../z_npm_install.bat) -> script de instalação rápida de dependências; usado para executar `npm install`.
- [`../z_bat_vscode.bat`](../z_bat_vscode.bat) -> script simples para abrir o projeto no VS Code; usado com `code .`.
- [`../bats/Cloudflare/Opcoes_Cloudflare.bat`](../bats/Cloudflare/Opcoes_Cloudflare.bat) -> menu auxiliar de comandos Cloudflare Pages; usado quando o projeto for publicado.

## Documentação

Arquivos de contexto, validação e histórico.

- [`../README.md`](../README.md) -> documentação principal com stack, execução, estrutura e próximos passos; usado por desenvolvedores e revisão do projeto.
- [`../AGENTS.md`](../AGENTS.md) -> regras e contexto para uso com agentes/Codex; usado para manter padrões técnicos em futuras alterações.
- [`../prompts.md`](../prompts.md) -> histórico resumido de prompts do projeto; usado para contexto incremental.
- [`./changelog.md`](./changelog.md) -> histórico de mudanças da versão; usado para controle de evolução.
- [`./validacao_final.md`](./validacao_final.md) -> checklist de validação final; usado para conferência antes da entrega.
- [`./decisoes_tecnicas.md`](./decisoes_tecnicas.md) -> decisões técnicas adotadas; usado para justificar arquitetura.
- [`./proximos_ajustes.md`](./proximos_ajustes.md) -> arquivo vazio reservado para próximos pedidos; usado como rascunho futuro.
