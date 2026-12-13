````markdown
#  CocoaX

An artisan dark chocolate storefront featuring seven single-origin couture bars, interactive tasting notes, and an express shopping bag experience.

---

## 📌 Overview

**CocoaX** is a modern luxury dark chocolate e-commerce storefront designed with **Stitch AI**, built using **Gemini AI Studio**, and hosted on **GitHub Pages**.

- **What it solves:** Turns a static concept into an interactive, responsive digital storefront where visitors can explore single-origin chocolate bars, inspect flavor profiles, and simulate checkout.
- **Why I built it:** To explore a rapid AI-assisted design-to-deployment workflow—going from a Stitch AI UI prototype to a production React + TypeScript app deployed automatically via GitHub Actions.
- **Who it's for:** Chocolate enthusiasts, e-commerce UI/UX learners, and developers looking at AI-assisted frontend workflows.

---

## ✨ Features

- **Hero Collector's Showcase:** Highlights *The Royal Variety Vault (7 Bars)* with quick add-to-bag functionality and an animated marquee banner.
- **Category Filtering:** Browse all 7 single-origin bars or filter by *Classic Dark*, *Extra-Dark*, *Sea Salt*, *Orange-Infused*, *Almond Dark*, *Chilli*, and *Sugar-Free*.
- **Tasting Notes Modal:** View cacao percentage, origin, weight, finish, and flavor notes for each bar with quantity selection.
- **Interactive Shopping Bag Drawer:** Slide-over cart with quantity controls, a live complimentary shipping progress tracker (\$40 threshold), and a simulated checkout & order confirmation flow.

---

## 🛠️ Tech Stack

- **Language:** TypeScript
- **Framework:** React 19, Vite 8
- **Styling:** Tailwind CSS v4
- **Tools & Libraries:** Lucide React, Motion, Stitch AI, Gemini AI Studio
- **Deployment:** GitHub Pages (via GitHub Actions)
---

## 🏗️ Project Structure

```text
CocoaX/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment workflow
├── design/
│   ├── CocoaX___Dark_Chocolate_Storefront.html   # Original Stitch AI design
│   └── prompt.txt              # Prompt used to generate the app
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── MarqueeBanner.tsx
│   │   ├── ProductDetailModal.tsx
│   │   ├── ProductShowcase.tsx
│   │   ├── SafeImage.tsx
│   │   ├── ShoppingBagDrawer.tsx
│   │   └── WhySection.tsx
│   ├── data/
│   │   └── catalog.ts          # Product catalog & category definitions
│   ├── App.tsx
│   ├── index.css               # Tailwind CSS v4 theme tokens & styles
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ Installation & Setup

### Prerequisites

- **Node.js** (v22 or higher recommended)
- **npm**

### Clone the Repository

```bash
git clone https://github.com/shamininayagam/CocoaX.git
cd CocoaX
```

### Install Dependencies

```bash
npm install --legacy-peer-deps
```

### Run the Project

```bash
npm run dev
```

The app will start locally at `http://localhost:3000`.

To create a production build:

```bash
npm run build
```

---

## 💻 Usage

1. **Explore the Storefront:** Start at the hero section to add *The Royal Variety Vault* directly to your bag, or scroll down to the product showcase.
2. **Filter Bars:** Use the category pills (*All Bars*, *Classic Dark*, *Extra-Dark*, *Sea Salt*, etc.) to narrow down the 7 couture editions.
3. **Inspect Tasting Notes:** Click any bar card to open the detail modal with its cacao percentage, origin, weight, finish, and tasting notes.
4. **Manage Your Bag & Checkout:** Open the shopping bag drawer from the header to adjust item quantities, track free-shipping progress, and complete the simulated checkout form.

---

## 📚 What I Learned

- **Design-to-Code Workflow:** Translating a static Stitch AI HTML/CSS prototype into modular, reusable React + TypeScript components using Gemini AI Studio.
- **Custom Theming with Tailwind CSS v4:** Defining brand color tokens, typography (`Syne`, `Montserrat`, `Space Mono`), and layout spacing directly in `@theme`.
- **GitHub Pages Deployment with Vite:** Configuring `base: '/CocoaX/'` in `vite.config.ts` and automating builds with GitHub Actions so static assets and routes resolve properly on GitHub Pages.
````
