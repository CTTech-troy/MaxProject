# Symptom Screening System

A web-based medical pre-screening platform that uses conversational AI to help users assess their symptoms before consulting a healthcare professional. The system guides users through a natural conversation, analyzes their symptoms, and provides urgency-based recommendations.

## What Problem Does It Solve?

- **Delayed Healthcare Access**: Helps users understand symptom severity without waiting for doctor appointments
- **Symptom Confusion**: Provides structured analysis of complex symptom patterns
- **Triage Optimization**: Routes users to appropriate care levels (self-care, doctor visit, urgent care, emergency)
- **Information Gap**: Offers medical guidance in multiple languages for diverse populations

## Who Is It For?

- Individual patients seeking pre-screening guidance
- Healthcare systems needing triage support
- Telemedicine platforms requiring initial assessment tools
- Development teams integrating symptom analysis into larger applications

---

## Key Features

### Core Functionality
- **Doctor-Style Chat Interface** - Conversational symptom collection mimicking doctor-patient interaction
- **Natural Language Input** - Users describe symptoms in their own words
- **Intelligent Follow-up Questions** - Context-aware questioning based on symptoms provided
- **Symptom Analysis** - Extracts and categorizes symptoms from conversational text
- **Urgency Scoring System** - 0-100 scale with recommendations (self-care → emergency)
- **Emergency Detection** - Red-flag identification for immediate medical attention

### User Experience
- **Voice Input Support** - Record and transcribe symptoms (with speech-to-text integration)
- **Responsive Chat UI** - Works on desktop, tablet, and mobile
- **Session-Based Memory** - Maintains conversation history and user context
- **Multi-Language Support** - English, Yoruba, Hausa, Igbo

### Technical Features
- **Firebase Integration** - Persistent user data and session storage
- **OpenRouter AI** - LLM-powered conversation and symptom reasoning
- **Real-Time Streaming** - Smooth chat experience with typing indicators
- **CORS Support** - Secure cross-origin access for frontend

---

## How It Works

### 1. User Interaction
User enters symptoms via text or voice recording in the chat interface. The system preserves natural language to avoid miscommunication.

### 2. Conversation Flow
The system collects key information through guided questions:
- **Profile Data**: Name, age, blood type, last doctor visit
- **Primary Symptoms**: What is bothering you most?
- **Associated Symptoms**: Any other symptoms?
- **Duration**: How long have you had these?
- **Severity**: How severe is it?

### 3. Symptom Processing

The backend processes user input:

1. **Natural Language Analysis** (OpenRouter AI)
   - Understands casual language, dialect, slang
   - Extracts medical concepts from informal descriptions

2. **Symptom Extraction**
   - Identifies specific symptoms mentioned
   - Maps them to medical categories
   - Tracks symptom relationships

3. **Context Maintenance**
   - Remembers all previous messages
   - Identifies symptom patterns
   - Tracks severity progression

### 4. Follow-up Questions
The system asks targeted questions based on:
- Symptom type (fever → ask about chills, headache)
- Red flag potential (chest pain → breathing, sweating)
- Duration and severity patterns
- Previously unanswered questions

### 5. Analysis Engine

Evaluates multiple dimensions:

| Dimension | Evaluation |
|-----------|-----------|
| **Symptom Type** | Category (respiratory, cardiac, gastrointestinal, etc.) |
| **Severity** | Mild, moderate, severe based on description |
| **Duration** | Today, few days, week+, chronic |
| **Risk Indicators** | Red flags, comorbidities, age factors |
| **Symptom Patterns** | Cluster analysis (fever + headache + cough) |

### 6. Output Generation

System produces:

```
{
  "summary": "Symptoms description",
  "urgencyScore": 45,
  "urgencyLevel": "See doctor soon",
  "recommendation": "Schedule appointment within 2-3 days",
  "possibleConcern": "Upper respiratory infection",
  "emergency": false,
  "emergencyNumber": null,
  "reasoning": "..."
}
```

---

## System Architecture

### Overview

```
┌─────────────────────────────────────────────────────────┐
│         Frontend (React + TypeScript)                   │
│  - Chat UI, Voice Controls, Session Management          │
│  - Deployed: Netlify                                    │
└────────────────┬────────────────────────────────────────┘
                 │ HTTPS/JSON
                 │ API Calls
┌────────────────▼────────────────────────────────────────┐
│      Backend (Node.js + Express)                        │
│  - Session Management, Message Processing               │
│  - Deployed: Render.com                                 │
│                                                         │
│  ├─ Routes: Screening, Language                         │
│  ├─ Services: OpenRouter, OpenMed, Screening Logic      │
│  ├─ Data: Symptoms, Red Flags, Translations             │
│  └─ Storage: Firebase (User data, Sessions)             │
└────────────────┬────────────────────────────────────────┘
                 │
    ┌────────────┴─────────────┐
    │                          │
┌───▼──────────────┐  ┌────────▼──────────┐
│   OpenRouter AI  │  │    Firebase       │
│  (Conversation)  │  │  (Data Storage)   │
└──────────────────┘  └───────────────────┘
```

