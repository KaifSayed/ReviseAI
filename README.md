# ReviseAI - AI-Powered Study Assistant

Transform your PDFs into comprehensive study materials with AI-powered summaries, quizzes, and notes.

## Features

- 📄 PDF Upload & Text Extraction
- 🤖 AI-Powered Summary Generation
- ❓ Quiz Generation (Easy, Medium, Hard)
- 📝 Study Notes Creation
- 🔑 Keyword Extraction
- ⏱️ Focus Timer (Pomodoro)
- 💾 Download Study Materials
- 📊 Reading Time Calculation

## Tech Stack

**Frontend:**
- React 19
- Vite
- Material-UI Icons

**Backend:**
- Python Flask
- PyPDF2 (PDF extraction)
- Google Gemini AI (free tier)

## Quick Start

### 1. Install Python
Download from: https://www.python.org/downloads/
✅ Check "Add Python to PATH"

### 2. Setup Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
```

### 3. Configure API Key
Get free Gemini API key: https://makersuite.google.com/app/apikey

Edit `backend/.env`:
```
GEMINI_API_KEY=your-api-key-here
```

### 4. Start Backend
```bash
python app.py
```
Backend runs on: http://localhost:5000

### 5. Start Frontend
```bash
npm install
npm run dev
```
Frontend runs on: http://localhost:5174

## Usage

1. Open http://localhost:5174
2. Upload a PDF file
3. Get AI-generated summary, quiz, and notes
4. Download study materials
5. Use focus timer for studying

## Project Structure

```
ReviseAI/
├── backend/
│   ├── app.py              # Flask server
│   ├── requirements.txt    # Python dependencies
│   └── .env               # API key
├── src/
│   ├── components/        # React components
│   ├── services/          # API integration
│   └── utils/            # Download utilities
└── package.json          # Frontend dependencies
```

## Documentation

- `INSTALLATION_GUIDE.md` - Complete setup instructions
- `TEST_CHECKLIST.md` - Testing guide
- `backend/PYTHON_SETUP.md` - Backend setup details

## API Endpoints

- `POST /api/upload` - Upload and process PDF
- `POST /api/generate-quiz` - Generate quiz questions
- `GET /api/health` - Health check

## License

MIT
