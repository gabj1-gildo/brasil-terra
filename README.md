# Brasil Terra Mineração — Modelo Compilado (Next.js App Router + CSS Modules)

Versão corporativa evoluída do site institucional da **Brasil Terra Mineração**, arquitetada em **Next.js 15 + TypeScript + CSS Modules** (Opção 5 de blindagem) para deploy nativo na **Vercel**.

## Diferenciais de Blindagem & Arquitetura

- **Zero HTML estático exposto**: código compilado via Next.js App Router com Server Components e bundles minificados.
- **Classes CSS com hash aleatório em produção** (`src/styles/site.module.css`): no build de produção, todas as classes viram identificadores curtos/hash, dificultando clonagem de template.
- **Sem Source Maps públicos (`productionBrowserSourceMaps: false`)** e sem cabeçalho `X-Powered-By`.
- **Cabeçalhos HTTP de segurança (`next.config.ts`)**: `X-Frame-Options: DENY`, `Content-Security-Policy: frame-ancestors 'none'` (bloqueia clonagem via `<iframe>`), `X-Content-Type-Options: nosniff` e `Referrer-Policy`.
- **API de Conversão no Servidor (`/api/convert`)**: Route Handler com validação de `Origin`/`Host` para conversões oficiais `m³ ↔ toneladas`.

## Como rodar localmente

```bash
npm install
npm run dev       # Desenvolvimento em http://localhost:3000
npm run build     # Build de produção compilado
npm run start     # Servidor de produção local
```

## Deploy na Vercel

Basta subir esta pasta para um repositório GitHub (ou selecionar `brasil-terra-nextjs` como Root Directory na Vercel): a Vercel detecta automaticamente **Framework Preset: Next.js** e publica com zero configuração adicional.
