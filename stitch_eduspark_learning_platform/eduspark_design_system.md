---
name: "EduSpark Design System"
description: "Soft, refreshing, and uplifting light-mode design system for the EduSpark smart learning and student development platform."
---

## Overview

EduSpark is an all-in-one digital learning platform built to make studying feel simple, enjoyable, motivating, and stress-free for school students, college students, and independent learners. The design language blends the clarity of a modern student productivity tool with the warmth of a premium EdTech startup: airy pure-white and soft-lavender surfaces, generous breathing room, gentle pastel category accents, rounded cards with subtle hairline borders, and crisp, legible typography.

**Important Constraints:**
- Light mode only: avoid overly dark themes, aggressive saturated colours, cluttered layouts, excessive animations, and visually stressful interfaces.
- Maintain high text contrast and readability across all cards, badges, and navigation items.
- Use purple as the primary brand accent, with mint green, sky blue, and soft peach reserved for learning categories, progress indicators, and gentle highlights.

## Colors

The palette pairs crisp `#FFFFFF` and `#EDE7FF` (soft lavender) surfaces with deep `#303447` (dark grey) text for effortless reading. A rich violet `#630ED4` (`primary`) provides WCAG AA contrast for primary actions and active links, while `#A78BFA` (`light-purple`) serves as a decorative brand accent and soft highlight. Pastel containers (`sky-blue`, `mint-green`, `soft-peach`, `soft-lavender`) differentiate learning categories and progress indicators without visual noise.

```yaml
colors:
  soft-lavender: "#EDE7FF"
  light-purple: "#A78BFA"
  sky-blue: "#E5F2FF"
  mint-green: "#DDF7E8"
  soft-peach: "#FFF0E5"
  pure-white: "#FFFFFF"
  dark-text: "#303447"
  muted-text: "#5A5F78"
  border-subtle: "#E4DFF2"
  success: "#137347"
  on-success: "#FFFFFF"
  warning: "#9A5B13"
  on-warning: "#FFFFFF"
  light:
    primary: "#630ED4"
    on-primary: "#FFFFFF"
    primary-container: "#EDE7FF"
    on-primary-container: "#3A0087"
    secondary: "#523787"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5F2FF"
    on-secondary-container: "#1E3A5F"
    tertiary: "#137347"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#DDF7E8"
    on-tertiary-container: "#0B462B"
    background: "#FFFFFF"
    on-background: "#303447"
    surface: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FAF8FF"
    surface-container: "#EDE7FF"
    surface-container-high: "#E4DCF9"
    on-surface: "#303447"
    on-surface-variant: "#5A5F78"
    outline: "#7B7487"
    outline-variant: "#E4DFF2"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
```

## Typography

**Plus Jakarta Sans** anchors headlines and section titles with friendly geometric warmth, while **Inter** handles body copy, navigation, and dense course metadata with high legibility at small sizes. **JetBrains Mono** supports tabular statistics and duration badges.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a responsive **12-column grid** inside a `1280px` max-width container on desktop (`24px`–`32px` outer page padding) and a **single-column fluid stack** on mobile (`16px`–`20px` outer page padding). An 8px base rhythm (with a 4px micro step) keeps cards, nav items, and section breaks airy and consistent.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal contrast (`#FFFFFF` cards over `#FAF8FF` or `#EDE7FF` bands) paired with crisp `1px` borders (`outline-variant: #E4DFF2`) and ultra-soft, diffused lavender-tinted shadows (`0 8px 24px rgba(48, 52, 71, 0.05)`). Avoid heavy drop shadows, neon glows, or stacked nested borders.

## Shapes

Generous, friendly corner radii soften the learning experience: `rounded-full` for pills, avatars, and filter chips; `rounded-lg` (`16px`) or `rounded-xl` (`24px`) for course cards, feature cards, and testimonial cards; `rounded-md` (`12px`) for buttons and inputs.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, responsive, and understated. Hover states on buttons and course cards transition color and subtle lift (`translateY(-2px)`) over `150ms` with `ease-out`. Nothing loops, bounces, or animates purely for decoration, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and approachable — like a supportive mentor. Avoid academic jargon or aggressive hype.
- **Capitalisation:** Title Case for navigation items, course titles, and primary CTAs (`Explore Courses`, `Start Learning`, `Enroll Now`); sentence case for descriptions and supporting copy.
- **Numbers & metrics:** Use `tabular-nums` for learner counts, ratings, durations, and percentages.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
