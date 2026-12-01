---
name: Restorative Clinical Elegance
colors:
  surface: '#f3fbf6'
  surface-dim: '#d3dcd7'
  surface-bright: '#f3fbf6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf6f0'
  surface-container: '#e7f0eb'
  surface-container-high: '#e2eae5'
  surface-container-highest: '#dce5df'
  on-surface: '#151d1a'
  on-surface-variant: '#414844'
  inverse-surface: '#2a322f'
  inverse-on-surface: '#eaf3ee'
  outline: '#717974'
  outline-variant: '#c1c8c3'
  surface-tint: '#3f6656'
  primary: '#002217'
  on-primary: '#ffffff'
  primary-container: '#0f382a'
  on-primary-container: '#79a28f'
  inverse-primary: '#a5d0bc'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#301600'
  on-tertiary: '#ffffff'
  tertiary-container: '#4f2700'
  on-tertiary-container: '#e48015'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c1ecd7'
  primary-fixed-dim: '#a5d0bc'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#274e3f'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#ffb77d'
  on-tertiary-fixed: '#2f1500'
  on-tertiary-fixed-variant: '#6e3900'
  background: '#f3fbf6'
  on-background: '#151d1a'
  surface-variant: '#dce5df'
  surface-canvas: '#F8FAF8'
  surface-card: '#FFFFFF'
  emerald-deep: '#0A291E'
  mint-subtle: '#E8F5E9'
  amber-highlight: '#F59E0B'
  gold-light: '#FEF3C7'
  border-glass: rgba(15, 56, 42, 0.08)
  border-glow: rgba(16, 185, 129, 0.25)
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

The design system bridges clinical precision with luxury hospitality. It serves individuals, families, and enterprise partners seeking proactive, frictionless healthcare. The interface conveys uncompromising reliability, technological foresight, and comforting serenity. 

The aesthetic is modern corporate minimalism infused with refined glassmorphism and organic vitality. It discards sterile hospital aesthetics in favor of deep biological greens, sunlit warm amber accents, subtle translucent container planes, and balanced typography. The interaction posture is calm, authoritative, and frictionless.

## Colors

- **Primary (`#0F382A`):** The foundational anchor representing institutional medical stability, deep biology, and unyielding credibility. Used for primary branding, structural headers, high-level navigation, and prominent actions.
- **Secondary (`#10B981`):** The active mint catalyst representing restoration, digital vitality, and confirmed status. Used for success states, interactive toggles, primary badges, and key metrics.
- **Tertiary (`#D97706`):** The warm gold hallmark derived from the health seal. Reserved for membership accolades, premium tier badges, executive guarantees, and focal highlights.
- **Neutral (`#1C2421`):** A custom deep charcoal with a slight emerald cast to maintain tonal harmony without harsh pure blacks. Used for high-contrast typography and iconography.
- **Backgrounds & Surfaces:** Uses `#F8FAF8` for canvas contrast against pure `#FFFFFF` elevated cards and pill containers.

## Typography

Typographic scale is structured to provide clear differentiation between clinical data points, service guarantees, and medical narrative. 

- Use dual-tone treatments on `display-lg` headers: primary dark green anchors the subject, while an accent word in gold or emerald completes the statement.
- `label-sm` is reserved exclusively for uppercase pill tags, operational categories, and table headers.
- Maintain high legibility in numeric data by applying tabular figure styling (`font-variant-numeric: tabular-nums`) across pricing tables and vital metric listings.

## Layout & Spacing

The layout philosophy relies on a balanced 12-column responsive fluid grid with maximum content containment at 1280px.

- **Desktop (1024px+):** 12 columns, 1.5rem gutters, and 3rem section margins. Section containers utilize `space-2xl` for vertical separation.
- **Tablet (768px - 1023px):** 8 columns, 1.25rem gutters, and 2rem section margins. Multicolumn comparison matrices switch to scrollable cards or single-tier stacked views.
- **Mobile (< 768px):** 4 columns, 1rem gutters, and 1.25rem margins. Stack all action cards vertically with a uniform `space-md` gap.

## Elevation & Depth

Visual hierarchy uses frosted layers and diffused ambient light to maintain an open, medical-grade clarity:

- **Flat Canvas:** Level 0 base sits on `#F8FAF8`.
- **Micro-Border Glassmorphism (Level 1):** Main content cards use `#FFFFFF` at 92% opacity, backed by a 12px blur filter. Containers are outlined with a 1px solid micro-border tinted at `rgba(15, 56, 42, 0.08)`. Shadows use dual offsets: `0 2px 4px rgba(15, 56, 42, 0.02), 0 10px 24px rgba(15, 56, 42, 0.04)`.
- **Interactive Hover & Tiers (Level 2):** On focus or card selection, elevate with `0 12px 32px rgba(15, 56, 42, 0.08)`, and shift the micro-border to `rgba(16, 185, 129, 0.3)`.
- **Modals & Overlays (Level 3):** Crisp `#FFFFFF` surface resting on `rgba(10, 41, 30, 0.4)` backdrops, framed with `0 24px 48px -12px rgba(10, 41, 30, 0.18)`.

## Shapes

The design uses balanced curves to balance clinical authority with warm, welcoming health support.

- **Cards and Data Blocks:** Set to `rounded-lg` (1rem / 16px) for an organic, approachable feel.
- **Buttons, Status Pills, and Badges:** Fully rounded pill-shapes (`9999px`) to emphasize fluidity, vitality, and ease of interaction.
- **Comparison Panels & Form Inputs:** Set to standard rounded (0.5rem / 8px) to preserve data density and clean structural alignments.

## Components

### Buttons
- **Primary:** Deep Emerald background (`#0F382A`), high-contrast white text, pill-shaped (`9999px`), 14px horizontal padding, 24px vertical padding. Subtle hover shifts brightness to `#14532D` with an emerald drop glow.
- **Secondary / Ghost:** Transparent surface with a 1.5px border of `#0F382A`, tinted hover background in `mint-subtle` (`#E8F5E9`).
- **Gold Accent (High-Value Action):** Warm Gold background (`#D97706`) with pure white text for exclusive executive plan enrolments or instant consults.

### Chips & Badges
- **Status Indicators:** Pill shapes with `label-sm` uppercase text.
- **Clinical Active:** Mint background (`#E8F5E9`) with primary green text (`#0F382A`) and a pulsing 6px `#10B981` dot.
- **Gold Tier Indicator:** Soft gold background (`#FEF3C7`) with deep amber text (`#D97706`).

### Pricing Tiers & Membership Cards
- Horizontal and vertical plan cards featuring crisp typographic scale. Plan cost displayed in high-contrast tabular bold numbers.
- Integrated feature checklists with micro checkmarks in emerald green.
- Prominent badge for refund/cancellation policies in muted amber tones to build immediate patient trust.

### Comparison Table
- Clean table structure with alternating subtle column tinting. 
- Restore column elevated with a subtle primary green micro-border and brand pill label at the header.
- Status values use high-contrast iconography: crisp mint checkmarks for available benefits, muted cool grey dashes for unavailable benefits.

### Input Fields & Accordions
- Text fields use a 1px border (`#E5E7EB`), expanding into an emerald focus outline (`#10B981`) with 2px offset.
- FAQ and Diagnostic Accordions feature a clean split layout with rounded containers, transitioning state arrows smoothly on toggle.