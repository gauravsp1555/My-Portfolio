# Gaurav Sapkar — Portfolio Website

A modern, high-performance personal portfolio web application built with **React 19**, **Vite 8**, **Three.js**, and **Vanilla CSS**. Features an interactive 3D WebGL galaxy starfield, dynamic dark/light theme switching, smooth scroll reveal animations, particle mouse ribbon trails, and seamless contact communication.

---

## 🌟 Key Features

- **3D WebGL Galaxy Starfield**: Custom Three.js particle system with 16,000 stars, orbital physics, camera parallax responsiveness, and seamless dark/light theme color adaptation.
- **Dynamic Theme Management**: Unified `ThemeContext` supporting dark and light themes, persistence in `localStorage`, and OS-level `prefers-color-scheme` detection.
- **Interactive Mouse Canvas Trail**: Neon gradient ribbon and particle spark effects with smart sleep throttling during idle states and automatic deactivation on touch devices.
- **Responsive Modular Architecture**: Clean separation between presentation components, domain data (`skills`, `experience`, `projects`, `contact`), hooks, and external services.
- **Resilient Service Layer**: Asynchronous contact submission with input validation, timeout protection, and user-friendly success/error notifications. Non-blocking CV download telemetry.
- **Accessible & SEO Optimized**: Semantic HTML5 tags, comprehensive Open Graph metadata, responsive mobile drawer navigation, and accessible keyboard focus states.
- **Automated Resume Generation**: Integrated `generate_pdf.js` script powered by `pdfkit` for generating an up-to-date resume PDF (`Gaurav_Sapkar_Resume.pdf`).

---

## 🏗️ Project Architecture

```text
My-Portfolio/
├── public/
│   ├── favicon.svg                  # Favicon asset
│   └── Gaurav_Sapkar_Resume.pdf     # Downloadable resume
├── src/
│   ├── assets/                      # Optimized image assets & company logos
│   │   ├── gaurav.webp
│   │   ├── qspider.jpg
│   │   ├── sure.jpg
│   │   ├── todo.png
│   │   ├── resume.png
│   │   └── news.png
│   ├── components/
│   │   ├── common/                  # Reusable UI widgets
│   │   │   └── RevealCard.jsx       # IntersectionObserver scroll-reveal card
│   │   ├── layout/
│   │   │   ├── NavBar.jsx           # Accessible navigation bar & theme toggle
│   │   │   └── NavBar.css           # Navigation specific styling
│   │   └── sections/
│   │       ├── Home.jsx             # Hero section with animated avatar
│   │       ├── About.jsx            # About & categorized technical skills
│   │       ├── Experience.jsx       # Interactive work & internship timeline
│   │       ├── Projects.jsx         # Featured technical projects showcase
│   │       ├── Contact.jsx          # Contact channels & validated form
│   │       ├── MouseTrail.jsx       # Neon canvas particle ribbon
│   │       └── WebGLBackground.jsx  # Three.js 3D galaxy starfield
│   ├── config/
│   │   └── portfolio.config.js      # Central metadata, endpoints & social links
│   ├── context/
│   │   └── ThemeContext.jsx         # Unified theme store & DOM class management
│   ├── data/                        # Strongly-typed domain data
│   │   ├── contact.data.js
│   │   ├── experience.data.js
│   │   ├── projects.data.js
│   │   └── skills.data.js
│   ├── hooks/                       # Custom reusable React hooks
│   │   ├── useIntersectionObserver.js
│   │   ├── useScroll.js
│   │   └── useTheme.js
│   ├── services/                    # API clients and validation logic
│   │   ├── analyticsService.js      # CV download event telemetry
│   │   └── contactService.js        # Form validation and FormSubmit API client
│   ├── App.jsx                      # Root application layout
│   ├── index.css                    # Consolidated design system & token variables
│   └── main.jsx                     # Application entry point
├── eslint.config.js                 # ESLint flat configuration
├── generate_pdf.js                  # PDFKit resume generator script
├── index.html                       # HTML5 template with SEO & OpenGraph tags
├── package.json                     # Dependency manifests and scripts
└── vite.config.js                   # Vite bundler configuration with @ alias
```

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19, JavaScript (ESNext), HTML5 Semantic Elements
- **Styling**: Vanilla CSS3 with CSS Variables, Flexbox, Grid, Backdrop Filters, Keyframe Animations
- **3D Graphics & Canvas**: Three.js (r185), HTML5 Canvas 2D Context
- **Icons**: Lucide React
- **Build & Development**: Vite 8, Rollup
- **Document Generation**: PDFKit (Node.js)
- **Deployment**: GitHub Pages (`gh-pages`)

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- `npm` or `pnpm`

### Installation
```bash
# Clone the repository
git clone https://github.com/gauravsp1555/My-Portfolio.git

# Navigate into project directory
cd My-Portfolio

# Install dependencies
npm install
```

### Running Locally
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### Building for Production
```bash
npm run build
```

### Generating the PDF Resume
```bash
npm run build:resume
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
