---
version: alpha
name: Flat Study Studio
description: Bright, flat, beginner-friendly learning UI for an in-browser HTML/CSS/JavaScript practice tool. Calm document surfaces, compact tool chrome, dark code editor, and fast visible feedback.
colors:
  canvas: "#F4F7FB"
  surface: "#FFFFFF"
  surfaceMuted: "#EEF3F8"
  surfaceSubtle: "#F8FAFD"
  sidebar: "#FFFFFF"
  borderSoft: "#DBE3EE"
  borderStrong: "#C5D0DD"
  textStrong: "#162033"
  textDefault: "#2E3A4D"
  textMuted: "#66758A"
  textInverse: "#F7F9FC"
  primary: "#2563EB"
  primaryWeak: "#E8F0FF"
  success: "#16A34A"
  successWeak: "#E8F7EE"
  warning: "#F59E0B"
  danger: "#DC2626"
  html: "#EF6C3E"
  css: "#2F80ED"
  javascript: "#F4B400"
  editorBg: "#1F2430"
  editorTop: "#262C3A"
  editorText: "#E6EDF7"
  previewBg: "#FFFFFF"
  focusRing: "#111827"
typography:
  display:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 2.5rem
    letterSpacing: -0.02em
  h1:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  h2:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.875rem
    letterSpacing: -0.01em
  h3:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.625rem
    letterSpacing: -0.01em
  body:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.625rem
    letterSpacing: 0em
  bodySmall:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.375rem
    letterSpacing: 0em
  caption:
    fontFamily: "SUIT Variable, system-ui, sans-serif"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.125rem
    letterSpacing: 0em
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.375rem
    letterSpacing: 0em
rounded:
  xs: 8px
  sm: 10px
  md: 12px
  lg: 16px
  xl: 18px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  4xl: 40px
  5xl: 48px
components:
  app-shell:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.textDefault}"
  topbar:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.borderSoft}"
    textColor: "{colors.textStrong}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  sidebar:
    backgroundColor: "{colors.sidebar}"
    borderColor: "{colors.borderSoft}"
    textColor: "{colors.textDefault}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  lesson-nav-item-active:
    backgroundColor: "{colors.primaryWeak}"
    textColor: "{colors.textStrong}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  tab-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.textStrong}"
    borderColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  card-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.textDefault}"
    borderColor: "{colors.borderSoft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.2xl}"
  goal-card:
    backgroundColor: "{colors.primaryWeak}"
    textColor: "{colors.textStrong}"
    borderColor: "{colors.borderSoft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  button-primary:
    backgroundColor: "{colors.success}"
    textColor: "{colors.textInverse}"
    rounded: "{rounded.sm}"
    padding: "{spacing.lg}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.textStrong}"
    borderColor: "{colors.borderStrong}"
    rounded: "{rounded.sm}"
    padding: "{spacing.lg}"
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.textDefault}"
    borderColor: "{colors.borderStrong}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  code-editor:
    backgroundColor: "{colors.editorBg}"
    textColor: "{colors.editorText}"
    borderColor: "{colors.editorTop}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  preview-panel:
    backgroundColor: "{colors.previewBg}"
    textColor: "{colors.textDefault}"
    borderColor: "{colors.borderSoft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  console-drawer:
    backgroundColor: "{colors.surfaceMuted}"
    textColor: "{colors.textDefault}"
    borderColor: "{colors.borderSoft}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
---

# DESIGN.md

## Overview

This design system is for a browser-based learning tool where complete beginners learn HTML, CSS, and JavaScript by reading short explanations and immediately testing code in-place.

The file structure follows the Google `design.md` pattern of YAML front matter plus ordered rationale sections, and the level of tokenization is informed by curated examples from VoltAgent's `awesome-design-md` collection.

The visual identity should feel:

- practical
- clean
- flat
- current
- approachable
- fast to understand

The UI should combine two moods without conflict:

