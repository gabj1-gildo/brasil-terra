# Brasil Terra Mineração — Novo Site Institucional (Redesign Corporativo)

Redesign completo, corporativo, premium e responsivo do site institucional da **Brasil Terra Mineração**, desenvolvido em pasta isolada (`novo-site/`) preservando 100% dos arquivos originais na raiz do projeto.

## Rotas Limpas & Estrutura de Arquivos (`vercel.json`)

As URLs públicas utilizam rotas limpas e profissionais (sem `.html`), configuradas via `vercel.json`:

- `/` (`index.html`) — Home executiva com painel operacional, seletor interativo por aplicação e fluxo industrial de 5 estágios
- `/materiais` (`materiais.html`) — Catálogo técnico com filtro interativo e matriz comparativa lado a lado
- `/materiais/brita-0` (`materiais/brita-0.html`) — Ficha técnica individual: Brita 0 (DMC 12,5 mm)
- `/materiais/brita-1` (`materiais/brita-1.html`) — Ficha técnica individual: Brita 1 (DMC 19,5 mm)
- `/materiais/po-de-pedra` (`materiais/po-de-pedra.html`) — Ficha técnica individual: Pó de Pedra (EA 91,2%)
- `/materiais/bica-corrida` (`materiais/bica-corrida.html`) — Ficha técnica individual: Bica Corrida
- `/materiais/pedra-de-mao` (`materiais/pedra-de-mao.html`) — Ficha técnica individual: Pedra de Mão (2,680 g/cm³)
- `/calculadora` (`calculadora.html`) — Calculadora bidirecional m³ ↔ Toneladas com fatores operacionais da Brasil Terra (`1,44`, `1,43`, `1,50`, `1,60 t/m³`)
- `/qualidade` (`qualidade.html`) — Qualidade & Laudos Técnicos (ensaios Qualytec Engenharia e Solocap; referências ABNT, DNIT e DNER)
- `/empresa` (`empresa.html`) — A Brasil Terra: extração própria de Arenito Arcósio, circuito de britagem e dados da unidade na BR 496 (Km 4,5)
- `/contato` (`contato.html`) — Canais oficiais e gerador estruturado de solicitação comercial para WhatsApp e E-mail
- `css/styles.css` — Design System corporativo e responsivo (Desktop, Tablet e Mobile)
- `js/main.js` — Drawer mobile acessível, filtro técnico por aplicação, animações sutis e gerador de cotação
- `assets/` — Logos (`logo.png` para fundo claro, `logo-dark.png` otimizada para fundo azul-marinho), `favicon.svg` e imagens em `assets/images/`

## Inventário de Imagens (`assets/images/`)

- **Fotografias originais (tom real do Arenito Arcósio da Brasil Terra)**:
  - `assets/images/brita-0.jpg` (4:3) — Amostra original de Brita 0
  - `assets/images/po-de-pedra.jpg` (4:3) — Amostra original de Pó de Pedra
- **Visuais ilustrativos gerados/ajustados por IA (identificados na interface como `Ref. visual ilustrativa` até substituição por fotos próprias)**:
  - `assets/images/brita-1.jpg` (4:3) — Ajustada para o tom do Arenito Arcósio
  - `assets/images/bica-corrida.jpg` (4:3) — Ajustada para o tom do Arenito Arcósio
  - `assets/images/pedra-de-mao.jpg` (4:3) — Ajustada para o tom do Arenito Arcósio
  - `assets/images/hero-infrastructure.jpg` (16:9) — Imagem conceitual de obra de infraestrutura
