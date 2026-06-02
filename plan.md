
# ETICE.IA Landing Page – Implementation Plan

## Overview
Build a dark-themed landing page styled after Builder.io's website, branded as **ETICE.IA** — an AI-powered platform for contractual and financial data analysis for the state company ETICE (Empresa de Tecnologia da Informação do Ceará). Content adapted to Portuguese / Brazilian public-sector context.

## Design System

### Colors
- Background: `#000` (pure black)
- Brand accent: `#18B6F6` (cyan) — used for category labels, gradients
- Card border: `#353535`
- Card bg: `rgba(255,255,255,0.05)` or gradient `linear-gradient(170deg, #000 84.6%, #181818 2.59%)`
- Navbar bg: `rgba(0,0,0,0.30)` + `backdrop-filter: blur(10px)`
- Text primary: `#FFF`
- Text secondary: `rgba(255,255,255,0.80)`
- Gray text (footer): `#4B5563`

### Typography
- Inter (body, UI, everything except section headings)
- Poppins (large section headings like "O que analisar?", 40px bold)
- Both imported from Google Fonts

### Brand gradient pill (progress indicator)
`linear-gradient(90deg, #2FFFFF 0%, #18B4F4 100%)` — used as pill accent behind category labels.
**Note:** Use Tailwind classes like `bg-gradient-to-r from-[#2FFFFF] to-[#18B4F4]`.

## Files to Create / Modify