### Data Flow

1. **User Message** → Frontend chat input
2. **API Call** → POST `/api/screening/message`
3. **Processing** → OpenRouter analyzes context, generates response
4. **Response** → Returned with urgency score, next question
5. **Storage** → Session data saved to Firebase
6. **Display** → Chat UI updates with doctor response

---

## Folder Structure

### Backend

```
backend/
├── src/
│   ├── app.js                          # Express app setup & middleware
│   ├── server.js                       # Server startup & port config
│   ├── routes/
│   │   ├── screening.routes.js         # Chat, voice, results endpoints
│   │   └── language.routes.js          # Translation/language endpoints
│   ├── services/
│   │   ├── screening.service.js        # Core chat & session logic
│   │   ├── openrouter.service.js       # OpenRouter AI integration
│   │   ├── openmed.service.js          # Medical NLP (optional)
│   │   ├── urgency.service.js          # Scoring & analysis
│   │   └── input-normalizer.service.js # Text preprocessing
│   ├── data/
│   │   ├── symptoms.js                 # Symptom definitions & keywords
│   │   ├── red-flags.js                # Emergency symptom detection
│   │   └── translations.js             # Multi-language strings
│   └── middlewares/
│       └── error.js                    # Error handling & logging
├── .env                                # Environment variables (not in repo)
├── package.json                        # Dependencies & scripts
└── README.md                           # This file
```

### Frontend

```
frontend/
├── src/
│   ├── pages/
│   │   ├── ScreeningPage.tsx          # Main chat interface
│   │   ├── ResultsPage.tsx            # Results display
│   │   ├── LandingPage.tsx            # Home page
│   │   └── AboutPage.tsx              # Project information
│   ├── components/
│   │   ├── Navbar.tsx                 # Header & navigation
│   │   ├── DiseaseCard.tsx            # Disease result display
│   │   ├── LanguageModal.tsx          # Language selector
│   │   └── Layout.tsx                 # Page layout wrapper
│   ├── context/
│   │   └── LanguageContext.tsx        # Multi-language state management
│   └── App.tsx                        # Main app component
├── vite.config.ts                    # Vite build configuration
└── package.json                      # Dependencies & scripts
```

### What Each Folder Does

| Folder | Purpose |
|--------|---------|
| `routes/` | HTTP endpoint definitions and request routing |
| `services/` | Business logic: AI calls, scoring, data processing |
| `data/` | Static data: symptom lists, red flags, translations |
| `middlewares/` | Express middleware: error handling, logging, validation |

---

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Git
- Text editor (VS Code recommended)

### Local Development

#### 1. Clone Repository

```bash
git clone https://github.com/yourusername/symptom-screening.git
cd symptom-screening
```

#### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file in backend root
cp .env.example .env

# Add your environment variables (see next section)
# Edit .env with your API keys

# Start development server
npm run dev
```

Server runs on `http://localhost:8080`

#### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local (optional, for local API)
echo "VITE_API_BASE_URL=http://localhost:8080/api" > .env.local

# Start development server
npm run dev
```

Frontend runs on `http://localhost:5173`

#### 4. Test Locally

1. Open `http://localhost:5173` in browser
2. Start a new screening session
3. Type a symptom (e.g., "I have a headache")
4. Follow the conversation flow
5. View results with urgency score

### Production Deployment

#### Deploy Backend to Render.com

1. Push code to GitHub
2. Connect GitHub repo to Render.com
3. Set environment variables in Render dashboard
4. Render automatically deploys on push

#### Deploy Frontend to Netlify

1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist/`
5. Netlify automatically deploys on push

---

## Environment Variables

### Backend (.env file)

```env
# Server
PORT=8080
NODE_ENV=development
CLIENT_URL=http://localhost:5173,http://localhost:5174,https://yourdomain.com

# OpenRouter AI (Required)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_MODEL=openai/gpt-4o-mini

# Optional: OpenMed NLP
OPENMED_BASE_URL=http://localhost:8080
OPENMED_MODEL=disease_detection_superclinical
OPENMED_CONFIDENCE_THRESHOLD=0.5

