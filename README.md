# 🍳 Culina — Autonomous Kitchen Intelligence Platform

> The world's first AI-powered kitchen management system. Culina uses cameras and AI to track your food inventory, suggest recipes, reduce waste, and auto-order groceries — all autonomously.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![React Native](https://img.shields.io/badge/React%20Native-0.74-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)
![AI](https://img.shields.io/badge/AI-Groq%20Llama%203.3-green?logo=meta)

---

## 🌐 Live Website

**[Visit Culina →](https://website-gamma-vert-38.vercel.app)** *(deployed on Vercel)*

---

## 📱 Mobile App

> **Coming Soon!** The Android APK and iOS app are under development. Check the [Download section](https://culina-web-gilt.vercel.app#download) on the website to get notified.

---

## 🏗️ Project Structure

```
Culina/
├── website/                    # Next.js 14 marketing website
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx        # Main landing page
│   │   │   ├── layout.tsx      # Root layout with SEO
│   │   │   ├── globals.css     # Tailwind + custom utilities
│   │   │   └── api/
│   │   │       └── chat/
│   │   │           └── route.ts # AI chatbot API (Groq/Llama 3.3)
│   │   └── components/
│   │       ├── Navbar.tsx       # Navigation bar
│   │       ├── Hero.tsx         # Hero section with CTAs
│   │       ├── Features.tsx     # 6 feature cards
│   │       ├── ProductDemo.tsx  # Interactive dashboard demo (4 tabs)
│   │       ├── HowItWorks.tsx   # 3-step process
│   │       ├── KitchenSetup.tsx # 5-step camera setup wizard
│   │       ├── SmartOrder.tsx   # AI auto-ordering system
│   │       ├── ValuePropositions.tsx
│   │       ├── Pricing.tsx      # 3-tier pricing
│   │       ├── Investors.tsx    # Investor pitch section
│   │       ├── Waitlist.tsx     # Email waitlist signup
│   │       ├── DownloadApp.tsx  # APK/iOS download (coming soon)
│   │       ├── AIChatbot.tsx    # Floating AI assistant (Groq)
│   │       └── Footer.tsx       # Footer with links
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── .env.example
│
├── mobile/                     # React Native Expo app
│   ├── app/
│   │   ├── _layout.tsx         # Root stack navigator
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx     # Bottom tab navigator
│   │   │   ├── index.tsx       # Dashboard screen
│   │   │   ├── inventory.tsx   # Inventory management
│   │   │   ├── scan.tsx        # Barcode/camera scanner
│   │   │   ├── meals.tsx       # Meal planning
│   │   │   └── profile.tsx     # User profile & settings
│   │   ├── camera-setup.tsx    # Camera setup modal
│   │   └── auto-order.tsx      # Auto-order modal
│   ├── package.json
│   └── app.json
│
├── .gitignore
└── README.md
```

---

## ✅ What's Been Built

### Website (Complete)
| Feature | Status | Description |
|---------|--------|-------------|
| **Landing Page** | ✅ Done | Full marketing site with 14 sections |
| **Interactive Dashboard** | ✅ Done | 4-tab demo: Overview, Analytics, Nutrition, AI Predictions |
| **AI Chatbot** | ✅ Done | Powered by Groq (Llama 3.3 70B) — fully personalized with kitchen context |
| **Kitchen Setup Wizard** | ✅ Done | 5-step setup with partner cameras, 3D placement guide, existing camera support |
| **Smart Auto-Order** | ✅ Done | Priority categories, multi-retailer price comparison, calendar integration |
| **APK Download Section** | ✅ Done | Coming Soon page for Android APK and iOS app |
| **Waitlist** | ✅ Done | Email signup with persona selection |
| **Investor Section** | ✅ Done | Market size, metrics, pitch for investors |
| **Pricing** | ✅ Done | 3-tier pricing (Free, Premium €9.99/mo, Family €14.99/mo) |
| **Responsive Design** | ✅ Done | Works on mobile, tablet, and desktop |
| **Dark Theme** | ✅ Done | Premium dark UI with green (#22c55e) accent |
| **Animations** | ✅ Done | Framer Motion throughout |
| **Deployment** | ✅ Done | Live on Vercel |

### Mobile App (Scaffolded)
| Feature | Status | Description |
|---------|--------|-------------|
| **Tab Navigation** | ✅ Done | 5 tabs: Dashboard, Inventory, Scan, Meals, Profile |
| **Dashboard Screen** | ✅ Done | Stats, expiring items, quick actions |
| **Inventory Screen** | ✅ Done | 10 items with location filters |
| **Scanner UI** | ✅ Done | Camera scanner interface |
| **Meal Planning** | ✅ Done | 7-day meal plan view |
| **Profile** | ✅ Done | Settings and preferences |
| **APK Build** | 🔜 Soon | EAS Build configured, APK pending |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ ([download](https://nodejs.org))
- **npm** or **yarn**
- **Git** ([download](https://git-scm.com))

### 1. Clone the Repository
```bash
git clone https://github.com/raj-2001-raj/Culina.git
cd Culina
```

### 2. Setup Website
```bash
cd website
npm install
```

#### Configure AI Chatbot (Optional but recommended)
1. Go to [console.groq.com](https://console.groq.com) and create a free account
2. Generate an API key
3. Create `.env.local` in the `website/` folder:
```bash
cp .env.example .env.local
# Then edit .env.local and paste your key:
# GROQ_API_KEY=gsk_your_actual_key_here
```

#### Run the Website
```bash
npm run dev
# Opens at http://localhost:3000
```

#### Build for Production
```bash
npm run build
npm start
```

### 3. Setup Mobile App (Optional)
```bash
cd mobile
npm install --ignore-scripts
```

#### Run Mobile (requires Expo CLI)
```bash
npx expo start
```

#### Build Android APK
```bash
npx eas build --platform android --profile preview
```

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Website Framework** | Next.js 14 (App Router) |
| **UI Library** | React 18 |
| **Styling** | Tailwind CSS 3.4 |
| **Animations** | Framer Motion 11 |
| **Icons** | Lucide React |
| **AI Model** | Groq Cloud — Llama 3.3 70B Versatile (free tier) |
| **Mobile** | React Native 0.74 + Expo SDK 51 |
| **Navigation** | Expo Router 3.5 |
| **Deployment** | Vercel |
| **Language** | TypeScript 5.4 |

---

## 🌿 Git Workflow

### Branching Strategy
```
main          ← production branch (deployed to Vercel)
├── dev       ← development branch (for testing)
├── feature/* ← feature branches
└── fix/*     ← bug fix branches
```

### How to Contribute
```bash
# 1. Create a new branch from main
git checkout main
git pull origin main
git checkout -b feature/your-feature-name

# 2. Make your changes and commit
git add .
git commit -m "feat: description of your changes"

# 3. Push and create a PR
git push origin feature/your-feature-name
# Then open a Pull Request on GitHub

# 4. After review, merge into main
git checkout main
git merge feature/your-feature-name
git push origin main
```

### Commit Convention
We use [Conventional Commits](https://conventionalcommits.org):
- `feat:` — New feature
- `fix:` — Bug fix
- `docs:` — Documentation
- `style:` — UI/styling changes
- `refactor:` — Code refactoring
- `chore:` — Build/tooling changes

---

## 🔑 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | Optional | Free API key from [console.groq.com](https://console.groq.com) for AI chatbot. Without it, chatbot runs in demo mode. |

---

## 📄 License

This project is proprietary. All rights reserved © 2026 Culina.

---

## 👥 Team

Built by the Culina team. For questions, reach out at hello@culina.com.
