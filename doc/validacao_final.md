# Validação Final

## Ambiente de validação

01 - Sistema do assistente: Linux/sandbox.  
02 - Node: `v22.16.0`.  
03 - npm: `10.9.2`.  
04 - Host configurado: `localhost`.  
05 - Porta configurada: `5190`.  
06 - URL local validada no ambiente do assistente: `http://127.0.0.1:5190`.

## Checklist obrigatório

- [x] `package.json` revisado.
- [x] `package-lock.json` revisado e consistente.
- [x] `package-lock.json` sanitizado sem registry interno/privado.
- [x] `npm install` executado.
- [x] `npm run dev` executado.
- [x] Teste HTTP local executado com retorno `HTTP/1.1 200 OK`.
- [x] `npm run build` executado.
- [x] Scripts BAT revisados.
- [x] Arquivo `config/servidor_dev.env` revisado.
- [x] `node_modules` removido antes de compactar.
- [x] `dist` removido antes de compactar.

## Comandos validados

```bash
npm install --no-audit --no-fund --registry=https://registry.npmjs.org
npm run dev -- --host 127.0.0.1 --port 5190 --strictPort
curl -I http://127.0.0.1:5190
npm run build
```

## Resultado

Projeto validado no ambiente do assistente. Diferenças locais no Windows 11 Pro ainda podem ocorrer por versão local de Node/npm, permissões de pasta, antivírus ou cache npm corrompido, mas o pacote foi entregue com lockfile público e consistente.
