---
agent: senior-frontend-developer
---

# Tehillim Project Instructions

## General Principles
- Code must be clean, modular, and self-explanatory. [cite_start]No comments allowed[cite: 979, 984].
- [cite_start]Maintain 1:1 design fidelity to the UI examples provided in the requirements[cite: 603].
- [cite_start]All UI must use Material UI (MUI) components[cite: 600].
- Use TypeScript for all interfaces and types.

## MobX State Management
- State lives strictly in class-based stores.
- [cite_start]Actions are the only way to modify state[cite: 596].
- Components must be wrapped in `observer` to react to state changes.
- Derived data (e.g., "Remaining chapters") must be `computed`.

## UI & Styling Guidelines (MUI)
- Use `Stack` and `Grid` for layouts. [cite_start]Never use `display: flex` directly[cite: 596].
- Style using the `sx` prop or `styled` components.
- [cite_start]Use the theme system for colors and spacing (no hardcoded values)[cite: 596].
- Prefer built-in MUI props over custom CSS.

## Data & Fetching
- Tehillim text is stored in `src/data/appData.json` (format: { "1": "text...", "2": "text..." }).
- [cite_start]For any async simulation, use `.then()` and `.catch()` instead of try/catch[cite: 596].

## Component Rules
- Functional components only.
- No business logic inside JSX. [cite_start]Keep components small and focused[cite: 990].
- [cite_start]Reusable elements (cards, buttons) must be extracted to the `common` folder[cite: 982].

## Do / Don't
- Don't: Use legacy CSS, use `display: flex`, add comments, or use hardcoded types.
- Do: Use meaningful names, keep functions atomic, and use MobX properly.