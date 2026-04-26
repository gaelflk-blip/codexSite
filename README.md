# Acatacos — Site vitrine premium

Site vitrine Next.js moderne pour la marque street food mexicaine **Acatacos** (Bruxelles).

## Stack

- Next.js + React + TypeScript strict
- Tailwind CSS
- shadcn/ui (base Button + utilitaires)
- Motion (animations légères)
- ESLint
- pnpm

## Architecture

- `app/` : pages routées (Accueil, Menu, Où nous trouver, Traiteur, À propos, Contact)
- `app/components/` : composants de layout et sections UI réutilisables
- `components/ui/` : primitives shadcn/ui
- `content/site.ts` : configuration centralisée (contact, horaires, menu)
- `lib/` : helpers (`cn`)

## Démarrage

```bash
pnpm install
pnpm dev
```

## Production

```bash
pnpm build
pnpm start
```
