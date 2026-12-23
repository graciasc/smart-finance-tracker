# Client UI

**Proposal:** Use daisyUI with Tailwind CSS for styling and React Router for navigation. Keep the existing React and Vite client.

## Tradeoffs

| Choice                          | Benefit                                                                      | Tradeoff                                                                                                     |
| ------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| daisyUI                         | Ready-made styles using familiar Tailwind classes; no per-component imports. | Not a React component library. Interactive state, keyboard behavior, and accessibility still need attention. |
| React Router (Declarative mode) | Simple page navigation without changing the Vite setup.                      | Route loaders and actions need Data Mode; generated route types need Framework Mode.                         |

## Links

- daisyUI: [Setup](https://daisyui.com/docs/install/) · [Components](https://daisyui.com/components/).
- Tailwind CSS: [Vite setup](https://tailwindcss.com/docs/installation/using-vite).
- React Router: [Simple setup](https://reactrouter.com/start/declarative/installation) · [Mode comparison](https://reactrouter.com/start/modes).

Use one router, not React Router and TanStack Router together.

## POC status

daisyUI and a basic homepage are implemented in `client/` on this branch:

- Tailwind CSS v4 runs through `@tailwindcss/vite`; daisyUI v5 is loaded via `@plugin "daisyui"` in `src/index.css`.
- `src/App.tsx` renders a daisyUI navbar, light/dark theme toggle, hero banner, summary `stats`, budget `progress` bars, and a transactions `table` with sample values.
- React Router is still proposed only—the homepage is a single view for now.

```bash
cd client && npm install && npm run dev
```
