# Shubham Haranale — Portfolio

A high-performance, production-ready portfolio built with **Next.js 14**, **Framer Motion**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Deploy to Vercel (5 minutes)

### Option 1: GitHub + Vercel (Recommended)

1. **Create a GitHub repository** and push this code:
```bash
cd shubham-portfolio
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shubham-portfolio.git
git push -u origin main
```

2. **Go to [vercel.com](https://vercel.com)** → New Project
3. **Import your GitHub repo**
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy** ✅

### Option 2: Vercel CLI

```bash
npm install -g vercel
cd shubham-portfolio
npm install
vercel --prod
```

## 🛠️ Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📦 Build

```bash
npm run build
npm start
```

## 🎨 Key Features

- ⚡ **Next.js 14** App Router
- 🎭 **Framer Motion** animations throughout
- 💻 **Laptop Mockup** with animated project building phases (Plan → Design → Build → Test → Deploy)
- 🔄 **Slot machine text** — cycling DevOps/Cloud/MLOps/Full-Stack roles
- 🎯 **Floating tech logos** in hero (AWS, K8s, Docker, React, etc.)
- 📅 **Calendly popup modal** for booking free discovery calls
- 🎠 **Marquee testimonials** (2 rows, opposite directions)
- 📊 **Count-up stats** on scroll
- 🔍 **Filterable projects** (All / AI+Full-Stack / DevOps / Full-Stack)
- 🖱️ **Custom cursor** with follower effect
- 🌈 **3-row skills marquee** with colorful tech logos
- 📱 **Fully responsive** — mobile, tablet, desktop

## 📁 Project Structure

```
shubham-portfolio/
├── app/
│   ├── globals.css        # All custom styles
│   ├── layout.tsx         # Root layout with fonts
│   └── page.tsx           # Main page composition
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LaptopMockup.tsx   # Animated laptop with phases
│   ├── FloatingTechLogos.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── CalendlyModal.tsx
│       └── CustomCursor.tsx
├── public/
│   └── resume.pdf         # ← ADD YOUR RESUME HERE
├── package.json
├── tailwind.config.ts
├── next.config.js
└── vercel.json
```

## 📸 Add Your Photo

To add your actual photo, replace the emoji placeholder in `AboutSection.tsx`:

```tsx
// In components/sections/AboutSection.tsx
// Replace the emoji div with:
<Image
  src="/photo.jpg"  // Add photo.jpg to /public folder
  alt="Shubham Haranale"
  fill
  className="object-cover object-top"
/>
```

## 📄 Add Your Resume

Place your resume PDF at: `public/resume.pdf`

## 🎨 Customize Colors

Edit the CSS variables in `app/globals.css`:

```css
:root {
  --royal: #2F6BFF;    /* Primary blue */
  --icy: #A9D6FF;      /* Accent light blue */
  --navy: #0F1E3A;     /* Dark navy */
}
```

## 🌐 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Scroll Detection**: react-intersection-observer
- **Count Animation**: react-countup
- **Hosting**: Vercel

## 📦 Dependencies

```json
{
  "next": "14.2.5",
  "react": "^18",
  "framer-motion": "^11.3.0",
  "lucide-react": "^0.400.0",
  "react-intersection-observer": "^9.13.0",
  "react-countup": "^6.5.3"
}
```
