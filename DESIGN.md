# DESIGN.md — Assessoria Premium Mundo Leilão

## Identidade Visual

**Tom:** Dark premium. Autoridade financeira. Cinematográfico.
Referência: cofre de banco + sala de guerra de investimentos + pós-produção cinematográfica.

---

## Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `--bg` | `#070709` | Background primário (ultra-dark) |
| `--bg2` | `#0c0c10` | Background seções alternadas |
| `--bg3` | `#101014` | Background cards e modal |
| `--card` | `#111116` | Cards, inputs |
| `--card2` | `#17171d` | Card hover, input focus |
| `--gold` | `#FFC215` | Cor de marca (extraída do SVG logo) |
| `--gold-dim` | `#C99A0D` | Gold em repouso/sombra |
| `--gold-bright` | `#FFD454` | Gold hover/highlight |
| `--gold-glow` | `rgba(255,194,21,0.10)` | Glow sutil em cards |
| `--gold-border` | `rgba(255,194,21,0.18)` | Bordas douradas |
| `--text` | `#F0EEE8` | Texto primário (off-white quente) |
| `--text2` | `#9B9AA6` | Texto secundário |
| `--text3` | `#5C5B67` | Texto terciário / disclaimer |
| `--border` | `rgba(255,255,255,0.06)` | Divisores internos |

---

## Tipografia

| Papel | Fonte | Peso | Uso |
|---|---|---|---|
| Display / Headlines | `Inter Tight` | 700–800 | H1, H2, títulos de seção |
| Números / Stats | `Inter Tight` | 800 | Estatísticas grandes |
| Interface / Body | `Inter Tight` | 300–600 | Parágrafos, labels, UI |

> Fonte única `Inter Tight` em todo o projeto. Import via Google Fonts com weights 300–800 incluindo itálico.

**Escala tipográfica:**
- H1 Hero: `clamp(32px, 5vw, 58px)` — Inter Tight 700, line-height 1.15
- H2 Section: `clamp(26px, 4vw, 44px)` — Inter Tight 700, line-height 1.2
- Stats: `clamp(40px, 6vw, 64px)` — Inter Tight 800
- Body: `16px` — Inter Tight 400, line-height 1.7
- Label: `11px` — Inter Tight 700, letter-spacing 0.14em, uppercase

---

## Botões

**Primário (Gold):**
- Background: `#FFC215`, texto: `#000000`
- Padding: `18px 36px` (desktop) / `16px 28px` (mobile)
- Font: Outfit 700, 14px, uppercase, letter-spacing 0.08em
- Detalhe: `clip-path` com cantos chanfrados (8px) — diferencial visual
- Hover: `#FFD454` + `translateY(-2px)` + box-shadow dourado

**Secundário (Ghost):**
- Border: `1px solid var(--border)`, texto: `var(--text2)`
- Hover: border + texto elevados

---

## Cards

- Background: `var(--card)` com borda `1px solid var(--border)`
- Padding: `40px 36px`
- Detalhe lateral: `3px solid var(--gold)` no `::before` (opacidade 0.6 → 1 no hover)
- Hover: `translateY(-4px)` + border-color gold + glow interno via `::after`

---

## Seções

**Ritmo:**
- Desktop: `padding: 96px 0`
- Mobile: `padding: 72px 0`
- Container max-width: `1160px`, padding horizontal: `24px`

**Padrão de seções alternadas:**
- Ímpares: `var(--bg)`
- Pares: `var(--bg2)` + `border-top/bottom: 1px solid var(--border)`

---

## Componentes Especiais

**Section Label:**
- `11px` Outfit 700, uppercase, cor `var(--gold)`
- Linha decorativa `20px` antes do texto
- Espaçamento: `margin-bottom: 16px`

**Stats Grid:**
- Gap de `2px` no grid (fundo `var(--border)`) — cria separadores finos
- Hover: linha dourada de `2px` animada no fundo (width 0 → 60%)

**Modal:**
- Backdrop: `rgba(4,4,6,0.92)` + `blur(8px)`
- Borda: `1px solid var(--gold-border)`
- Progress bar: `3px` top, fill dourado
- Steps de opções: cards clicáveis com auto-advance (260ms delay)

---

## Animações

| Elemento | Animação |
|---|---|
| Scroll reveal | `opacity 0 → 1` + `translateY(32px → 0)`, 0.7s ease |
| Scroll delays | 0.1s, 0.2s, 0.3s... por elemento |
| Header | Scroll > 50px → background + blur aparecem |
| CTA button | `translateY(-2px)` + glow dourado no hover |
| Modal | Scale(0.97) + translateY(20px) → normal, cubic-bezier spring |
| Progress bar | `width` transition 0.4s ease |
| Stats underline | width 0 → 60% no hover |
| Scroll indicator | Pulse animation (opacity + scale) |

---

## Assets → Seções

| Asset | Seção |
|---|---|
| `bg-desk-1` / `bg-mobi-1` | Hero (background full viewport) |
| `imagem-dobra-2.jpg` | Nossa Entrega (imagem editorial lado esquerdo) |
| `imagem-dobra-3 otm.jpg` | Tecnologia (imagem lado direito) |
| `ESPECIALISTAS OTM.png` | Especialistas (foto do time) |
| `logo assessoria ml.svg` | Header (sticky) + Footer |
