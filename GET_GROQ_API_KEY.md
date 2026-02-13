# Get Your Free Groq API Key 🚀

Groq is 100% FREE and super fast! Follow these steps:

## Step 1: Sign Up for Groq

1. Go to: https://console.groq.com/
2. Click "Sign Up" or "Get Started"
3. Sign up with:
   - Google account (easiest)
   - GitHub account
   - Or email

## Step 2: Get Your API Key

1. After signing in, you'll be on the dashboard
2. Click on "API Keys" in the left sidebar
3. Click "Create API Key"
4. Give it a name (e.g., "ReviseAI")
5. Click "Create"
6. **COPY THE KEY** - it starts with `gsk_...`

## Step 3: Add Key to Your Project

1. Open `backend/.env` file
2. Replace the content with:
```
GROQ_API_KEY=gsk_your_key_here
```
3. Save the file

## Step 4: Install Groq Package

Run in terminal:
```bash
cd backend
python -m pip install groq
```

## Step 5: Restart Backend

Stop the current backend (Ctrl+C) and restart:
```bash
python app.py
```

## Why Groq?

✅ **100% FREE** - No credit card required
✅ **Super Fast** - Faster than OpenAI
✅ **High Quality** - Uses Llama 3.3 70B model
✅ **Generous Limits** - 30 requests/minute free tier
✅ **No Quota Issues** - Won't run out like OpenAI

## Groq Free Tier Limits

- **Requests:** 30 per minute
- **Tokens:** 6,000 per minute
- **Daily:** 14,400 requests per day
- **Cost:** $0 (completely free!)

## Models Available

Your app will use: `llama-3.3-70b-versatile`
- Fast responses
- Great for educational content
- Perfect for quiz generation

## Troubleshooting

### If you get "API Key not found":
1. Check `.env` file has `GROQ_API_KEY=gsk_...`
2. Make sure there are no spaces around the `=`
3. Restart the backend server

### If you get rate limit errors:
- Wait 1 minute
- Groq free tier: 30 requests/minute
- More than enough for testing!

## Example .env File

```
GROQ_API_KEY=gsk_1234567890abcdefghijklmnopqrstuvwxyz
```

That's it! Once you add your Groq API key, your app will work perfectly! 🎉
