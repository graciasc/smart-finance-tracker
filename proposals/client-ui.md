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

This is a suggestion, not an implemented feature. Use one router, not React Router and TanStack Router together.
