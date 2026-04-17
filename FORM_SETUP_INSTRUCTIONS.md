# 🚀 Contact Form Setup - EASY METHOD

## The Problem
The contact form needs an access key to send emails to techpecsor@gmail.com.

## The Solution (Takes 2 Minutes)

### Step 1: Get Your Free Access Key

1. Open your browser and go to: **https://web3forms.com/**
2. You'll see a box that says "Enter your email"
3. Type: **techpecsor@gmail.com**
4. Click the **"Get Access Key"** button
5. Check your email inbox (techpecsor@gmail.com)
6. Copy the access key from the email (it looks like: `a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6`)

### Step 2: Add the Key to Your Project

1. Open the `.env` file in your project root
2. Replace `YOUR_ACCESS_KEY` with the key you copied
3. Save the file

**Example:**
```
VITE_WEB3FORMS_KEY=a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6
```

### Step 3: Restart the Development Server

1. Stop the current server (Ctrl+C in terminal)
2. Start it again:
```bash
npm run dev
```

### Step 4: Test the Form

1. Go to http://localhost:5173
2. Scroll to the contact form
3. Fill it out and click "Send Message"
4. Check techpecsor@gmail.com - you should receive the email!

## That's It!

The form will now send all submissions directly to techpecsor@gmail.com.

## What You'll Receive

Each form submission will arrive as an email with:
- Customer's name
- Customer's email (you can reply directly)
- Phone number
- Service they're interested in
- Project description
- Budget range

## Benefits of Web3Forms

- ✅ Free forever
- ✅ No signup or account needed
- ✅ Unlimited submissions
- ✅ Spam protection included
- ✅ Works immediately
- ✅ No complex configuration

## Need Help?

If you have any issues:
1. Make sure the access key is correct
2. Check that .env file is in the project root
3. Restart the dev server after adding the key
4. Check browser console for errors

Contact: Web3Forms support at https://web3forms.com/
