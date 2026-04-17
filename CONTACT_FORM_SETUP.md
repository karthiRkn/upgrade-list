# Contact Form Setup - Web3Forms

The contact form uses **Web3Forms** - a free, simple service that sends form submissions directly to your email.

## Why Web3Forms?

- ✅ **No signup required** - Just get an access key
- ✅ **Free forever** - Unlimited submissions
- ✅ **No configuration** - Works immediately
- ✅ **Spam protection** - Built-in
- ✅ **Email notifications** - Instant delivery to techpecsor@gmail.com

## Setup Steps (2 minutes)

### 1. Get Your Access Key

1. Go to [https://web3forms.com/](https://web3forms.com/)
2. Enter your email: **techpecsor@gmail.com**
3. Click "Get Access Key"
4. Check your email for the access key (looks like: `abc123-def456-ghi789`)

### 2. Add Access Key to Project

**Option A: Using .env file (Recommended)**

1. Copy `.env.example` to `.env`:
```bash
copy .env.example .env
```

2. Open `.env` and add your access key:
```
VITE_WEB3FORMS_KEY=your_access_key_here
```

**Option B: Direct in code (Quick test)**

Open `src/components/ContactForm.jsx` and replace:
```javascript
const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY'
```

With:
```javascript
const accessKey = 'your_actual_access_key_here'
```

### 3. Test the Form

1. Run the development server:
```bash
npm run dev
```

2. Fill out the contact form
3. Click "Send Message"
4. Check **techpecsor@gmail.com** for the email
5. You should be redirected to the Thank You page

## Email Format

You'll receive emails with:
- **Subject:** New Contact Form: [Service] - [Name]
- **From:** noreply@web3forms.com
- **Reply-To:** Customer's email
- **Body:** All form details (name, email, phone, service, message, budget)

## Troubleshooting

**Form not sending?**
- Make sure you added the correct access key
- Check browser console for errors
- Verify you're connected to the internet

**Not receiving emails?**
- Check spam/junk folder
- Verify the access key is correct
- Make sure you used techpecsor@gmail.com to get the key

**Still having issues?**
- The form will show an error message
- Users can still contact you directly at techpecsor@gmail.com

## Alternative: Formspree

If you prefer Formspree instead:

1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up with techpecsor@gmail.com
3. Create a new form
4. Get your form endpoint (e.g., `https://formspree.io/f/abc123`)
5. Update the fetch URL in `ContactForm.jsx`

## No Configuration Needed

Unlike EmailJS, Web3Forms works immediately after getting your access key. No templates, no service IDs, no complex setup.

## Support

Web3Forms Documentation: [https://docs.web3forms.com/](https://docs.web3forms.com/)
