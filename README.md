# Gagan - Production-Ready Full Stack Developer Portfolio

A world-class, production-ready developer portfolio website built for **Gagan** (Final Year Computer Science Engineering Student & Full Stack Developer). Designed with modern aesthetics inspired by companies like Vercel, Stripe, Linear, and OpenAI.

![Portfolio Preview](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200)

## 🚀 Key Features & Highlights

- **Dark Mode by Default**: Deep slate palette with electric violet, indigo, and cyan glowing accents.
- **Interactive Hero Section**: Animated typing effect, profile photo with glowing border gradient, and quick CTA buttons.
- **Interactive Command Palette (`Ctrl + K`)**: Keyboard-driven modal navigation to jump to sections, switch themes, copy email, or download resume.
- **Scroll Reading Progress Bar**: Real-time reading depth bar fixed at top of the viewport.
- **Custom Animated Cursor**: Smooth lag pointer follower with hover reactions on interactive elements.
- **10 Core Sections**:
  1. **Hero**: Headline, typing title, bio intro, resume download, project link, social icons.
  2. **About Me**: Bio summary, CS focus points, vertical learning timeline.
  3. **Skills**: Categorized grids (Frontend, Backend, Database, Tools, Core CS) with animated progress bars & icons.
  4. **Featured Projects**: Tech badges, live demo link, GitHub source code, filter tabs, and full Case Study modal.
  5. **Experience**: Professional timeline for Internship, Freelance, Open Source, and Leadership roles.
  6. **Achievements**: Animated count-up numbers for completed projects, contributions, LeetCode, and hackathons.
  7. **GitHub Section**: Automatic live fetching via GitHub REST API with repo cards, language stats, and commit streak.
  8. **Testimonials**: Auto-playing carousel slider with pause-on-hover and star ratings.
  9. **Contact**: Form integrated with EmailJS, validation, and `canvas-confetti` fireworks celebration on submit.
  10. **Footer**: Social links, quick navigation, resume link, copyright, and smooth back-to-top button.
- **Deep Routing**: Deep dive project case study view (`/project/:id`), Blog structure (`/blog`), and custom animated 404 page.
- **PWA & SEO Optimized**: Open Graph tags, Twitter cards, JSON-LD structured data, `robots.txt`, `sitemap.xml`, and Web App Manifest.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) + [Canvas Confetti](https://github.com/catdad/canvas-confetti)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Form Service**: [EmailJS](https://www.emailjs.com/)

---

## 📁 Directory Architecture

```
src/
├── assets/             # Vector icons, images, fallbacks
├── components/         # Reusable UI components
│   ├── ui/             # SectionHeading, GlassCard
│   ├── AnimatedCursor  # Custom cursor follower
│   ├── CommandPalette  # Ctrl+K modal dialog
│   ├── Footer          # Footer with back-to-top
│   ├── Navbar          # Header with active indicator & theme toggle
│   └── ReadingProgressBar # Top progress indicator
├── constants/          # Portfolio data, personal bio, project specs
├── data/               # GitHub fallback data
├── hooks/              # Custom hooks: useGitHubStats, useTheme, useScrollProgress, etc.
├── pages/              # HomePage, ProjectDetailPage, BlogPage, NotFoundPage
├── sections/           # 9 main portfolio sections (Hero, About, Skills, etc.)
├── styles/             # index.css (design tokens & Tailwind v4 directives)
├── types/              # TypeScript interfaces (Project, SkillItem, ExperienceItem, etc.)
└── utils/              # Helper functions & JSON-LD schema generators
```

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. **Clone or Navigate to the directory**:
   ```bash
   cd c:\Users\Admin\Desktop\portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## ⚙️ Configuration & Customization

- **Personal Information**: Update `src/constants/portfolioData.ts` to modify name, bio, social links, project lists, and skills.
- **GitHub Integration**: Change username in `src/sections/GitHubSection.tsx` (`useGitHubStats('your-github-username')`).
- **EmailJS Form Setup**: Pass your EmailJS `SERVICE_ID`, `TEMPLATE_ID`, and `PUBLIC_KEY` in `src/sections/Contact.tsx`.

---

## 📄 License

MIT © Gagan. Built for professional software engineering applications.
