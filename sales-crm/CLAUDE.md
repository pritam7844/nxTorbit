# CLAUDE.md — Sales CRM Project Rules

## Tech Stack
- React 18 (functional components + hooks only)
- Vite 5 for bundling
- Tailwind CSS v3 for all styling
- No CSS-in-JS, no inline styles, no CSS modules

## Code Rules

### Constants
- ALL static data lives in `src/constants/` — never hardcode data inside components
- `navigation.js` → sidebar nav tree
- `tableData.js` → mock/seed table rows
- `options.js` → dropdown choices, status maps, badge color maps

### Components
- One component per file; filename matches the exported name
- Props are destructured at the top of the function signature
- No default export + named export mix in the same file

### Styling
- Use Tailwind utility classes exclusively
- Custom design tokens are configured in `tailwind.config.js` (no random hex values in JSX)
- Group Tailwind classes in this order: layout → spacing → sizing → typography → color → border → shadow → transitions

### Naming
- Components: PascalCase (`CallEntryList`)
- Constants/variables: camelCase (`callEntryColumns`)
- Files in `constants/`: camelCase (`tableData.js`)
- CSS class strings: use `cn()` helper if combining conditionally

### File Structure
```
src/
  constants/       ← all static data & config
  components/      ← shared UI (Sidebar, Header, Layout, Badge, Button)
  pages/           ← one file per route/screen
  App.jsx          ← routing (state-based)
  main.jsx         ← entry point
  index.css        ← only Tailwind directives
```

### DO NOT
- Do not write inline styles (`style={{...}}`)
- Do not hardcode colors/sizes outside `tailwind.config.js`
- Do not put mock data inside page components
- Do not create files not listed in the structure above without updating this document
