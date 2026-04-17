# EmailJS Setup Guide

The contact form is configured to send emails to **techpecsor@gmail.com** using EmailJS.

## Setup Steps

### 1. Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

### 2. Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose **Gmail** (since you're using Gmail)
4. Connect your Gmail account (techpecsor@gmail.com)
5. Note the **Service ID** (e.g., `service_abc123`)

### 3. Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template:

**Template Name:** `template_upgrade`

**Subject:** New Contact Form Submission from {{from_name}}

**Content:**
```
New contact form submission from Upgrade website:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Service: {{service}}
Budget: {{budget}}

Message:
{{message}}

---
This email was sent from the Upgrade website contact form.
```

4. Note the **Template ID** (e.g., `template_xyz789`)

### 4. Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `abcDEF123xyz`)

### 5. Update the Code

Open `src/components/ContactForm.jsx` and replace these values:

```javascript
const serviceId = 'service_upgrade'  // Replace with your Service ID
const templateId = 'template_upgrade'  // Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY'  // Replace with your Public Key
```

### 6. Test the Form

1. Run `npm run dev`
2. Fill out the contact form
3. Submit and check techpecsor@gmail.com for the email
4. You should be redirected to the Thank You page

## Alternative: Use Environment Variables (Recommended)

For better security, use environment variables:

1. Create `.env` file in the root:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

2. Update `src/components/ContactForm.jsx`:
```javascript
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
```

3. Add `.env` to `.gitignore` (already done)

## Troubleshooting

**Form not sending?**
- Check browser console for errors
- Verify Service ID, Template ID, and Public Key are correct
- Make sure Gmail service is connected in EmailJS dashboard
- Check EmailJS dashboard for failed requests

**Not receiving emails?**
- Check spam folder
- Verify template variables match the form field names
- Test with EmailJS dashboard's "Test" feature

## Free Tier Limits

- 200 emails per month
- Upgrade to paid plan for more emails if needed

## Support

EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
