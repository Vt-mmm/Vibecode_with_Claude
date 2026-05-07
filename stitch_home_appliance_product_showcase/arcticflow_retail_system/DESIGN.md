---
name: ArcticFlow Retail System
colors:
  surface: '#f7f9fc'
  surface-dim: '#d8dadd'
  surface-bright: '#f7f9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f7'
  surface-container: '#eceef1'
  surface-container-high: '#e6e8eb'
  surface-container-highest: '#e0e3e6'
  on-surface: '#191c1e'
  on-surface-variant: '#414753'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f4'
  outline: '#717784'
  outline-variant: '#c1c6d5'
  surface-tint: '#005eb3'
  primary: '#005cae'
  on-primary: '#ffffff'
  primary-container: '#0674d9'
  on-primary-container: '#fefcff'
  inverse-primary: '#a7c8ff'
  secondary: '#715d00'
  on-secondary: '#ffffff'
  secondary-container: '#fed400'
  on-secondary-container: '#6f5c00'
  tertiary: '#b90e16'
  on-tertiary: '#ffffff'
  tertiary-container: '#dd2f2c'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a7c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#004689'
  secondary-fixed: '#ffe177'
  secondary-fixed-dim: '#ebc300'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#554500'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000c'
  background: '#f7f9fc'
  on-background: '#191c1e'
  surface-variant: '#e0e3e6'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
  price-lg:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 16px
  margin-mobile: 12px
  margin-desktop: 24px
  stack-xs: 4px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

This design system is built for a high-velocity, high-density retail environment. It balances the reliability of a traditional electronics storefront with the sleek, professional polish of modern tech brands. The visual language is defined by a "Commercial Modernist" style—leveraging heavy whitespace to let product photography lead, while using high-contrast accent colors to drive conversion.

The target audience seeks efficiency and clarity. The UI evokes a sense of organized abundance, ensuring that while the density of information is high, the navigation remains intuitive through clear visual anchoring and a disciplined color hierarchy.

## Colors

The palette is engineered for high-impact retail communication. 

- **Primary Blue:** Used for core brand elements, navigation, and primary "Add to Cart" actions to establish trust and reliability.
- **Secondary Yellow:** Reserved exclusively for promotional call-outs, pricing highlights, and "Hot Deal" badges to create immediate visual interest.
- **Tertiary Red:** Utilized for urgency—countdown timers, stock alerts, and clearance pricing.
- **Neutral/Background:** A combination of pure white (#FFFFFF) for main content areas and a soft light gray (#F2F4F7) for section staggering and container backgrounds to reduce ocular fatigue in high-density layouts.

## Typography

This design system utilizes **Inter** across all levels to provide a systematic, utilitarian feel that excels in high-density data environments. 

Typography is product-focused: headlines are bold and compact to save vertical space, while pricing information is treated as a distinct typographic level with increased weight and color priority. Letter spacing is slightly tightened on larger display headers to maintain a "retail-bold" impact. Small labels and badges use a heavier weight to ensure legibility against vibrant background colors.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop to ensure a curated shopping experience, transitioning to a fluid model on mobile. A 12-column grid is used with narrow 16px gutters to maximize horizontal real estate for product tiles.

The spacing rhythm is tight (based on a 4px scale) to facilitate high information density. Internal card padding should remain consistent at 12px or 16px to allow for larger product imagery. Vertical stacks use larger gaps between sections (32px+) to provide visual breathing room between competing product categories.

## Elevation & Depth

This design system prioritizes clarity over complex depth. It uses **Low-contrast outlines** and **Tonal layers** to define hierarchy.

- **Level 0 (Base):** Pure white or light gray background.
- **Level 1 (Cards):** Subsurface white containers with a subtle 1px border (#E5E7EB) rather than heavy shadows.
- **Level 2 (Interactive):** Elements like "Hovered Cards" or "Floating Action Buttons" use an ambient, low-opacity shadow (0px 4px 12px rgba(0,0,0,0.05)) to suggest lift without cluttering the interface.
- **Overlays:** Modals and dropdowns use a sharp 1px border with a medium-diffusion shadow to ensure they stand out against dense background content.

## Shapes

The shape language is "Soft," using a consistent corner radius to humanize the technical nature of electronics retail.

- **Buttons & Inputs:** Use a 4px (0.25rem) radius for a precise, professional look.
- **Product Cards:** Use a larger 8px (0.5rem) radius to create a distinct frame for product photography.
- **Badges/Chips:** Utilize semi-rounded or pill shapes to contrast against the structural rectangularity of the product grid.

## Components

- **Buttons:** Primary buttons are solid Blue with white text. Secondary buttons use a Blue outline. Promo buttons (e.g., Flash Sale) use the Yellow background with black text for maximum contrast.
- **Product Cards:** High-density design. Image occupies the top 50%, followed by the product title (max 2 lines), price (in Red), and a compact "Add" button or comparison checkbox.
- **Chips/Badges:** Small, high-contrast markers placed in the top-left of product images. Use Yellow for "Sale," Red for "Limited Stock," and Blue for "New."
- **Input Fields:** Flat design with a 1px neutral border. Focus states transition the border to Primary Blue with a 2px thickness.
- **Lists:** Clean, horizontal rows with 1px dividers. Used primarily for technical specifications or search results where vertical scanning is prioritized.
- **Feature Banners:** Large-format carousels using the Secondary Yellow or Primary Blue as background accents to frame high-resolution lifestyle photography.