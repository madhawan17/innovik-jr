# Complete Reusable Design & Component Reference Guide

This document serves as an exhaustive reference manual for reusing the design system, color palette, cards, carousels, volumetric 3D hero, and all UI components built in this project for any future projects.

---

## 1. Project Architecture & Stack

### **Tech Stack Overview**
* **Frontend Framework**: React + TypeScript (Vite)
* **Styling**: Tailwind CSS + CSS Custom Properties (Variables)
* **Animations**: Framer Motion
* **3D Effects**: Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`)
* **Icons**: Lucide React + Inline SVG utilities
* **Utility Helpers**: `clsx`, `tailwind-merge` (via `cn()` in `@/lib/utils`)

### **Directory Blueprint**
```
project-root/
├── public/                 # Static assets (favicons, logos)
├── src/
│   ├── assets/            # Project images, graphics, SVG files
│   ├── components/        # Reusable UI components
│   │   └── ui/
│   │       ├── volumetric-hero.tsx    # 3D Lighting & Animated Hero Section
│   │       ├── retro-testimonial.tsx  # Interactive Horizontal Card Carousel & Modal
│   │       └── demo.tsx               # Demo page layout showcase
│   ├── lib/
│   │   └── utils.ts                   # Class name merger helper (cn)
│   ├── App.tsx                        # Main page assembly & content definitions
│   ├── index.css                      # Global design system tokens, themes, & keyframes
│   └── main.tsx                       # React application entry point
├── index.html                         # Entry HTML file & web metadata
├── package.json                       # Dependencies & project configuration
├── style.css                          # Vanilla CSS alternative styling sheet
└── vite.config.ts                     # Vite build configuration & alias paths (@/)
```

---

## 2. Design System & Color Palette Reference

### **Primary Color Tokens**
| Token / Usage | Tailwind Class / Value | Hex / Format | Visual Purpose |
| :--- | :--- | :--- | :--- |
| **Dark Background** | `bg-[#0a0a0f]` / `slate-950` | `#0a0a0f` | Primary dark theme background |
| **Card Surface** | `bg-slate-900/60` | `#0f172a` (60% Opacity) | Glassmorphic card fill |
| **Primary Accent** | `orange-500` / `amber-500` | `#f97316` / `#f59e0b` | Buttons, badge text, active glows |
| **Accent Glow** | `orange-500/20` | `rgba(249, 115, 22, 0.2)` | Radial lighting & hover shadows |
| **Text Primary** | `text-slate-100` / `text-white` | `#f8fafc` | Main headlines & titles |
| **Text Secondary** | `text-slate-400` / `text-slate-300` | `#94a3b8` | Subheadlines, body copy, descriptions |
| **Borders & Dividers** | `border-slate-800` / `border-white/10` | `rgba(255, 255, 255, 0.1)` | Subtle card outlines & rules |

### **Visual Effects & Styling Patterns**
* **Glassmorphism**: `backdrop-blur-md bg-slate-900/50 border border-slate-800/80`
* **Glow Cards**: `hover:border-orange-500/50 transition-all duration-300 shadow-[0_0_25px_rgba(249,115,22,0.15)]`
* **Noise Overlays**: SVGs embedded via CSS (`METAL_NOISE` & `GRAIN_NOISE`) for tactile metallic and grainy textures.
* **Gradients**: Linear gradients combining dark slates with subtle top-to-bottom radial highlights (`bg-gradient-to-b from-slate-900/80 to-slate-950`).

---

## 3. Core Component Library

### **Component 1: Volumetric Hero (`src/components/ui/volumetric-hero.tsx`)**
* **Features**:
  * Interactive 3D room canvas with spotlights and volumetric lighting effects.
  * Metallic noise background texture overlay.
  * Top status pill/badge with flickering live indicator light.
  * High-contrast headline typography with animated gradient subtext.
  * Primary Call-to-Action button with glow effect and secondary outline info button.
* **Key Customization Inputs**:
  * Headline text string
  * Subheadline text string
  * Badge label & icon
  * Primary button text & click handler / URL link
  * Secondary button text & click handler / URL link

### **Component 2: Retro Testimonials & Card Carousel (`src/components/ui/retro-testimonial.tsx`)**
* **Features**:
  * Smooth horizontal scrollable carousel with navigation arrows (`ArrowLeft`, `ArrowRight`).
  * Cards with profile/feature images, designation badges, and quote icons.
  * Modal drawer popup on card click (`AnimatePresence`) showing expanded details.
  * Outside click auto-close listener (`useOutsideClick`).
* **Data Schema for Carousel Items**:
  ```typescript
  export interface iTestimonial {
    name: string;          // Item Title or Person Name
    designation: string;   // Subtitle, Category, or Role
    description: string;   // Detailed Body Text / Full Description
    profileImage: string;  // Image URL or Asset Path
  }
  ```

### **Component 3: Feature & Info Grid Cards**
* **Features**:
  * Standard 3-column / 2-column responsive layout grid (`grid grid-cols-1 md:grid-cols-3 gap-6`).
  * Hover transition scaling and border color change.
  * Top icon wrapper with background accent tint.

---

## 4. Reusing This Design for a New Project (Step-by-Step)

### **Phase 1: Project Setup**
1. **Copy Folder**: Copy the entire project folder to your new workspace directory.
2. **Rename Metadata**: Open `package.json` and change the `"name"` property to your new project name.
3. **Update Website Title**: Open `index.html` and update the `<title>` tag and `<meta name="description">` content.

### **Phase 2: Replacing Content**
1. **Update Data Lists in `src/App.tsx`**:
   * Replace feature array objects (titles, descriptions, icon names).
   * Replace stats/metrics data (numbers, labels).
2. **Update Carousel Data**:
   * Modify the items array passed to `<Carousel />` in `src/components/ui/retro-testimonial.tsx` or `App.tsx`.
3. **Update Hero Text**:
   * Open `src/components/ui/volumetric-hero.tsx` (or where the Hero props are passed) and update the main headline, subtitle, and CTA button text.
4. **Swap Assets**:
   * Place your new project images in `src/assets/` or `public/`.
   * Update image imports in `App.tsx` and component files.

### **Phase 3: Changing the Color Palette (Optional)**
If you wish to adjust the primary color palette for a different brand identity while keeping the design identical:
* **Change Accent Color**: Replace all instances of `orange-500` / `amber-500` in `src/App.tsx`, `index.css`, and UI components with your target color (e.g., `cyan-500`, `emerald-500`, `violet-500`, or `indigo-500`).
* **Change Background Tint**: Adjust the hex code `#0a0a0f` in `index.css` or Tailwind config if a lighter or different dark background tint is desired.

---

## 5. Quick Command Reference

| Action | Terminal Command |
| :--- | :--- |
| **Install Dependencies** | `npm install` |
| **Start Development Server** | `npm run dev` |
| **Build Production Bundle** | `npm run build` |
| **Preview Production Build** | `npm run preview` |

---

## 6. Content Checklist for New Projects

- [ ] Updated Website Title and Meta tags in `index.html`
- [ ] Replaced Navigation Logo and Link names
- [ ] Updated Hero Section Headline, Subheadline, and CTA link
- [ ] Updated Feature Card titles, descriptions, and icons
- [ ] Replaced Carousel items (Images, Names, Categories, Descriptions)
- [ ] Updated Footer Links, Social Handles, and Copyright notice
- [ ] Swapped project images inside `src/assets/` or `public/`