- a calm study surface for reading
- a compact browser IDE surface for practice

This direction is informed by the strengths of current tools:

- W3Schools for explicit `Run -> Result` clarity
- CodePen for reduced chrome and close code/result adjacency
- StackBlitz for preview-plus-console framing
- CodeSandbox for quick action bars
- Scrimba for the smooth jump from explanation to hands-on practice

Agents should not produce a marketing page, a glassmorphism dashboard, or a developer IDE that looks too advanced for beginners. The desired outcome is a bright, flat study workspace with a dark code editor and highly legible learning surfaces.

## Colors

The palette is intentionally restrained. Most of the UI uses light neutral surfaces, blue is the main structural accent, green is reserved for "run" and success actions, and lesson-category colors are only used as recognition cues.

- `canvas (#F4F7FB)`: page background
- `surface (#FFFFFF)`: main cards, panels, top bar, sidebar
- `surfaceMuted (#EEF3F8)`: soft grouped surfaces, console, secondary regions
- `borderSoft (#DBE3EE)`: default lines
- `borderStrong (#C5D0DD)`: stronger input and secondary button outlines
- `textStrong (#162033)`: headings and active text
- `textDefault (#2E3A4D)`: body text
- `textMuted (#66758A)`: helper text, durations, metadata
- `primary (#2563EB)`: active tabs, active nav states, focus-adjacent emphasis
- `primaryWeak (#E8F0FF)`: active row and highlighted background
- `success (#16A34A)`: `실행` button and success state
- `danger (#DC2626)`: concise error feedback
- `html (#EF6C3E)`, `css (#2F80ED)`, `javascript (#F4B400)`: small semantic accents only
- `editorBg (#1F2430)`: code editor surface

Use color with discipline:

- only one primary CTA should dominate a local area
- never build the whole screen around category colors
- avoid purple-heavy "AI product" palettes
- avoid heavy gradients as default page backgrounds
- do not use red as a full-screen failure wash

## Typography

The system uses a modern Korean-friendly sans UI font and a clear monospace for code.

- UI font: `SUIT Variable`
- code font: `JetBrains Mono`

Typography should feel contemporary but not fashionable for its own sake. It must prioritize readability over personality.

Application rules:

- large headings are bold and compact
- body copy is airy and comfortable
- captions and metadata stay quiet
- code uses a smaller but highly legible rhythm

Reading behavior:

- explanation content should keep a readable measure around 65 to 78 characters
- line height should remain generous in prose
- code and prose must look clearly different in font, spacing, and surface treatment

## Layout

The overall app shell is a three-part study layout:

- top bar
- left lesson navigation
- right lesson content area

Desktop layout:

- sidebar width should sit around 296px
- main page padding should sit around 24px
- reading content should not become too wide
- practice workspace should show editor and preview side-by-side by default

Tablet layout:

- sidebar becomes an overlay drawer
- explanation remains single-column
- practice stacks editor above preview by default

Mobile layout:

- top bar reduces to essentials
- lesson navigation becomes a drawer
- explanation and practice top tabs stay visible
- inside practice, `코드`, `결과`, `콘솔` may become secondary tabs or accordions

Behavior rules:

- sticky surfaces may exist for the top bar and lesson tabs
- sticky regions must not obscure keyboard focus targets
- layout changes should feel stable, with no jumping panels while typing

## Elevation & Depth

This system is flat-first.

Depth should come from:

1. background contrast
2. border lines
3. spacing
4. minimal shadow, only when necessary

Shadows are allowed only for:

- drawers
- popovers
- floating menus
- temporary overlays

Default cards and panels should not look like floating glass tiles. They should feel grounded and quietly structured.

## Shapes

Corners are soft, not playful.

- buttons: modest rounding
- inputs: slightly softer than buttons
- cards: noticeably softer than buttons
- large panels: the softest rounding in the system

Shape rules:

