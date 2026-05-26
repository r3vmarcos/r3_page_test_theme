# 🚀 Página de Teste de Temas React

![React](https://img.shields.io/badge/React-TSX-61DAFB?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-Dev-646CFF?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-38BDF8?style=flat-square)

Página React para testar temas visuais com tokens semânticos, paletas dinâmicas, fontes configuráveis e componentes de landing/showcase.
A versão foi refeita a partir do HTML original e separada em dados, utilitários e componentes reutilizáveis.

## Índice

01 - [Stack](#stack)  
02 - [Como rodar](#como-rodar)  
03 - [Ambiente](#ambiente)  
04 - [Estrutura](#estrutura)  
05 - [Fluxo do sistema](#fluxo-do-sistema)  
06 - [Banco](#banco)  
07 - [Deploy](#deploy)  
08 - [Documentação](#documentação)  
09 - [Prints](#prints)  
10 - [Próximos passos sugeridos](#próximos-passos-sugeridos)

## Stack

01 - React + Vite  
02 - TypeScript com `strict: true`  
03 - Tailwind CSS  
04 - CSS variables para tokens semânticos  
05 - Google Fonts: Exo 2, Montserrat, Orbitron, Oxanium, Rajdhani, Sen, Space Grotesk e Space Mono

## Como rodar

```bash
cd pagina_teste_temas_v1
npm install
npm run dev -- --host localhost --port 5190 --strictPort
```

Acesse:

```txt
http://localhost:5190
```

Também é possível rodar no Windows usando:

```txt
z_npm_install.bat
z_run_dev.bat
```

## Ambiente

01 - Host local: `localhost`  
02 - Porta local: `5190`  
03 - Arquivo de configuração dos BATs: `config/servidor_dev.env`  
04 - Sistema pensado para Windows 11 Pro, VS Code, npm e Node.js

## Estrutura

```txt
pagina_teste_temas_v1/
├─ src/
│  ├─ componentes/
│  │  ├─ layout/
│  │  └─ showcase/
│  ├─ dados/
│  ├─ types/
│  ├─ utils/
│  ├─ App.tsx
│  ├─ index.css
│  └─ main.tsx
├─ bats/Cloudflare/
├─ config/
├─ doc/
├─ AGENTS.md
├─ prompts.md
├─ package.json
├─ tailwind.config.js
└─ vite.config.ts
```

## Fluxo do sistema

01 - O usuário escolhe uma categoria de tema no painel lateral.  
02 - O sistema lista as paletas daquela categoria.  
03 - Ao clicar em uma paleta, o React atualiza os tokens CSS no `document.documentElement`.  
04 - Os componentes do showcase mudam automaticamente por usarem classes Tailwind ligadas às variáveis CSS.  
05 - A seleção de fontes atualiza `--font-h1`, `--font-h2` e `--font-p` em tempo real.

## Banco

Este projeto não utiliza banco de dados. Os temas ficam em `src/dados/temas.ts` e as fontes ficam em `src/dados/fontes.ts`.

## Deploy

O projeto é estático e pode ser publicado em Cloudflare Pages.

Comando de build:

```bash
npm run build
```

Diretório de saída:

```txt
dist
```

## Documentação

01 - `doc/info_project_files.md` explica a função dos arquivos principais.  
02 - `doc/validacao_final.md` registra as validações feitas.  
03 - `doc/changelog.md` lista as mudanças da versão.  
04 - `doc/decisoes_tecnicas.md` resume decisões técnicas.

## Prints

Espaço reservado para capturas futuras da interface.

## Próximos passos sugeridos

01 - Adicionar exportação/importação de temas em JSON.  
02 - Criar preview de componentes por aba.  
03 - Salvar tema escolhido no `localStorage`.  
04 - Criar modo “copiar tokens” para aplicar em outros projetos.  
05 - Adicionar comparação lado a lado entre duas paletas.
