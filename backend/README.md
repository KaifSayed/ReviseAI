# ReviseAI Backend

Simple Flask backend that generates quiz questions from PDF files using Groq AI (FREE!).

## Features
- PDF text extraction
- AI-powered quiz generation (using Groq - 100% FREE)
- Summary, notes, and keywords generation
- Multiple difficulty levels (easy, medium, hard)

## Setup

1. **Get Free Groq API Key:**
   - Go to: https://console.groq.com/
   - Sign up (free, no credit card needed)
   - Create API key (starts with `gsk_...`)
   - See `GET_GROQ_API_KEY.md` for detailed steps

2. **Install dependencies:**
```bash
python -m pip install -r requirements.txt
```

3. **Set your Groq API key in `.env`:**
```
GROQ_API_KEY=gsk_your_key_here
```

4. **Run the server:**
```bash
python app.py
```

Server runs on: http://localhost:5000

## Why Groq?

✅ **100% FREE** - No credit card required
✅ **Super Fast** - Faster than OpenAI
✅ **High Quality** - Uses Llama 3.3 70B
✅ **No Quota Issues** - 30 requests/minute free

## API Endpoints

### POST /api/upload
Upload PDF and generate all content
- Body: FormData with 'pdf' file
- Returns: summary, quiz, notes, keywords

### POST /api/generate-quiz
Generate quiz with specific difficulty
- Body: JSON with 'text' and 'difficulty'
- Returns: quiz questions

### GET /api/health
Check server status
