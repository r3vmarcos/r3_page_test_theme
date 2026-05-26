# Decisões Técnicas

## 01 - React em vez de manipulação direta do DOM

A versão HTML original usava `document.getElementById`, `innerHTML` e funções globais. Na versão React, a categoria ativa, o tema ativo, as fontes e o modal são controlados por estado local no `App.tsx`.

## 02 - Tokens CSS preservados

A estratégia de tokens semânticos foi mantida porque permite trocar temas sem reescrever componentes. O Tailwind aponta para variáveis como `--bg-background`, `--text-text`, `--bg-primary` e `--border-border`.

## 03 - Banco de temas separado

As paletas foram isoladas em `src/dados/temas.ts` para facilitar manutenção, expansão e reaproveitamento em outros projetos.

## 04 - Componentes separados

A interface foi dividida em `MotorDesign`, `Showcase`, `ModalDemo`, `CabecalhoShowcase`, `SecoesShowcase` e `RodapeShowcase` para facilitar alterações por área da página.

## 05 - Sem dependência externa de ícones

Os ícones foram mantidos como SVG inline em `IconeSvg.tsx` para reduzir dependências e evitar problemas de instalação.
