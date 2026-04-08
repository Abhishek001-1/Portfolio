# Portfolio Website - Abhishek Wani

A modern, interactive portfolio website showcasing professional experience, projects, and skills using React, TypeScript, and Vite. Built with cutting-edge UI/UX patterns including smooth animations and scroll-reveal effects.

## 🌟 Features

- **Responsive Design** — Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Smooth Animations** — Framer Motion-powered transitions and interactions
- **Scroll Reveal Effects** — Custom hook-based animations triggered on element visibility
- **Dark Theme** — Modern dark UI with accent color highlights
- **Performance Optimized** — Built with Vite for fast development and production builds
- **TypeScript** — Type-safe codebase for better maintainability

## 📋 Sections

The portfolio includes the following sections:

- **Navbar** — Navigation with smooth scrolling
- **Hero** — Introduction section with tagline and tech stack highlights
- **Stats** — Key metrics and achievements summary
- **Experience** — Professional work experience timeline
- **Projects** — Showcase of notable projects with descriptions
- **Skills** — Technical skills and technologies
- **Achievements** — Certifications and notable accomplishments
- **Contact** — Contact information and links
- **Footer** — Social links and copyright information

## 🛠️ Tech Stack

- **Frontend Framework** — React 19 with TypeScript
- **Build Tool** — Vite 8
- **Styling** — Tailwind CSS 4
- **UI Animations** — Framer Motion 12
- **Intersection Observer** — React Intersection Observer for scroll effects
- **Icons** — React Icons 5
- **Linting** — ESLint with TypeScript support

## 📦 Project Structure

```
src/
├── components/          # React components for each section
│   ├── Achievements.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   └── Stats.tsx
├── hooks/              # Custom React hooks
│   └── useReveal.ts    # Scroll visibility animation hook
├── assets/             # Static assets
├── App.tsx             # Main application component
├── App.css             # Global styles
├── main.tsx            # Application entry point
└── index.css           # Global CSS
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Portfolio-v2
```

2. Install dependencies:
```bash
npm i
```

### Development

Start the development server with HMR (Hot Module Replacement):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create an optimized production build:

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 🎨 Customization

### Styling

This project uses Tailwind CSS with Vite integration. Global styles are defined in:
- `src/index.css` — Global CSS variables and base styles
- `src/App.css` — Component-specific styles

### Animations

Animations are powered by Framer Motion. The `useReveal` custom hook provides scroll-triggered animations using the Intersection Observer API.

### Component Content

Each section's content can be modified in its corresponding component file under `src/components/`.

## 📄 License

This project is private. Please see the repository for licensing details.

## 🔗 Links

- **Live Portfolio** — [Your portfolio URL]
- **GitHub** — [Your GitHub profile]
- **LinkedIn** — [Your LinkedIn profile]

## 📞 Contact

For inquiries or collaboration opportunities, please reach out through the Contact section on the portfolio or via email.

---

Built with React + TypeScript + Vite | Styled with Tailwind CSS | Animated with Framer Motion
