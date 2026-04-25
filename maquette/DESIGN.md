---
name: Modern Academic
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#424754'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#585f67'
  on-secondary: '#ffffff'
  secondary-container: '#dce3ec'
  on-secondary-container: '#5e656d'
  tertiary: '#924700'
  on-tertiary: '#ffffff'
  tertiary-container: '#b75b00'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#dce3ec'
  secondary-fixed-dim: '#c0c7d0'
  on-secondary-fixed: '#151c23'
  on-secondary-fixed-variant: '#40484f'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  h1:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  container-max: 1120px
  gutter: 20px
---

## Brand & Style
This design system is tailored for a high school demographic, prioritizing clarity, focus, and a sense of calm productivity. The brand personality is academic yet approachable, avoiding the "childish" tropes of primary education in favor of a sophisticated, student-centric minimalism. 

The design movement is **Modern Minimalist**, characterized by a generous use of whitespace to reduce cognitive load and a strict adherence to a limited color palette. By removing visual noise—such as complex gradients or deep shadows—the system ensures that the educational content remains the primary focus. The aesthetic is clean and organized, mirroring a well-structured notebook or a digital study space.

## Colors
The palette is intentionally restrained to maximize accessibility and ease of implementation. 

- **Primary Soft Blue (#3B82F6):** Used for primary actions, active states, and highlighting key progress indicators. It provides a professional yet energetic "link" color that students are familiar with.
- **Secondary Blue (#EFF6FF):** A very light tint used for subtle background containers, hover states on large elements, or "ghost" buttons to maintain hierarchy without clutter.
- **Dark Grey (#1F2937):** The core color for all body text and headings, ensuring high contrast against the white background for readability.
- **Surface & Border:** Pure white is the base for all surfaces. A light grey (#E5E7EB) is utilized for thin, 1px borders to define structure without the need for shadows.

## Typography
This design system utilizes **Inter** for its exceptional readability on screens and its utilitarian, modern aesthetic. The type scale is optimized for long-form reading and quick scanning of educational modules.

Headlines use a tighter letter-spacing and heavier weights to create a strong visual anchor. Body text is set with a generous line-height (1.5 to 1.6) to prevent eye fatigue during study sessions. All labels and functional text (like buttons) use a medium weight to distinguish them from editorial content.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy for desktop, centering content within a 1120px container to keep line lengths readable. 

Spacing is based on a 4px baseline grid, ensuring consistent vertical rhythm. Large "xl" spacing (48px) is used to separate major sections, while "md" (16px) is the standard for internal component padding. Margins are kept wide to reinforce the minimalist feel and provide "breathing room" for complex academic topics. Use a standard 12-column grid for page layouts, with 20px gutters to maintain clear separation between content blocks.

## Elevation & Depth
In alignment with the goal of being easy to replicate with simple CSS, this design system eschews shadows entirely. Depth is achieved through **Tonal Layering and Low-Contrast Outlines**.

- **Level 0 (Background):** Pure White (#FFFFFF).
- **Level 1 (Cards/Sections):** Defined by a 1px solid border (#E5E7EB).
- **Level 2 (Interaction):** Elements that are interactive use the Secondary Blue (#EFF6FF) as a background fill on hover to indicate "lift" without vertical displacement.
- **Focus States:** High-visibility 2px solid outlines in Soft Blue (#3B82F6) with a 2px offset for accessibility.

## Shapes
The shape language is **Soft**, utilizing subtle rounded corners to make the interface feel friendly and modern without appearing juvenile. 

Standard components (inputs, buttons, cards) use a 0.25rem (4px) radius. Larger layout containers or featured sections use the `rounded-lg` (8px) value. This consistency in rounding helps unify different content types—from video players to quiz modules—under a single visual umbrella.

## Components
- **Buttons:** Primary buttons feature a solid Soft Blue background with white text. Secondary buttons use a 1px Soft Blue border with Soft Blue text. Use `padding: 12px 24px` for a substantial, clickable feel.
- **Input Fields:** Use a 1px border (#E5E7EB) and a 4px border-radius. On focus, the border color changes to Soft Blue. 
- **Cards:** Simple white boxes with a 1px grey border. No shadows. Padding should be a minimum of 24px (lg spacing).
- **Chips/Tags:** Used for subjects or topics. Small text (label-sm) inside a light grey or secondary blue background with a 100px border-radius (pill).
- **Progress Bars:** A light grey track with a solid Soft Blue fill. Keep the height consistent at 8px.
- **Checkboxes/Radios:** Square (4px radius) for checkboxes and circular for radios. Use the Soft Blue for the checked state to maintain brand alignment.
- **Breadcrumbs:** Small, neutral-colored text links separated by a simple slash (/) to aid in navigation through deep course hierarchies.