from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
import io
import os
from dotenv import load_dotenv
from groq import Groq

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Groq (Free API)
GROQ_API_KEY = os.getenv('GROQ_API_KEY')
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY not found. Please set it in .env file")

client = Groq(api_key=GROQ_API_KEY)
MODEL_NAME = "llama-3.3-70b-versatile"  # Fast and free!

print(f"✅ Groq API Key loaded")
print(f"✅ Using model: {MODEL_NAME}")


def extract_text_from_pdf(pdf_file):
    """Extract text from PDF file"""
    try:
        pdf_reader = PyPDF2.PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    except Exception as e:
        raise Exception(f"Failed to extract text from PDF: {str(e)}")


def generate_content_from_text(text, difficulty='medium'):
    """Generate summary, quiz, notes, and keywords using Groq (Free!)"""
    try:
        print(f"  → Generating content with difficulty: {difficulty}...")
        
        prompt = f"""Analyze this document and generate study materials in JSON format.

DOCUMENT:
{text[:7000]}

Generate:
1. SUMMARY (200-300 words) - main topic, key points, conclusions
2. QUIZ (5 multiple-choice questions) - difficulty: {difficulty}
   - Questions based on ACTUAL content from document
   - 4 options per question
   - correctAnswer is index 0-3
3. NOTES (comprehensive study notes with sections)
4. KEYWORDS (6-8 key terms from document)

Return ONLY valid JSON:
{{
    "summary": "detailed summary...",
    "keywords": ["term1", "term2", "term3", "term4", "term5", "term6"],
    "quiz": [
        {{
            "question": "question text?",
            "options": ["A", "B", "C", "D"],
            "correctAnswer": 0,
            "difficulty": "{difficulty}"
        }}
    ],
    "notes": "comprehensive notes with sections..."
}}"""
        
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {"role": "system", "content": "You are an expert educational content creator. Always respond with valid JSON only."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            response_format={"type": "json_object"}
        )
        
        import json
        data = json.loads(response.choices[0].message.content)
        
        # Validate quiz
        if 'quiz' in data and isinstance(data['quiz'], list):
            validated_quiz = []
            for q in data['quiz']:
                if all(k in q for k in ['question', 'options', 'correctAnswer']):
                    if isinstance(q['options'], list) and len(q['options']) == 4:
                        correct_ans = q['correctAnswer']
                        if isinstance(correct_ans, str):
                            correct_ans = int(correct_ans)
                        if correct_ans in [0, 1, 2, 3]:
                            q['correctAnswer'] = correct_ans
                            validated_quiz.append(q)
            data['quiz'] = validated_quiz
        
        print(f"  ✓ Content generated successfully!")
        return data
        
    except Exception as e:
        print(f"  ✗ Error: {str(e)}")
        raise Exception(f"Failed to generate content: {str(e)}")


@app.route('/')
def home():
    return jsonify({"message": "ReviseAI Backend API", "status": "running"})


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})


@app.route('/api/upload', methods=['POST'])
def upload_pdf():
    """Upload PDF and generate all content"""
    try:
        if 'pdf' not in request.files:
            return jsonify({"error": "No PDF file uploaded"}), 400
        
        pdf_file = request.files['pdf']
        
        if pdf_file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        print(f"📄 Processing: {pdf_file.filename}")
        
        # Extract text
        text = extract_text_from_pdf(io.BytesIO(pdf_file.read()))
        
        if not text or len(text) < 50:
            return jsonify({"error": "PDF is empty or unreadable"}), 400
        
        print(f"✅ Extracted {len(text)} characters")
        
        # Calculate stats
        word_count = len(text.split())
        reading_time = max(1, word_count // 200)
        
        # Generate content
        difficulty = request.form.get('difficulty', 'medium')
        content = generate_content_from_text(text, difficulty)
        
        return jsonify({
            "success": True,
            "data": {
                "filename": pdf_file.filename,
                "wordCount": word_count,
                "readingTime": reading_time,
                "summary": content.get('summary', ''),
                "keywords": content.get('keywords', []),
                "quiz": content.get('quiz', []),
                "notes": content.get('notes', '')
            }
        })
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        return jsonify({"error": str(e)}), 500


@app.route('/api/generate-quiz', methods=['POST'])
def generate_quiz():
    """Generate quiz with different difficulty"""
    try:
        data = request.get_json()
        text = data.get('text', '')
        difficulty = data.get('difficulty', 'medium')
        
        if not text:
            return jsonify({"error": "Text is required"}), 400
        
        content = generate_content_from_text(text, difficulty)
        
        return jsonify({
            "success": True,
            "quiz": content.get('quiz', [])
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