1. **`client/global.css`** — Add Poppins to font import, set `body { background: #000; color: #fff; }`, add `--brand: 197 91% 53%` (HSL for #18B6F6)
2. **`tailwind.config.ts`** — Extend colors with `brand: "hsl(var(--brand))"`, add `etice` black background default
3. **`client/App.tsx`** — Use `wouter` for routing. Route `/` goes to `Index`, route `/dashboard` goes to `Dashboard`. Do not create a global layout that locks the entire screen, as the Landing Page Navbar has a transparent style different from the Dashboard Navbar.
4. **`client/pages/Index.tsx`** — Complete rewrite (7 sections below)
5. **`client/pages/Dashboard.tsx`** — New placeholder page with nav/footer
6. **`client/components/Navbar.tsx`** — Shared sticky nav
7. **`client/components/Footer.tsx`** — Shared footer

## Page Sections (Index.tsx)

### 1. Navbar
- `position: sticky; top: 0; z-50`
- Background: `rgba(0,0,0,0.30)` + blur, top/bottom border `#333`
- Left: **ETICE.IA** logo (56px weight, but scaled for nav ~24px, Inter bold, white)
- Center: Nav links — Funcionalidades · Dashboard · Sobre · Contato
- Right: "Entrar" button (outlined, white border)

### 2. Hero Section (full viewport height)
- Background: `#000`
- Top area (vertical center aligned, max-w container):
  - Tagline chip: small cyan pill "INTELIGÊNCIA ARTIFICIAL PARA GESTÃO PÚBLICA"
  - H1: "A IA Parceira dos Gestores da ETICE" — large bold text
  - Subtitle: "Faça perguntas sobre contratos e dados financeiros. Nossa IA responde com base na sua base de dados, transformando informações complexas em insights precisos."
  - Two buttons: "Acessar Dashboard" (primary cyan fill) + "Saiba Mais" (ghost)
- Bottom split (below mid):
  - Left column (3 stacked feature mini-cards, bg `#202323`, rounded-lg):
    1. Icon + "Trabalhe Junto" + subtitle "Todos os gestores analisam dados e tomam decisões com IA"
    2. Icon + "Conecta-se aos Sistemas" + subtitle "Integre bases de dados legadas e APIs sem complexidade"
    3. Icon + "Entregue com Confiança" + subtitle "Resultados auditáveis e rastreáveis para toda a equipe"
  - Right column: Dashboard preview image from Figma (`https://api.builder.io/api/v1/image/assets/TEMP/a250751a9e1fd5ff09de28b7473e5022f896e6d2?width=1560`) — rounded, border `#3C3C3C`

### 3. Partners/Clients Strip
- Label: "Utilizado por entidades governamentais do Ceará"
- Two rows of logos (using the actual logo images from Figma frames 49-56 and 71-76)
- Gradient fade overlay left/right: `linear-gradient(90deg, #000 0%, transparent 15%, transparent 85%, #000 100%)`
- Auto-scrolling or static on desktop

### 4. "O que analisar?" Query Section
- Section title: "O que analisar?" (Poppins 40px bold, centered)
- Query input box (710px max-width, centered, border `#3C3C3C`, glassmorphism bg):
  - Placeholder examples like "Quais contratos vencem nos próximos 30 dias?"
  - Send icon button (SVG from Figma frame 102)
- Mode selector pills row (tabs like "Análise" / "Relatório" / "Alerta" / "Histórico"):
  - Active: white bg + rounded pill
  - Inactive: dark glassmorphism
  - Plus icon separators (from Figma frames 103-107)
- Description text below: "Descreva o que precisa saber, faça uma pergunta em linguagem natural e a IA responde com base nos dados da ETICE, seguindo os padrões de resposta que você definir."

### 5. Feature Cards (three stacked categories)
Each card: `max-w-[650px]` centered, `border border-[#353535]`, `bg-gradient-to-br from-black to-[#181818]`, `rounded-xl`, `shadow-lg`

**Card 1 — ANÁLISE CONTRATUAL**
- Cyan category label (uppercase, 16px)
- Two overlapping gradient pills (cyan accent progress indicator)
- Section title: "Consulte Dados" (white 30px)
- Feature items (with cyan dot bullets):
  - "Consulte contratos ativos e inativos com linguagem natural"
  - "Conecte a APIs e bases de dados para análise antes da decisão"
  - "Gere demonstrações interativas dos dados para tomada de decisão"
- Preview image (right-aligned inside card): `https://api.builder.io/api/v1/image/assets/TEMP/cfa833513fb1511f9271eee45c749b66d8a55e58?width=358`

**Card 2 — RELATÓRIOS FINANCEIROS**
- Category label, pills
- Section title: "Analise Rápido"
- Feature items:
  - "Exporte relatórios sem solicitar à equipe de desenvolvimento"
  - "Atualize indicadores e painéis com agilidade"
  - "Corrija inconsistências nos dados imediatamente após a auditoria"
  - "Mantenha os painéis atualizados sem requisições técnicas constantes"
- Preview image: `https://api.builder.io/api/v1/image/assets/TEMP/857fe2ad2425cba14c200f32f94cb5d3148f35a8?width=294`

**Card 3 — INTELIGÊNCIA AVANÇADA**
- Category label, pills
- Section title: "Entregue"
- Feature items:
  - "Transforme dados brutos em relatórios aprovados pela gestão"
  - "Construa fluxos de análise com múltiplas etapas e tratamento de erros"
- Preview image: `https://api.builder.io/api/v1/image/assets/TEMP/f3a2d9d10fbeec6ef2a866b2db93107e8365b5d2?width=240`

### 6. Footer
- Top row: ETICE.IA logo + brief description
- Contact columns:
  - **Endereço**: Rua Jorge Dumar, 1703 - Jardim América - Fortaleza-CE, CEP: 60410-426
  - **Telefone**: (85) 3401 2300
  - **E-mail**: contato@etice.ce.gov.br
- Social icons row (from Figma frames 103-107)
- Divider
- Bottom: "© 2025 ETICE.IA. Dados atualizados em tempo real." (centered, #64748B)

## Responsive Strategy
- Mobile (<640px): Single column layout everywhere; hero stack vertically; feature cards full width; logo strip scrollable
- Tablet (640-1024px): Hero two-col but smaller; feature cards centered with reduced padding
- Desktop (>1024px): Full design as in Figma; max-width container 1200px centered

## Dashboard Page (placeholder)
- Same Navbar + Footer from shared components
- Center content: "Dashboard em Construção" with a button to go back home
- Same dark theme

## Color Variables to Add (global.css)
```css
--brand: 197 91% 53%;  /* #18B6F6 */
--card-border: 0 0% 21%;  /* #353535 */

```

## Tailwind Config Additions

```ts
brand: "hsl(var(--brand))",
"card-dark": "#181818",

```

## Notes (Important for AI)

* Do not use absolute positioning (`position: absolute`) unnecessarily — structure the layout using flexbox and grid extensively.
* **Icons**: For all described icons (send icon, plus separators (+), feature icons, and social networks), exclusively use the `lucide-react` library with appropriate size and strokeWidth. Do not generate extensive SVG codes (raw SVGs) in the middle of the component.
* **Gradients**: For buttons, pills, and highlight bars, use native Tailwind classes, e.g., `bg-gradient-to-r from-[#2FFFFF] to-[#18B4F4]`.
* All images pointing to Builder.io API URLs must be inserted as-is, using the `<img>` tag.
* All generated text/language must be in Portuguese (pt-BR) as provided in the prompts.

