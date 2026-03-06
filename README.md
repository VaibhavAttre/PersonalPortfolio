# Vaibhav Workstation Portfolio

A Next.js + TypeScript + Tailwind portfolio designed as an interactive retro-futurist workstation for a systems engineer.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open `http://localhost:3000`.

## Commands

The shell input supports:

- `help`
- `ls`
- `ls /projects`
- `cd projects`
- `cat about`
- `open tinyos`
- `view resume`
- `contact`
- `inspect on`
- `theme amber`
- `clear`

Keyboard shortcuts:

- `/` focus command input
- `Tab` complete the top suggested command
- `?` print command help
- `Esc` dismiss boot sequence or exit inspect mode
- `ArrowUp` / `ArrowDown` browse command history

## Adding projects

Edit [data/projects.ts](./data/projects.ts).

Each project is one typed object in the `projects` array. Add a new object with a unique `slug`, fill in the text fields, add any image assets under `public/images/`, and the projects index plus dynamic detail page will pick it up automatically.

## Deployment

Deploy as a standard Next.js app.

### Vercel

```bash
npm run build
```

Import the repository into Vercel and use the default Next.js settings.

### Static-friendly notes

- Project pages use `generateStaticParams`, so detail routes are static-friendly.
- `next.config.ts` sets images to `unoptimized` to keep deployment simple.
