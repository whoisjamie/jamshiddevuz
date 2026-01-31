# Jamshidbek Boynazarov - Portfolio

Minimalist, production-ready portfolio built with Next.js 14+, TypeScript, Tailwind CSS, and shadcn/ui.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
npm start
```

## Architecture

- **`src/app`**: App Router pages and layouts.
- **`src/components`**: React components.
  - **`ui`**: Base UI components (shadcn/ui).
- **`src/lib`**: Utilities and helpers (`cn`, env vars).

## Adding Shadcn Components

To add new components, you can manually add them to `src/components/ui` or use the CLI (requires valid `components.json`):

```bash
npx shadcn-ui@latest add [component-name]
```

## Tools

- **Linting**: `npm run lint`
- **Formatting**: `npm run format`
- **Type Checking**: Part of `npm run build`

## Philosophy

- **Clean Architecture**: Separation of concerns, organized directory structure.
- **Minimal Dependencies**: Only what's needed.
- **Dark Mode Default**: Set in `layout.tsx`.
