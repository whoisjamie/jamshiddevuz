# Jamshidbek Boynazarov - Portfolio

Next.js implementation of Jamshidbek Boynazarov's portfolio, built with TypeScript, Tailwind CSS, and shadcn/ui. It includes localized pages and a companion admin interface for portfolio content.

## Configuration

Set `NEXT_PUBLIC_API_URL` in `.env.local` to point to a development instance of the [JamshidDev Admin API](https://github.com/whoisjamie/jamshiddev-admin). Set `NEXT_PUBLIC_SITE_URL` for the site's canonical origin. To exercise contact email delivery, configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` locally.

## Getting Started

### Installation

```bash
npm ci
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

This project follows a "Clean Architecture" approach adapted for modern Next.js.

### Directory Structure

- **`src/app`**: App Router roots.
  - **`(site)`**: Public pages (marketing, portfolio).
  - **`api`**: API routes (e.g., health checks).
- **`src/features`**: Feature-based modules. Contains logical groups of components (e.g., `home`, `projects`).
- **`src/components`**: Shared pure UI components.
  - **`ui`**: Shadcn/primitive components.
  - **`common`**: App-wide shared components (Header, Footer).
- **`src/content`**: Static data files acting as a temporary CMS/Database content source.
- **`src/types`**: Shared TypeScript definitions (entities).
- **`src/lib`**: Utilities.
  - **`services`**: External service adaptors (DB, Mail, CMS etc. go here).

### Philosophy

1.  **Features over Pages**: Most logic lives in `src/features`, pages just compose them.
2.  **Separation of Data**: Content is separated in `src/content`, typed by `src/types`. This makes replacing static files with a DB fetch trivial later.
3.  **Service Layer**: All external calls should go through `src/lib/services`.

## Adding Shadcn Components

To add new components, you can manually add them to `src/components/ui` or use the CLI (requires valid `components.json`):

```bash
npx shadcn-ui@latest add [component-name]
```

## Tools

- **Linting**: `npm run lint`
- **Formatting**: `npm run format`
- **Type Checking**: Part of `npm run build`

## Admin CMS

The admin area uses the Go backend at `NEXT_PUBLIC_API_URL`.

- **Projects**: managed with multilingual content, status, hero images, and gallery images.
- **Awards**: managed with multilingual content, status, and optional certificate attachments.
- **Award certificates**: the admin award form accepts PDF and image uploads (`pdf`, `jpg`, `jpeg`, `png`, `webp`, `gif`). Public award cards show a certificate link when an attachment exists.
- **Skills**: managed as JSON-backed skill groups through `/api/admin/settings/skills`; a missing setting returns an empty array.

Required production environment:

```bash
NEXT_PUBLIC_SITE_URL=https://jamshiddev.uz
NEXT_PUBLIC_API_URL=https://api.jamshiddev.uz
```

## Philosophy

- **Clean Architecture**: Separation of concerns, organized directory structure.
- **Minimal Dependencies**: Only what's needed.
- **Dark Mode Default**: Set in `layout.tsx`.

## Design System

**Theme**: Dark Mode by Default (Zinc + Gold Accent).

### Colors
- **Primary**: Neutral (Zinc 950/50).
- **Secondary**: Muted Zinc.
- **Accent**: Muted Gold (Hue 35, `hsl(35 40% 65%)`).
- **Background**: Deep Zinc (`#0c0c0e` approx).

### Typography
- **Headings**: `font-bold tracking-tight text-foreground`.
- **Body**: `leading-7 text-muted-foreground`.

## Navigation & Layout Behavior

- **Sticky Header**: Uses `sticky top-0` with backdrop blur.
- **Scroll Offsets**: Feature sections use `<Section id="...">` which applies `scroll-m-20`. This ensures that when an anchor link is clicked, the section title is not hidden behind the header.
- **Section IDs**: Standard IDs used: `profile`, `projects`, `background`, `contact`.

