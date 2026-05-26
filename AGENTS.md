# AGENTS.md — Página de Teste de Temas React

## 01 - Contexto do projeto

Este projeto é uma versão React da página HTML de teste de temas. A interface permite alternar categorias de paletas, temas individuais e fontes globais, exibindo o resultado em uma landing/showcase de componentes.

## 02 - Regras técnicas

01 - Usar React + Vite + TypeScript + Tailwind CSS.  
02 - Manter código e comentários em pt-BR.  
03 - Manter componentes separados por responsabilidade.  
04 - Não criar pasta `features` para este projeto; manter tudo dentro de `src`.  
05 - Usar aliases `@/`.  
06 - Usar CSS variables para tokens de tema.  
07 - Não hardcodar estilos de tema diretamente nos componentes, exceto amostras visuais das paletas.  
08 - Não incluir `node_modules` nem `dist` em ZIPs.

## 03 - Estrutura esperada

01 - `src/dados` para paletas e fontes.  
02 - `src/utils` para geração/aplicação dos tokens.  
03 - `src/componentes/layout` para painel lateral.  
04 - `src/componentes/showcase` para a prévia visual.  
05 - `doc` para documentação técnica.

## 04 - Validação obrigatória

Antes de entregar alterações, validar:

01 - `npm install`  
02 - `npm run dev`  
03 - teste HTTP local  
04 - `npm run build`
