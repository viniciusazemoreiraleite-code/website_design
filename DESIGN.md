# Design System — Vinícius Azeredo (VA)

Documentação do sistema visual, tokens, componentes, acessibilidade e contrato de movimento do portfólio em React + GSAP.

---

## 1. Direção Visual & Narrativa
- **Conceito:** atmosferas em pixel art (referência Ragnarok Online / RPGs clássicos) atuando como portais na Hero e nos horizontes, em contraste com superfícies editoriais claras (`#FFFFFF`) para leitura limpa de cases e currículo.
- **Princípio de Consistência:** a escala tipográfica e os tamanhos de botões nunca variam por case; cada mundo muda apenas sua paleta de acento e o ponto de ancoragem do texto para preservar o sujeito da ilustração.

---

## 2. Design Tokens

### Superfícies & Neutros
| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#FFFFFF` | Fundo editorial principal (cases, sobre, rodapé) |
| `--paper-soft` | `#F7F8FA` | Cards numéricos, botões secundários, superfícies de apoio |
| `--ink` | `#111318` | Títulos e texto primário sobre fundo claro |
| `--ink-muted` | `#525866` | Descrições, parágrafos longos e metadados |
| `--border` | `#E5E7EB` | Divisórias, bordas de cards e linha do tempo |

### Paletas por Mundo (Cases)
| Case | `--accent` | `--accent-deep` | `--accent-ink` | `--wedge-bg` |
|---|---|---|---|---|
| **Bullsbet** (`/bullsbet`) | `#3BE82C` | `#0D7A22` | `#06260B` | `#033219` |
| **SevenX Jogão** (`/jogao`) | `#2DD4BF` | `#0D9488` | `#042624` | `#023B3B` |
| **Metropax — Moleskine** (`/metropax-moleskine`) | `#E5B869` | `#9A6F22` | `#241805` | `#1E2430` |
| **Metropax — Wallpaper** (`/metropax-wallpaper`) | `#60A5FA` | `#2563EB` | `#09152B` | `#172542` |

### Escala Tipográfica (Unificada)
| Token / Papel | Família | Tamanho | Peso / Line-Height |
|---|---|---|---|
| `--type-hero-title` | `Jersey 10` | `clamp(2.8rem, 4.6vw, 4.1rem)` | `400` / `0.96` |
| `--type-case-title` | `Jersey 10` | `clamp(2.8rem, 5vw, 4.25rem)` | `400` / `1.0` |
| `--type-section-title` | `Jersey 10` | `clamp(2.25rem, 3.6vw, 3rem)` | `400` / `1.0` |
| `--type-hero-subtitle` | `Plus Jakarta Sans` | `16px` | `400` / `1.55` |
| `--type-body` | `Plus Jakarta Sans` | `16px` | `400` / `1.65` |
| `--type-body-lead` | `Plus Jakarta Sans` | `18px–19px` | `400` / `1.65` |
| `--type-pixel-cta` | `Press Start 2P` | `12px` | `400` / `1.0` |
| `--type-pixel-nav` | `Press Start 2P` | `10.5px` (`8.5px` mobile) | `400` / `1.0` |
| `--type-mono-meta` | `JetBrains Mono` | `12px` | `500–600` |

---

## 3. Layout & Breakpoints
- **Container de Cases & Footer:** `max-width: 1200px` com margens simétricas.
- **Container do Sobre mim:** `max-width: 1120px`.
- **Breakpoints:**
  - `<= 1180px`: botão de voltar do Sobre mim entra no fluxo superior.
  - `<= 960px`: Wheel gira para barra inferior horizontal; grids de 2/3 colunas colapsam para 1 coluna; Carrosséis entram no modo **Instagram swipe** (`100%` por lâmina + `scroll-snap-type: x mandatory`).
  - `<= 640px`: Navbar compacta sem overflow horizontal; Stacks passam para grid de 2 colunas; padding de cartões reduzido.
- **Prevenção de Overflow:** `overflow-x: clip` em `html`, `body`, `#root` e `main` (preserva `position: sticky` e impede qualquer scroll horizontal acidental).

---

## 4. Componentes & Comportamentos
- **`Navbar`** (`src/components/Navbar.jsx`): pílula de vidro fosco fixa no topo, skip-link para `#main-content`, `aria-current="page"` e alvos de toque `>= 44px`.
- **`WheelSelector`** (`src/components/WheelSelector.jsx`): seletor radial giratório na lateral esquerda (`196×72px`, `role="tablist"`, `ArrowUp`/`ArrowDown`/`Home`/`End`, case ativo sempre em `0°`, adjacentes em `±12°`).
- **`SeamlessCarousel`** (`src/components/SeamlessCarousel.jsx`): carrossel contínuo com **`gap: 0`** para peças conectadas (`3:4`), controles `←`/`→` (`44×44px`), indicadores de lâmina e clique para abrir o Lightbox.
- **`Lightbox`** (`src/components/Lightbox.jsx`): modal acessível (`role="dialog"`, `aria-modal="true"`), foco automático no botão fechar ao abrir, retorno de foco ao elemento anterior ao fechar, navegação por `←`/`→` e `Esc`.
- **`Footer`** (`src/components/Footer.jsx`): rodapé indexado com links para todos os cases + `/sobre-mim`; no Sobre e nos Cases é envolvido por cartão translúcido (`rgba(255,255,255,0.88)`) sobre a paisagem parallax garantindo contraste **> 11:1 (WCAG AAA)**.

---

## 5. Movimento & Acessibilidade (WCAG 2.1 AA)
- **Curva padrão:** `cubic-bezier(0.16, 1, 0.3, 1)` / GSAP `power4.out`.
- **Zoom de entrada no Case:** escala proporcional pura (`1.0 → 1.08×` em `550ms`), mantendo proporção 16:9 sem distorção.
- **`prefers-reduced-motion: reduce` (`reduced_motion_scroll`):**
  - Lenis é desativado automaticamente (scroll nativo do navegador).
  - Parallax de céu/solo e animações de wheel/zoom são desligados.
  - Todas as transições CSS reduzem para `0.01ms`.
- **Contraste:** scrims radiais/lineares escuros nas 4 ancoragens da Hero (`left`, `right`, `bottom-left`, `top-right`), cartões foscos no Sobre/Rodapé, e `:focus-visible` branco em superfícies escuras.
