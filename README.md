# Upgrade — Design & Development Portfolio

A modern, dark-themed portfolio website for Karthick Nagaraj, a UI/UX Designer & Web Developer based in Bangalore, India.

## About

Karthick Nagaraj is a UI/UX, Web, and Graphic Designer specializing in:
- Mobile App Design (iOS & Android)
- Web Design (Landing Pages, Dashboards)
- Logo & Brand Identity Design
- Poster & Social Media Graphics

**Company:** Inck Technologies  
**Location:** Bangalore, India  
**Email:** techpecsor@gmail.com  
**Behance:** [behance.net/karthicknagaraj](https://behance.net/karthicknagaraj)  
**Website:** [www.incktechnologies.com](https://www.incktechnologies.com)

## Features

- 🎨 Dark, modern aesthetic with bold colors
- 📱 Fully responsive design
- ⚡ Built with React + Vite
- 🎭 Smooth animations with Framer Motion
- 🎯 Single-page application with smooth scrolling
- 💅 Styled with Tailwind CSS
- 📧 Working contact form with EmailJS

## Services Offered

1. UI/UX Design
2. Web Design
3. Logo Design
4. Poster Design
5. Graphic Design

## Portfolio Highlights

- Tinyvers — Baby Activity Kit Website
- Searching for Stay — Real Estate App UI
- Stay Coffee Break — Coffee App UI
- Best Business Loan App — Fintech UI
- Diwali Lamp Store — E-Commerce App
- Techpecsor & Mamy Studio — Logo Designs
- Various Web & Poster Designs

## Getting Started

### Installation

```bash
npm install
```

### Configure Contact Form (Required - 2 minutes)

The form sends to **techpecsor@gmail.com**. To activate:

1. Go to [https://web3forms.com/](https://web3forms.com/)
2. Enter **techpecsor@gmail.com** and get your access key
3. Open `.env` file and add your access key
4. Restart the dev server

See **START_HERE.md** for step-by-step instructions.

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the website.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ServiceCard.jsx
│   └── ProjectCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Privacy.jsx
│   └── ThankYou.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

### Update EmailJS Configuration

The contact form sends to **techpecsor@gmail.com**. To activate:

1. Follow steps in **EMAILJS_SETUP.md**
2. Create `.env` file from `.env.example`
3. Add your EmailJS credentials

### Add Portfolio Images

Replace placeholder portfolio items in `src/pages/Home.jsx` with real project screenshots from Behance.

### Brand Colors

Colors are defined in `tailwind.config.js`:
- Primary: #FF4D1C (Orange-Red)
- Secondary: #1C6FFF (Blue)
- Background: #0A0A0A (Near Black)
- Text: #F5F2EC (Off White)

## Contact

📧 **Email:** techpecsor@gmail.com  
📍 **Location:** Bangalore, India  
🌐 **Behance:** [behance.net/karthicknagaraj](https://behance.net/karthicknagaraj)  
💼 **Company:** Inck Technologies - [www.incktechnologies.com](https://www.incktechnologies.com)

## To-Do Before Launch

- [x] Contact form configured to techpecsor@gmail.com
- [ ] Set up EmailJS account (see EMAILJS_SETUP.md)
- [ ] Add EmailJS credentials to .env file
- [ ] Add real portfolio screenshots from Behance
- [ ] Test contact form submission
- [ ] Test on mobile devices
- [ ] Optimize images (use WebP format)
- [ ] Add Google Analytics (optional)
- [ ] Submit sitemap to Google Search Console

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- React Icons

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Vercel will automatically detect the build settings
6. Click "Deploy"

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site"
4. Import from Git
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click "Deploy"

## License

© 2025 Upgrade. All rights reserved.
