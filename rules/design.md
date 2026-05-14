# Design Standards & Guidelines

This document codifies the design principles and implementation standards for the NXTorbit Sales CRM.

## 1. Visual Identity

### Color Palette
- **Primary Teal**: `#0d6b6b` (Used for branding, buttons, active states).
- **Primary Teal Dark**: `#042e2e` (Used for gradients and deep backgrounds).
- **Background**: `#f8fafc` (Light, airy gray for page content).
- **Sidebar Background**: `#ffffff` (Pure white for a clean, professional feel).
- **Success**: `#4ade80` (Emerald Green).
- **Warning**: `#fbbf24` (Amber).
- **Error**: `#f87171` (Coral Red).

### Typography
- **Primary Font**: `'DM Sans', sans-serif`.
- **Secondary Font**: `'Nunito Sans', sans-serif`.
- **Headings**: Extra bold tracking-tight for a premium feel.

## 2. Layout & Components

### Sidebar (Modern Tree Navigation)
- **Hierarchy**: Use clear hierarchical tree lines (`#e5e7eb`) to visualize nesting.
- **Connectors**: Vertical lines should align with parent icons; horizontal lines should connect to sub-items.
- **Selection**: Active items use a soft teal background (`#e6f4f4`) and bold text.
- **Icons**: Use `lucide-react` icons (size 18 for top-level, 16 for sub-items).

### Tables & Data
- **Library**: Always use Ant Design `Table`.
- **Styling**: Rounded corners, subtle shadows, and responsive column visibility.
- **Actions**: Keep actions (Edit, View, Delete) consistent using subtle ghost buttons or dropdowns.

### Forms & Steps
- **Library**: Use Ant Design `Form` and `Steps`.
- **Layout**: Vertical labels with clean, rounded inputs (`borderRadius: 12`).
- **Progress**: Steps should be clearly visualized with icons and color-coded progress.

## 3. UI/UX Principles

- **White Space**: Prioritize generous padding and margins to avoid "cluttered" interfaces.
- **Micro-animations**: Use subtle transitions (200-300ms) for hovers, collapses, and modal entries.
- **Glassmorphism**: Use `backdrop-blur` for headers and floating cards to create depth.
- **Consistency**: All interactive elements must have clear hover and active states.

## 4. Implementation Rules
- **Tooling**: Tailwind CSS for utilities, Ant Design for complex components.
- **Theming**: Use the `ConfigProvider` in `App.jsx` for global Ant Design tokens.
- **Responsive**: All layouts must be mobile-friendly, collapsing sidebars and hiding non-essential table columns on smaller screens.
