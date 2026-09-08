# Dhairya Gohil | Personal Portfolio 🚀

A modern, responsive, and dynamic personal portfolio website built to showcase my web development projects, skills, experience, and timeline as a Computer Science graduate.

## 🌟 Live Demo
*(You can link your live website version here!)*

## 💡 Overview
This project is a complete and interactive showcase of my journey as a Software Developer. Built using **React 19** and **Vite**, it integrates clean, responsive UI layouts with engaging scroll animations leveraging **Framer Motion**. From project galleries with dynamic detail pages via **React Router DOM**, to a fully functional contact form powered by **Formspree**, to visually appealing details about my work experience and education — this portfolio acts as a digital resume. 

## ✨ Key Features
- **Modern Tech Stack**: Bootstrapped using Vite for near-instant execution and hot-module reloading. Uses React 19 capabilities.
- **Dynamic Routing**: Individual project detail pages dynamically render content, complete with deep link restoration back to the showcase section.
- **Interactive UI**: Leverages `framer-motion` for smooth reveal animations as you scroll down the page.
- **Functional Contact Form**: Direct message integration through `@formspree/react` with no custom backend email setups required.
- **Rich Iconography**: Beautiful scalable SVG icons seamlessly integrated using `lucide-react`.
- **Responsive Layout**: Designed with fluid CSS that natively scales, ensuring perfect presentation from mobile devices to ultrawide desktop monitors.
- **Single Page Application**: A fully client-side routing structure for the smoothest possible navigation experience.

## 🛠️ Technology Stack
- **Framework**: React.js (^19.2)
- **Tooling**: Vite
- **Routing**: React Router DOM (v7)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: Formspree React

## 📂 Architecture & Folder Structure
```text
📦 src
 ┣ 📂 assets       # Static assets, images, backgrounds
 ┣ 📂 components   # Reusable UI sections
 ┃ ┣ 📜 About.jsx
 ┃ ┣ 📜 BeyondCode.jsx
 ┃ ┣ 📜 Contact.jsx
 ┃ ┣ 📜 Education.jsx
 ┃ ┣ 📜 Experience.jsx
 ┃ ┣ 📜 Footer.jsx
 ┃ ┣ 📜 Hero.jsx
 ┃ ┣ 📜 Navbar.jsx
 ┃ ┣ 📜 Projects.jsx
 ┃ ┣ 📜 ScrollReveal.jsx  # Framer motion wrapper for animations
 ┃ ┗ 📜 Skills.jsx
 ┣ 📂 data         # Data configuration for dynamic content
 ┃ ┗ 📜 projects.js
 ┣ 📂 pages        # Independent routed pages
 ┃ ┗ 📜 ProjectDetails.jsx
 ┣ 📜 App.jsx      # Main layout structure & Route definitions
 ┣ 📜 index.css    # Global CSS definitions
 ┗ 📜 main.jsx     # Root rendering
```

## 🚀 Getting Started Locally

### Prerequisites
Make sure you have Node.js and NPM installed on your machine.

### Installation & Run

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```

2. Navigate into the project directory:
   ```bash
   cd portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173/` (or the port outlined in your terminal).

## 🔨 Building for Production
To generate a production-ready optimized build:
```bash
npm run build
```
This will compile assets into the `dist/` directory, which can be deployed to Vercel, Netlify, Render, or any static hosting service.

## 📝 Author
**Dhairya Gohil**
- Computer Science | Software Developer
- Python | SQL | AI | Machine Learning | Web Development
