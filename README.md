# Gun Hill Fence Co.

A modern, responsive, high-performance website for **Gun Hill Fence Co.**, the premier fence contractor serving the Tri-State area (Bronx, Brooklyn, Manhattan, Queens, & Westchester County) since 1959.

## 🚀 Overview

This repository contains the front-end codebase for the Gun Hill Fence Co. website. It was completely overhauled focusing on a premium user experience, integrating an elegant design heavily utilizing modern web development standards.

### Features

- **Modern & Responsive Design**: Seamlessly adapts from mobile devices to large desktop monitors.
- **Dynamic UI Components**: Includes sticky navigation with a dedicated responsive mobile drawer, and interactive hover effects.
- **Optimized Performance**: Built on top of Next.js App Router providing lightning-fast static generation and server-side rendering advantages.
- **Custom Theming**: Features a tailor-made color palette (Orange, Olive Green, Sage) matching the refined corporate identity.
- **SEO Ready**: Semantic HTML execution and optimized metadata for search engines.

---

## 🛠️ Technologies Used

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

---

## 📁 Project Structure

- `app/` - The core Next.js App Router containing pages and global layouts.
  - `page.tsx` - Main landing page (Hero, Reviews, Services Teasers, Process).
  - `about/` - About Us page.
  - `services/` - Services & Materials catalog.
  - `contact/` - Contact details and Lead Generation form.
  - `globals.css` - Global CSS variables & Tailwind configurations.
- `components/` - Reusable React components.
  - `Navbar.tsx` - The responsive header and navigation menu.
  - `Footer.tsx` - The global footer.
- `public/` - Static assets, images, and SVG icons.

---

## 🏗️ Getting Started

To run this project locally, follow these steps:

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mohamedarshad-code/gunhillfence.git
   ```

2. Navigate to the project directory:

   ```bash
   cd gunhillfence
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

To test the production build locally:

```bash
npm run start
```

---

## 📝 License

Copyright © Gun Hill Fence Co Inc. All rights reserved.
