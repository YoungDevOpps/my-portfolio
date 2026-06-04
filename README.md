# My Portfolio — Ibrahim Tangara

Portfolio personnel développé avec **Next.js 16**, **React 19** et **TypeScript**, déployable sur Vercel. Il présente mon parcours professionnel, mes compétences techniques, mes formations et mes coordonnées.

## Aperçu

- Hero animé avec effets de particules
- Section Profil : qualités, points forts, langues, intérêts
- Section Expériences : timeline des postes occupés
- Navbar responsive avec menu mobile (Sheet)
- Dark / Light mode via `next-themes`
- Animations au scroll (AOS) et transitions fluides (Motion)
- Scroll-to-top button

## Stack technique

| Catégorie | Technologies |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TailwindCSS 4, shadcn/ui, Radix UI |
| Animations | Framer Motion, AOS |
| Langage | TypeScript 5 |
| Linting / Format | ESLint 9, Prettier |

## Démarrage rapide

```bash
# Cloner le dépôt
git clone git@github.com:YoungDevOpps/my-portfolio.git
cd my-portfolio

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Scripts disponibles

```bash
npm run dev        # Serveur de développement
npm run build      # Build de production
npm run start      # Serveur de production
npm run lint       # Vérification ESLint
npm run format     # Formatage Prettier
npm run typecheck  # Vérification des types TypeScript
```

## Structure du projet

```
my-portfolio/
├── app/                  # App Router Next.js
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── sections/         # Sections de la page (Hero, Profil, Expériences)
│   ├── profil/           # Cartes de qualités
│   ├── icons/            # Icônes SVG personnalisées
│   └── ui/               # Composants shadcn/ui (Button, Badge, Sheet)
├── data/
│   └── portfolio-data.ts # Données du portfolio (expériences, compétences...)
├── hooks/
│   └── use-active-section.ts
├── lib/
│   └── constants.ts
└── public/               # Assets statiques
```

## Déploiement

Le projet est optimisé pour un déploiement sur **Vercel** :

```bash
npm run build
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YoungDevOpps/my-portfolio)

## Auteur

**Ibrahim Tangara**
- Email : [tangaraayves@mail.com](mailto:tangaraayves@mail.com)
- Localisation : Adjamé Williamsville, Abidjan, Côte d'Ivoire
- GitHub : [@YoungDevOpps](https://github.com/YoungDevOpps)

## Licence

Ce projet est à usage personnel. Tous droits réservés.
