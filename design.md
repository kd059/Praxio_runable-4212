# Praxio Parallax Design System

## Concept
Dark cinematic parallax website. Deep space aesthetic — layers of depth, floating elements, light emerging from darkness. Every scroll reveals a new dimension.

## Color Palette
- Background primary: `#050a14` (deep navy-black)
- Background secondary: `#080f1e`
- Surface: `#0d1929`
- Surface elevated: `#0f2035`
- Primary accent: `#0ea5e9` (electric sky blue)
- Secondary accent: `#38bdf8` (bright blue)
- Glow: `#0ea5e9` with opacity for halo effects
- Text primary: `#f0f9ff`
- Text secondary: `#94a3b8`
- Text muted: `#4a6280`
- Border: `rgba(14, 165, 233, 0.15)`
- Success/live: `#22c55e`

## Typography
- Display: `Syne` (Google Fonts) — bold, geometric, distinctive
- Body: `DM Sans` — clean, modern, readable
- Mono: `JetBrains Mono` — for code/data elements
- Hierarchy: Display 80-120px hero, 48-64px section titles, 18-20px body

## Layout
- Full-width cinematic sections
- Parallax depth layers (background moves slower than foreground on scroll)
- Each section is 100vh or more
- Bold asymmetric layouts — text left, visual right or full-bleed
- Generous negative space
- Editorial breaks with horizontal rules and small labels

## Motion / Parallax
- Hero: multi-layer parallax (stars/particles at 0.2x speed, mid elements at 0.5x, foreground at 1x)
- Section backgrounds: subtle parallax offset on scroll (translateY based on scrollY)
- Floating UI elements (dashboard mockup etc.) with gentle bob animation
- Fade-in + translateY on section enter (Intersection Observer)
- Counter animations when stats come into view
- No scroll hijacking — natural scroll with layered effects

## Background Treatments
- Hero: deep space with subtle particle grid, radial gradient glow from center
- Problem section: dark with red-tinged distant glow
- Solution section: blue glow emanating from center
- Pricing: subtle gradient from navy to near-black
- Floating geometric shapes at low opacity in backgrounds

## Components
- Navbar: semi-transparent with blur, fixed, border-bottom on scroll
- CTAs: electric blue, hover glow effect
- Cards: glass morphism (`backdrop-filter: blur`, border with glow)
- Stats: large bold numbers with animated counter
- Section labels: small caps with accent color, letter-spaced
- Pills/badges: glass with colored border
