---
name: Efficient Frost & Flow
colors:
  surface: '#f9f9ff'
  surface-dim: '#d8d9e2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3fc'
  surface-container: '#ecedf6'
  surface-container-high: '#e6e8f1'
  surface-container-highest: '#e1e2eb'
  on-surface: '#191c22'
  on-surface-variant: '#414753'
  inverse-surface: '#2e3037'
  inverse-on-surface: '#eff0f9'
  outline: '#727784'
  outline-variant: '#c1c6d5'
  surface-tint: '#005cba'
  primary: '#004e9f'
  on-primary: '#ffffff'
  primary-container: '#0066cc'
  on-primary-container: '#dfe8ff'
  inverse-primary: '#aac7ff'
  secondary: '#566068'
  on-secondary: '#ffffff'
  secondary-container: '#dae4ee'
  on-secondary-container: '#5c666e'
  tertiary: '#883700'
  on-tertiary: '#ffffff'
  tertiary-container: '#af4900'
  on-tertiary-container: '#ffe3d6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e3ff'
  primary-fixed-dim: '#aac7ff'
  on-primary-fixed: '#001b3e'
  on-primary-fixed-variant: '#00458e'
  secondary-fixed: '#dae4ee'
  secondary-fixed-dim: '#bec8d1'
  on-secondary-fixed: '#131d24'
  on-secondary-fixed-variant: '#3e4850'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb692'
  on-tertiary-fixed: '#341100'
  on-tertiary-fixed-variant: '#793000'
  background: '#f9f9ff'
  on-background: '#191c22'
  surface-variant: '#e1e2eb'
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

The brand personality of the design system is centered on **Technical Precision** and **Refreshing Clarity**. It targets homeowners and contractors seeking reliability in high-value appliances. The UI must evoke a sense of professional cooling and mechanical efficiency.

The design movement is **Corporate Modern with a Minimalist lean**. It prioritizes heavy whitespace to simulate "clean air" and "open space," avoiding clutter to reflect the high performance of the products. Visuals are crisp and structured, utilizing a balanced grid to establish trust and engineering excellence. The aesthetic is "cool" not just in temperature, but in its calm, calculated approach to information architecture.

## Colors

The palette is anchored by **#0066CC**, a deep, professional blue that signifies stability and cooling power. This is supported by a secondary **#E6F0FA** (Ice Blue) used for backgrounds and subtle callouts, creating a multi-tonal "cool" environment. 

Clean whites (#FFFFFF) are used for primary surfaces to ensure a sterile, "fresh-out-of-the-box" feel. For text and iconography, a range of slate grays is employed to maintain high contrast without the harshness of pure black, ensuring the interface remains easy on the eyes during technical research.

## Typography

The design system utilizes **Inter** exclusively to achieve a systematic, utilitarian aesthetic that performs exceptionally well across various screen densities. 

Hierarchy is established through weight and scale rather than decorative shifts. Large, bold headlines are used for product names and primary SEO hooks, while a generous line-height is applied to body text to ensure technical specifications (like BTU ratings or RPM speeds) are easily digestible. Uppercase labels with slight tracking are reserved for energy ratings and "In-Stock" statuses to create a clear visual distinction from narrative content.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop, centered within a 1280px container to maintain a controlled viewing experience. It utilizes a 12-column grid with 24px gutters, allowing for flexible product clusters (2, 3, or 4 units per row).

A strict 8px spacing system governs the rhythm. Vertical spacing between sections should be aggressive (80px+) to maintain the "clean and airy" brand promise. Product specifications within cards should use tighter increments (8px-16px) to keep data grouped logically, ensuring users can compare features at a glance.

## Elevation & Depth

Visual hierarchy is managed through **Tonal Layers** and **Ambient Shadows**. Instead of heavy shadows, the system uses "Surface-Container" logic: the background is a very light slate (#F8FAFC), and primary interactive elements sit on pure white (#FFFFFF) containers.

Where depth is required—specifically for product cards and floating navigation bars—a very soft, diffused shadow is used (e.g., `box-shadow: 0 4px 20px rgba(0, 102, 204, 0.08)`). This shadow is slightly tinted with the primary blue color, reinforcing the "cool" atmosphere while making elements appear to hover naturally without creating visual noise.

## Shapes

The design system uses a **Rounded** shape language. A base radius of 0.5rem (8px) is applied to all standard UI components like buttons and input fields. This strikes a balance between professional rigidity and modern friendliness. 

Larger containers, such as product detail cards and promotional banners, utilize a 1rem (16px) radius to soften the high-contrast edges and make the store feel more accessible. Interactive elements should never be sharp-edged, as rounded corners guide the eye more effectively through dense technical information.

## Components

### Product Cards
Product cards are the core of this design system. They must feature a pure white background, a light 1px border (#E2E8F0), and a soft blue-tinted shadow on hover. The visual hierarchy should prioritize:
1. High-resolution product imagery.
2. Energy Efficiency Badge (top right).
3. Price and Model Name.
4. "Key Specs" row (e.g., "12,000 BTU" or "9kg Load") using `label-sm` typography.

### Feature Lists
Feature lists should use custom iconography with the primary blue (#0066CC). Each item should be structured with a bold short-title followed by a brief description. Use a subtle `secondary_color` background for the icon container to add visual interest without heavy weight.

### Contact & Consultation Forms
Forms are optimized for high-intent leads. Inputs use a 2px bottom-border focus state in primary blue. Error states should be clearly marked with a high-contrast red, but all success states and "Submit" actions must use the cooling blue. Include "Quick-select" chips for appliance types (AC vs. Washing Machine) to reduce typing effort.

### Additional Elements
- **Sticky Comparison Bar:** A thin bar at the bottom of the viewport that collects "Compare" items.
- **Energy Rating Chips:** Color-coded labels (A+++ to D) to quickly communicate efficiency, vital for appliance SEO and user trust.