# Firebase (Optional - for persistence)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-email@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...
```

### Environment Variable Descriptions

| Variable | Purpose | Example |
|----------|---------|---------|
| `OPENROUTER_API_KEY` | Authentication for OpenRouter AI | `sk-or-v1-...` |
| `OPENROUTER_BASE_URL` | OpenRouter API endpoint | `https://openrouter.ai/api/v1` |
| `OPENROUTER_MODEL` | LLM model to use | `openai/gpt-4o-mini` |
| `CLIENT_URL` | Frontend origin(s) for CORS | `http://localhost:5173` |
| `PORT` | Backend server port | `8080` |
| `NODE_ENV` | Environment (development/production) | `development` |

---

## API Overview

### Screening Endpoints

#### Create Session
```
POST /api/screening/session
```
Starts a new screening.

**Request:**
```json
{ "language": "en" }
```

**Response:**
```json
{
  "success": true,
  "sessionId": "abc123",
  "message": "Hello. How can I help you?",
  "stage": "initial"
}
```

#### Send Message
```
POST /api/screening/message
```
Sends a chat message, receives response.

**Request:**
```json
{
  "sessionId": "abc123",
  "message": "I have a headache and fever"
}
```

**Response:**
```json
{
  "success": true,
  "doctorMessage": "How long have you had...?",
  "stage": "gathering",
  "collectedSymptoms": ["s_headache", "s_fever"],
  "urgencyScore": 35,
  "emergency": false,
  "completed": false
}
```

#### Complete Screening
```
POST /api/screening/complete
```
Finishes screening and returns results.

**Request:**
```json
{ "sessionId": "abc123" }
```

**Response:**
```json
{
  "success": true,
  "urgencyScore": 45,
  "urgencyLevel": "See doctor soon",
  "recommendation": "Schedule appointment...",
  "emergency": false
}
```

#### Health Check
```
GET /api/health
```
Returns system status.

---

## UI Overview

### Chat Interface

- **Message Bubbles**: Teal for user, white for doctor
- **Typing Indicator**: Shows when system is thinking
- **Timestamp**: Optional message timestamps
- **Voice Button**: Record audio for hands-free input
- **Send Button**: Submit typed messages
- **Fixed Height Chat Area**: Scrollable message history

### Features

- Responsive design (mobile, tablet, desktop)
- Auto-scroll to latest message
- Clear visual distinction between user/doctor messages
- Smooth animations and transitions
- Modern glassmorphism UI design

---

## Limitations

### Important Disclaimers

⚠️ **This is NOT a medical diagnosis tool.** It cannot replace professional medical advice.

This system:
- Provides **pre-screening guidance only**
- Uses AI to analyze **user-reported symptoms**
- Makes **recommendations to seek care**, not diagnoses
- Should **never delay emergency care**
- Requires users to **consult qualified healthcare professionals** for diagnosis

### Current Constraints

- Accuracy depends on user description quality
- Works best with complete symptom information
- May not detect atypical presentations
- Designed for adult symptoms (pediatric support limited)
- Emergency detection relies on keyword matching (not foolproof)

---

## Future Improvements

### Short Term
- [ ] Better voice recognition (integrate Whisper API)
- [ ] Improved emergency detection algorithms
- [ ] User account system with history tracking
- [ ] Mobile app (React Native)

### Medium Term
- [ ] Multi-language voice support
- [ ] Medical dataset expansion
- [ ] Real doctor integration for verification
- [ ] Analytics dashboard for usage patterns
- [ ] Push notifications for follow-up

### Long Term
- [ ] Integration with hospital systems
- [ ] Insurance pre-authorization support
- [ ] Telemedicine integration
- [ ] Machine learning model fine-tuning
- [ ] Blockchain-based medical records

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, TypeScript, Vite | User interface |
| **Backend** | Node.js, Express | API server |
| **AI/ML** | OpenRouter API, GPT-4o Mini | Conversational AI |
| **Database** | Firebase/Firestore | User data persistence |
| **Deployment** | Netlify (frontend), Render (backend) | Hosting |
| **Styling** | Tailwind CSS | UI styling |

---

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the ISC License - see LICENSE file for details.

---

## Support

- **Issues**: Report bugs on GitHub Issues
- **Discussions**: Ask questions in GitHub Discussions
- **Documentation**: Check `/backend/ARCHITECTURE.md` for technical details

---

## Disclaimer

This application provides health information for educational purposes only. It is not a replacement for professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare professional for medical concerns.

---

**Last Updated**: April 2026
**Version**: 1.0.0
#   M a x P r o j e c t  
 