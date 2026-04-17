# Quick Start Guide

## 1. Install Dependencies
```bash
npm install
```

## 2. Configure Contact Form (Required)

The contact form sends emails to **techpecsor@gmail.com** using Web3Forms.

**Quick Setup (2 minutes):**
1. Go to [Web3Forms.com](https://web3forms.com/)
2. Enter **techpecsor@gmail.com** and click "Get Access Key"
3. Check your email for the access key
4. Copy `.env.example` to `.env`
5. Add your access key to `.env`

See **CONTACT_FORM_SETUP.md** for detailed instructions.

## 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 4. Test the Contact Form

1. Fill out the form on the homepage
2. Click "Send Message"
3. Check techpecsor@gmail.com for the email
4. You should be redirected to the Thank You page

## 5. Customize Content

### Update Contact Info
Edit `src/pages/Home.jsx`:
- Line with email: Change to your email
- Line with WhatsApp: Add your WhatsApp number

### Add Portfolio Images
In `src/pages/Home.jsx`, update the `portfolio` array with real project data and images.

## 6. Build for Production
```bash
npm run build
```

## 7. Deploy

**Vercel (Recommended):**
```bash
npm install -g vercel
vercel
```

**Netlify:**
- Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

## Need Help?

- EmailJS setup: See EMAILJS_SETUP.md
- Full setup guide: See SETUP.md
- Project overview: See README.md