- avoid circles as the main visual language
- avoid pill buttons everywhere
- avoid zero-radius austerity
- clickable targets should still feel large and forgiving
- all major interactive targets should honor a minimum 44x44px hit area

## Components

### Top Bar

The top bar is a quiet structural strip, not a command center.

- height around 60px
- white surface
- 1px bottom border
- left: brand
- center: current lesson breadcrumb
- right: progress, help, mobile menu

Do not overload it with actions. Global search belongs in the sidebar, not in the header for the initial product.

### Sidebar

The sidebar is a learning path, not a generic nav rail.

- bright surface
- right border
- search at the top
- disclosure groups by category
- list items show title and small metadata like time

Active lesson items should use the `lesson-nav-item-active` token style:

- light blue background
- stronger text
- a slim left accent bar

Completed items should be understated. Prefer a small dot or slim badge instead of a loud checkmark treatment.

### Tabs

There are only two primary tabs at lesson level:

- `설명`
- `실습`

They must follow accessible tab behavior. Visually, the active tab should be clear through a combination of:

- stronger text
- bottom indicator or border
- subtle surface emphasis

Do not create a many-tab dashboard. Keep the main mode switch obvious.

### Cards

Cards are the default explanation surface.

- white or near-white background
- light border
- soft radius
- generous padding
- little or no shadow

Card types may vary by content, but they should still feel like one family:

- concept card
- example code card
- result card
- tip card
- mistake card
- next action card

### Practice Goal Card

This is the first thing learners should understand in the practice tab.

- use `goal-card`
- short checklist-style structure
- hint and solution actions should be low-pressure and secondary

It should feel helpful, not evaluative.

### Practice Toolbar

Action priority should be explicit:

1. `실행`
2. `초기화`
3. `포맷`
4. `자동 실행`
5. optional preview/window controls

Only `실행` gets strong visual emphasis. Secondary actions should remain visible but quieter.

### Code Editor

The code editor is the only dark major surface in the main experience.

- dark slate background
- compact chrome
- clear language tabs for `HTML`, `CSS`, `JS`
- syntax highlighting must be legible, not neon-themed

The dark editor is intentional because it sharply separates the tool surface from the study surface. It also makes the white preview panel easier to distinguish.

Default beginner behavior:

- show one language at a time
- keep advanced editor controls hidden or secondary
- avoid presenting a full file tree or multi-panel IDE on first load

### Preview Panel

The preview should feel like a small browser inside the app, inspired by StackBlitz but simplified.

- white preview surface
- slim top chrome
- optional device width controls
- optional new-window action

When execution fails:

- preserve the last successful render when possible
- show a concise inline error state
- direct the learner to the console instead of blanking the whole panel

### Console Drawer

The console is a lightweight feedback surface, not a developer console replacement.

- sits beneath the preview
- can collapse and expand
- shows `console.log`, warnings, and errors
- stays visually quieter than the preview

This is especially important for JavaScript lessons because learners should not be forced into browser DevTools for basic debugging.

### Buttons

Use four levels only:

- primary
- secondary
- tertiary text action
- icon ghost action

The system should avoid oversized candy-like buttons. Buttons must feel crisp and tool-like.

### Inputs and Search

Inputs should be bright, simple, and bordered. Search should be highly scannable and placed where it helps navigation, not as a decorative global feature.

## Do's and Don'ts

### Do

- keep the UI bright, flat, and structurally clear
- separate reading surfaces from tool surfaces
- make `실행` the single obvious action in practice
- use borders and spacing more than shadows
- keep explanation cards calm and highly readable
- let learners move from explanation to practice in one click
- use category colors sparingly and semantically
- keep mobile layouts focused on one task at a time

### Don't

- do not use purple-heavy generic AI aesthetics
- do not cover the app in gradients, glass effects, or oversized shadows
- do not turn the first screen into a full IDE
- do not make every card a different accent color
- do not surface too many toolbar actions at once
- do not remove the last successful preview on small coding mistakes
- do not rely on color alone for focus, active, or error states
