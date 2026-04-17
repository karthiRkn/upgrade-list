# Setup Guide for Upgrade Website

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open browser to `http://localhost:5173`

## What's Been Upgraded

The website has been completely transformed from a generic IT consulting site to a design & development agency with:

### Design Changes
- Dark theme (#0A0A0A background)
- New brand colors (Orange-Red #FF4D1C primary, Blue #1C6FFF secondary)
- Custom fonts (Clash Display for headings, DM Sans for body)
- Modern card designs with borders instead of shadows
- Smooth scroll navigation

### Content Changes
- New hero message: "We Build Digital That Grows."
- 5 services: Static/Dynamic/React websites, Poster design, Logo design
- Why Choose Us section with 8 benefits
- 5-step process section
- Portfolio showcase section
- Pricing section with 6 packages
- Contact form with all required fields
- New footer design

### Structure Changes
- Single-page layout with anchor navigation
- Removed separate pages (Services, About, Portfolio, Careers, Contact)
- Added Privacy Policy page
- Added Thank You page for form submissions

## Next Steps

### 1. Update Contact Information
In `src/pages/Home.jsx`, replace:
- `hello@upgrade.agency` with your real email
- `+91 XXXXXXXXXX` with your real WhatsApp number

### 2. Add Real Portfolio Images
Replace the placeholder portfolio items in `src/pages/Home.jsx` with actual project data and images.

### 3. Set Up Contact Form

The contact form is configured to send emails to **techpecsor@gmail.com** using EmailJS.

**Follow these steps:**

1. Create a free account at [EmailJS.com](https://www.emailjs.com/)
2. Add Gmail service and connect techpecsor@gmail.com
3. Create an email template (see EMAILJS_SETUP.md for template)
4. Get your Service ID, Template ID, and Public Key
5. Create a `.env` file (copy from `.env.example`)
6. Add your EmailJS credentials to `.env`

See **EMAILJS_SETUP.md** for detailed step-by-step instructions.

### 4. Add Analytics
Add Google Analytics or similar tracking to monitor visitors.

### 5. Deploy
Deploy to Vercel or Netlify (see README.md for instructions).

## Troubleshooting

If you see styling issues, make sure:
1. Tailwind CSS is properly configured
2. Fonts are loading from Google Fonts
3. Browser cache is cleared

## Support

For questions or issues, refer to the upgrade.md specification document.
