# PPP — Full Implementation Roadmap
### Vanilla HTML/CSS/JS → React + Tailwind + Node.js + MongoDB

> Your prototype is solid. All pages exist, routing works, theming works, interactivity works. The goal now is to re-build this as a real full-stack application — component by component, feature by feature — without losing what you've already built visually.

---

## What You Have Now (Prototype Audit)

- Landing page, Login, Signup, Onboarding (all 5 steps), Diagnostic test ✓
- Dashboard with Today's Plan, Streak, Readiness, SR Queue ✓
- Roadmap with stage cards and popup ✓
- Subject sheets (DSA pattern-wise) ✓
- Resume hub (3 modes), Aptitude, Interview Prep ✓
- Company hub, Friend Circle, Settings, Notifications ✓
- Dark/Light theme, Toast notifications, Modals ✓
- Pure client-side — no backend, no real data, no auth ✓

Everything works as a visual demo. Migration means: making it real.

---

## The Migration Philosophy

Do NOT rewrite everything at once. Follow this order strictly:

```
Phase 0: Project Setup & Structure
Phase 1: Recreate UI in React (visual parity with prototype)
Phase 2: Database Design & Backend API (Express + MongoDB)
Phase 3: Authentication (real login, signup, JWT)
Phase 4: Connect Frontend to Backend (API integration)
Phase 5: Real Features One by One (SR, Resume, Interview AI)
Phase 6: Polish, Deploy, Test
```

Each phase has a clear "done" definition. Don't start Phase 2 until Phase 1 is done.

---

## Phase 0: Project Setup (Day 1–2)

### Goal
Create the repo structure, install dependencies, configure tooling. Both frontend and backend running locally.

### Frontend Setup

```bash
npm create vite@latest ppp-client -- --template react
cd ppp-client
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom axios zustand react-hot-toast lucide-react recharts
```

**Configure Tailwind** — in `tailwind.config.js`:
```js
content: ["./index.html", "./src/**/*.{js,jsx}"],
theme: {
  extend: {
    colors: {
      bg: "#0A0A0F",
      surface: "#14141B",
      elevated: "#1C1C26",
      border: "#2A2A35",
      accent: { from: "#6366F1", to: "#8B5CF6" }
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace']
    }
  }
}
```

**Add Google Fonts** in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

### Backend Setup

```bash
mkdir ppp-server && cd ppp-server
npm init -y
npm install express mongoose bcryptjs jsonwebtoken dotenv cors helmet morgan express-validator
npm install -D nodemon
```

**Folder structure:**
```
ppp-server/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── .env
└── server.js
```

**`.env` file:**
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/ppp
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_key
RESEND_API_KEY=your_resend_key
CLOUDINARY_URL=cloudinary://...
```

**`server.js` basic setup:**
```js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());

// Routes (add as you build them)
app.use('/api/auth', require('./src/routes/auth'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.listen(process.env.PORT, () => console.log(`Server on port ${process.env.PORT}`));
```

**`package.json` scripts:**
```json
"scripts": {
  "dev": "nodemon server.js",
  "start": "node server.js"
}
```

**Verify:** `npm run dev` on both. Both should start without errors. MongoDB Atlas connection should succeed. Done for Phase 0.

---

## Phase 1: Recreate UI in React (Week 1–2)

### Goal
Visual parity with your prototype. Every page that exists in `index.html` should now exist as a React component. No backend calls yet — use hardcoded mock data (same as your prototype).

### Folder Structure (Frontend)
```
src/
├── components/
│   ├── common/           ← reused everywhere
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Toast.jsx
│   │   ├── Badge.jsx
│   │   ├── Input.jsx
│   │   └── SeniorComment.jsx
│   ├── layout/
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── MobileBottomNav.jsx
│   │   └── AppLayout.jsx  ← wraps sidebar + topbar + children
│   ├── dashboard/
│   ├── roadmap/
│   ├── subjects/
│   ├── aptitude/
│   ├── resume/
│   ├── interview/
│   ├── companies/
│   └── friends/
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── ForgotPassword.jsx
│   ├── ResetPassword.jsx
│   ├── VerifyEmail.jsx
│   ├── onboarding/
│   │   ├── OnboardingLayout.jsx
│   │   ├── Step1Companies.jsx
│   │   ├── Step2Date.jsx
│   │   ├── Step3Language.jsx
│   │   ├── Step4Comfort.jsx
│   │   ├── Step5Time.jsx
│   │   └── DiagnosticTest.jsx
│   ├── app/
│   │   ├── Dashboard.jsx
│   │   ├── Roadmap.jsx
│   │   ├── Subjects.jsx
│   │   ├── SubjectSheet.jsx
│   │   ├── TopicLearn.jsx
│   │   ├── ProblemDetail.jsx
│   │   ├── Aptitude.jsx
│   │   ├── Resume.jsx
│   │   ├── InterviewPrep.jsx
│   │   ├── Companies.jsx
│   │   ├── CompanyDetail.jsx
│   │   ├── FriendCircle.jsx
│   │   ├── Resources.jsx
│   │   ├── Notifications.jsx
│   │   ├── Profile.jsx
│   │   └── Settings.jsx
├── store/                ← Zustand global state
│   ├── authStore.js
│   ├── userStore.js
│   └── uiStore.js
├── services/             ← all API calls go here
│   ├── api.js            ← axios instance
│   ├── authService.js
│   ├── dsaService.js
│   ├── resumeService.js
│   └── interviewService.js
├── hooks/
│   ├── useAuth.js
│   └── useToast.js
├── utils/
│   ├── sm2.js            ← spaced repetition algorithm
│   └── readiness.js      ← score calculation
├── data/                 ← mock data while backend isn't ready
│   ├── mockDSA.js
│   ├── mockAptitude.js
│   └── mockCompanies.js
└── App.jsx
```

### Routing Setup

```jsx
// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import VerifyEmail from './pages/VerifyEmail';

// Onboarding
import OnboardingLayout from './pages/onboarding/OnboardingLayout';

// App pages
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/app/Dashboard';
// ... all other app pages

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function OnboardedRoute({ children }) {
  const { user } = useAuthStore();
  if (!user?.isEmailVerified) return <Navigate to="/verify-email" />;
  if (!user?.onboardingComplete) return <Navigate to="/onboarding/1" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Onboarding */}
        <Route path="/onboarding/:step" element={
          <ProtectedRoute><OnboardingLayout /></ProtectedRoute>
        } />

        {/* App */}
        <Route path="/app" element={
          <ProtectedRoute>
            <OnboardedRoute>
              <AppLayout />
            </OnboardedRoute>
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="subjects/:subjectId" element={<SubjectSheet />} />
          <Route path="subjects/:subjectId/:topicId" element={<TopicLearn />} />
          <Route path="subjects/:subjectId/:topicId/:problemId" element={<ProblemDetail />} />
          <Route path="aptitude" element={<Aptitude />} />
          <Route path="resume" element={<Resume />} />
          <Route path="interview" element={<InterviewPrep />} />
          <Route path="companies" element={<Companies />} />
          <Route path="companies/:companyId" element={<CompanyDetail />} />
          <Route path="friends" element={<FriendCircle />} />
          <Route path="resources" element={<Resources />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

### How to Convert Your HTML to React (Concrete Steps)

Your `index.html` has clear sections separated by comments like `<!-- ═══ LANDING PAGE ═══ -->`. Convert each section:

1. Open `index.html`, find a page section.
2. Copy the HTML between its `<div id="page-*">` tags.
3. Create the corresponding `.jsx` file.
4. Paste HTML → convert to JSX:
   - `class=` → `className=`
   - `onclick=` → `onClick=`
   - `for=` → `htmlFor=`
   - Inline styles → Tailwind classes where possible, or keep as `style={{}}` initially
   - Self-closing tags: `<input>` → `<input />`
5. Extract your CSS classes → Tailwind utilities.
6. Move JS functions from `app.js` into the component as React handlers.

Your existing CSS variables map directly to Tailwind config — you've already done the hard thinking on colors.

**Phase 1 done when:** You can navigate to every route in the browser and see the correct page with the correct UI. No backend calls. Mock data.

---

## Phase 2: Database Design & Backend (Week 2–3)

### Goal
All MongoDB schemas defined and created in Atlas. Express routes return real (seeded) data.

### MongoDB Schemas

**User Model** (`src/models/User.js`):
```js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 8 },
  college: { type: String },
  branch: { type: String },
  currentYear: { type: Number },
  targetGradYear: { type: Number },
  targetCompanies: [{ type: String }],
  targetDate: { type: Date },
  learningLanguage: { type: String, default: 'English' },
  dailyHours: { type: Number, default: 2 },

  // Auth state
  isEmailVerified: { type: Boolean, default: false },
  emailVerifyToken: String,
  emailVerifyExpires: Date,
  passwordResetToken: String,
  passwordResetExpires: Date,
  onboardingComplete: { type: Boolean, default: false },
  diagnosticComplete: { type: Boolean, default: false },

  // Progress
  skillVector: {
    dsa: { type: Number, default: 0.5 },
    aptitude: { type: Number, default: 0.5 },
    coreCS: { type: Number, default: 0.5 },
    oops: { type: Number, default: 0.5 },
    communication: { type: Number, default: 0.5 }
  },
  currentStage: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  lastActiveDate: { type: Date },
  streakFreezeAvailable: { type: Number, default: 1 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

**Problem Model** (`src/models/Problem.js`):
```js
const problemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  topic: { type: String, required: true },   // "arrays", "trees", etc.
  pattern: { type: String },                 // "two-pointer", "sliding-window"
  subject: { type: String, default: 'dsa' }, // "dsa", "os", "dbms"
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
  externalLinks: {
    leetcode: String,
    gfg: String,
    hackerrank: String
  },
  sheetSource: { type: String }, // "striver", "love_babbar", "custom"
  statement: String,
  examples: [{ input: String, output: String, explanation: String }],
  hints: [String],
  solutions: [{
    language: String,
    code: String,
    timeComplexity: String,
    spaceComplexity: String
  }],
  tags: [String],
  orderIndex: Number // for sequence within sheet
}, { timestamps: true });
```

**UserProblemAttempt Model** (`src/models/UserProblemAttempt.js`):
```js
// This is where SM-2 spaced repetition data lives
const attemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },
  status: { type: String, enum: ['todo', 'attempted', 'solved'], default: 'todo' },
  userRating: { type: String, enum: ['easy', 'good', 'hard', 'failed'] },
  timeTakenMinutes: Number,
  notes: String,
  bookmarked: { type: Boolean, default: false },

  // SM-2 Algorithm fields
  easeFactor: { type: Number, default: 2.5 },   // min 1.3
  intervalDays: { type: Number, default: 1 },
  reviewCount: { type: Number, default: 0 },
  nextReviewDate: { type: Date, default: Date.now },
  lastReviewedAt: Date
}, { timestamps: true });

// Compound index for fast SR queue queries
attemptSchema.index({ userId: 1, nextReviewDate: 1 });
attemptSchema.index({ userId: 1, problemId: 1 }, { unique: true });
```

**AptitudeQuestion Model** (`src/models/AptitudeQuestion.js`):
```js
const questionSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  subTopic: String,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
  questionText: { type: String, required: true },
  options: [{ text: String, isCorrect: Boolean }],
  explanation: String,
  timeEstimateSeconds: { type: Number, default: 60 },
  companyPatternTags: [String], // ["tcs_nqt", "infosys"]
  verified: { type: Boolean, default: false },
  flaggedCount: { type: Number, default: 0 }
}, { timestamps: true });
```

**ResumeAnalysis Model** (`src/models/ResumeAnalysis.js`):
```js
const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeFileUrl: String,
  resumeText: String, // extracted text
  atsChecks: {
    hasMultiColumn: Boolean,
    hasImages: Boolean,
    wordCount: Number,
    quantifiedBullets: Number,
    standardSectionsFound: [String],
    actionVerbDensity: Number
  },
  atsScore: Number, // deterministic
  jdMatch: {
    jdText: String,
    keywordsMatched: [String],
    keywordsMissing: [String],
    matchPercentage: Number
  },
  aiSuggestions: [{
    originalBullet: String,
    rewrites: [String]
  }]
}, { timestamps: true });
```

**InterviewSession Model** (`src/models/InterviewSession.js`):
```js
const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: String, // "hr", "technical", "behavioral"
  company: String,  // optional
  exchanges: [{
    questionText: String,
    userAnswer: String,
    timeTaken: Number,
    aiFollowup: String,
    userFollowupAnswer: String,
    scores: {
      content: Number,
      structure: Number,
      specificity: Number,
      confidence: Number
    },
    feedbackText: String
  }],
  overallScore: Number,
  summary: String,
  topImprovements: [String]
}, { timestamps: true });
```

**SeniorComment Model** (`src/models/SeniorComment.js`):
```js
const commentSchema = new mongoose.Schema({
  seniorUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  seniorName: String,
  yearPlaced: Number,
  company: String,
  college: String,
  contextType: { type: String, enum: ['dsa_problem', 'os_topic', 'hr_question', 'company_round', 'aptitude_topic', 'resume_tip'] },
  contextId: String, // the specific problem/topic/question id
  commentText: { type: String, required: true },
  companyContext: String, // "Asked at Infosys Round 2"
  helpfulCount: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },
  approved: { type: Boolean, default: false },
  flaggedCount: { type: Number, default: 0 }
}, { timestamps: true });

commentSchema.index({ contextType: 1, contextId: 1, approved: 1, helpfulCount: -1 });
```

### Seed Data

Create `src/seeders/` folder. Write scripts to seed:
- 100 DSA problems (from public Striver sheet list — titles + links only, statement can be minimal)
- 50 aptitude questions per topic (write or curate)
- 5–10 senior comments across different problems/topics (seed with your own)

Run once: `node src/seeders/runSeedAll.js`

**Phase 2 done when:** Atlas shows all collections with correct schemas and sample seeded data.

---

## Phase 3: Authentication (Week 3)

This is where most first-timers get confused. Here's the complete flow, step by step.

### How JWT Auth Works (Conceptually)

```
Signup:
  User submits form → backend hashes password → saves to DB
  → generates emailVerifyToken → sends verify email
  → returns: { message: "Check your email" }

Verify Email:
  User clicks link in email → frontend hits /verify-email/:token
  → backend finds user by token, sets isEmailVerified=true
  → returns: JWT token (accessToken)

Login:
  User submits email + password → backend finds user → bcrypt.compare()
  → if match: returns JWT accessToken (expires in 7d)
  → frontend stores token in memory (Zustand) + httpOnly cookie

Protected Routes:
  Every request to protected endpoint sends JWT in Authorization header
  → backend middleware verifies token → attaches user to req.user
  → controller runs → returns data

Forgot Password:
  User submits email → backend generates resetToken (crypto.randomBytes)
  → saves hashed token + expiry to user → sends reset email
  → frontend shows "check your email"

Reset Password:
  User clicks link → frontend shows new password form
  → submits to /reset-password/:token
  → backend verifies token (compare hash) → saves new password → invalidates token
```

### Backend Auth Implementation

**`src/middleware/auth.js`** — protects routes:
```js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token. Access denied.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) return res.status(401).json({ message: 'User not found.' });
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token expired or invalid.' });
  }
};
```

**`src/controllers/authController.js`**:
```js
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
// Use resend or nodemailer for emails

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

// POST /api/auth/signup
exports.signup = async (req, res) => {
  try {
    const { name, email, password, college, branch, currentYear, targetGradYear } = req.body;

    // Check if email already exists
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered.' });

    // Generate verification token
    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    const user = await User.create({
      name, email, password, college, branch, currentYear, targetGradYear,
      emailVerifyToken: hashedToken,
      emailVerifyExpires: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
    });

    // Send verification email (use Resend API)
    const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${rawToken}`;
    await sendEmail({ to: email, subject: 'Verify your PPP account', verifyUrl });

    res.status(201).json({ message: 'Account created. Check your email to verify.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
};

// GET /api/auth/verify-email/:token
exports.verifyEmail = async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({
    emailVerifyToken: hashedToken,
    emailVerifyExpires: { $gt: Date.now() }
  });
  if (!user) return res.status(400).json({ message: 'Invalid or expired token.' });

  user.isEmailVerified = true;
  user.emailVerifyToken = undefined;
  user.emailVerifyExpires = undefined;
  await user.save();

  const token = generateToken(user._id);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, onboardingComplete: user.onboardingComplete } });
};

// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password)))
    return res.status(401).json({ message: 'Email or password incorrect.' });

  if (!user.isEmailVerified)
    return res.status(403).json({ message: 'Please verify your email first.', code: 'UNVERIFIED' });

  const token = generateToken(user._id);
  res.json({
    token,
    user: {
      id: user._id, name: user.name, email: user.email,
      onboardingComplete: user.onboardingComplete,
      currentStage: user.currentStage, streak: user.streak
    }
  });
};

// POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.json({ message: 'If this email exists, a reset link has been sent.' }); // don't reveal existence

  const rawToken = crypto.randomBytes(32).toString('hex');
  user.passwordResetToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;
  await sendEmail({ to: user.email, subject: 'Reset your PPP password', resetUrl });

  res.json({ message: 'Reset link sent if email exists.' });
};

// POST /api/auth/reset-password/:token
exports.resetPassword = async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() }
  });
  if (!user) return res.status(400).json({ message: 'Reset link expired or invalid.' });

  user.password = req.body.password; // pre-save hook will hash it
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  res.json({ message: 'Password reset successful.' });
};

// GET /api/auth/me (protected)
exports.getMe = async (req, res) => {
  res.json({ user: req.user });
};
```

**`src/routes/auth.js`**:
```js
const router = require('express').Router();
const ctrl = require('../controllers/authController');
const protect = require('../middleware/auth');

router.post('/signup', ctrl.signup);
router.get('/verify-email/:token', ctrl.verifyEmail);
router.post('/login', ctrl.login);
router.post('/forgot-password', ctrl.forgotPassword);
router.post('/reset-password/:token', ctrl.resetPassword);
router.get('/me', protect, ctrl.getMe);
```

### Frontend Auth Implementation

**`src/store/authStore.js`** (Zustand):
```js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      setAuth: (user, token) => set({ user, token, isAuthenticated: true }),
      updateUser: (data) => set(state => ({ user: { ...state.user, ...data } })),
      logout: () => set({ user: null, token: null, isAuthenticated: false })
    }),
    {
      name: 'ppp-auth',  // saves to localStorage
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated })
    }
  )
);
```

**`src/services/api.js`** (Axios instance):
```js
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000
});

// Attach JWT to every request automatically
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally — session expired
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;
```

**`src/services/authService.js`**:
```js
import api from './api';

export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);
export const verifyEmail = (token) => api.get(`/auth/verify-email/${token}`);
export const forgotPassword = (email) => api.post('/auth/forgot-password', { email });
export const resetPassword = (token, password) => api.post(`/auth/reset-password/${token}`, { password });
export const getMe = () => api.get('/auth/me');
```

**`src/pages/Login.jsx`** (connecting form to API):
```jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { login } from '../../services/authService';
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      const res = await login(formData);
      setAuth(res.data.user, res.data.token);
      if (!res.data.user.onboardingComplete) {
        navigate('/onboarding/1');
      } else {
        navigate('/app/dashboard');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed.';
      if (err.response?.data?.code === 'UNVERIFIED') {
        toast.error('Please verify your email first.');
      } else {
        setErrors({ general: msg });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // Your existing Login JSX from Phase 1
    // Add: onSubmit={handleSubmit}, loading state on button, error display
  );
}
```

**`src/pages/VerifyEmail.jsx`**:
```jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { verifyEmail } from '../../services/authService';
import { useAuthStore } from '../../store/authStore';

export default function VerifyEmail() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [status, setStatus] = useState('verifying'); // verifying | success | error

  useEffect(() => {
    if (!token) return; // no token = show "check email" message
    verifyEmail(token)
      .then(res => {
        setAuth(res.data.user, res.data.token);
        setStatus('success');
        setTimeout(() => navigate('/onboarding/1'), 2000);
      })
      .catch(() => setStatus('error'));
  }, [token]);

  if (!token) return <div>Check your email and click the verification link.</div>;
  if (status === 'verifying') return <div>Verifying...</div>;
  if (status === 'error') return <div>Invalid or expired link. <a href="/signup">Try again.</a></div>;
  return <div>Email verified! Redirecting to setup...</div>;
}
```

**Phase 3 done when:** You can sign up, receive a real email, click verify, get logged in with a real JWT, see your name on the dashboard, log out, and log back in.

---

## Phase 4: Connect Frontend to Backend (Week 4)

### Goal
Replace all mock data in React components with real API calls.

### Pattern (Same for Every Feature)

For each feature:
1. Write the backend route + controller + model methods.
2. Write the corresponding service function in `src/services/`.
3. In the React component, replace mock data with `useEffect + api call`.
4. Handle loading state, error state, empty state.

### Example: DSA Problems

**Backend route** (`/api/dsa/problems`):
```js
// GET /api/dsa/problems?topic=arrays&difficulty=Easy&status=todo
exports.getProblems = async (req, res) => {
  const { topic, difficulty } = req.query;
  const filter = {};
  if (topic) filter.topic = topic;
  if (difficulty) filter.difficulty = difficulty;

  const problems = await Problem.find(filter).sort({ orderIndex: 1 });
  const attempts = await UserProblemAttempt.find({ userId: req.user._id });
  const attemptMap = {};
  attempts.forEach(a => attemptMap[a.problemId.toString()] = a);

  const result = problems.map(p => ({
    ...p.toObject(),
    userStatus: attemptMap[p._id.toString()]?.status || 'todo',
    nextReviewDate: attemptMap[p._id.toString()]?.nextReviewDate,
    bookmarked: attemptMap[p._id.toString()]?.bookmarked || false
  }));

  res.json({ problems: result });
};
```

**Frontend service** (`src/services/dsaService.js`):
```js
import api from './api';
export const getProblems = (filters) => api.get('/dsa/problems', { params: filters });
export const updateAttempt = (problemId, data) => api.post(`/dsa/problems/${problemId}/attempt`, data);
export const getSRQueue = () => api.get('/dsa/sr-queue');
```

**Component usage**:
```jsx
import { useState, useEffect } from 'react';
import { getProblems } from '../../services/dsaService';

export default function SubjectSheet() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProblems({ topic: 'arrays' })
      .then(res => setProblems(res.data.problems))
      .catch(() => toast.error('Failed to load problems'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <SkeletonLoader />;
  return ( /* render problems */ );
}
```

### API Endpoints to Build (In Priority Order)

Build these in sequence — don't skip ahead:

**Week 4A:**
- `GET /api/auth/me` — already done in Phase 3
- `PUT /api/auth/onboarding` — save onboarding answers, set onboardingComplete=true
- `GET /api/users/dashboard` — today's plan, streak, readiness score (computed)
- `GET /api/dsa/problems` — list with user attempt status
- `POST /api/dsa/problems/:id/attempt` — mark solved + SM-2 update

**Week 4B:**
- `GET /api/dsa/sr-queue` — problems due for revision today
- `GET /api/aptitude/questions` — filtered by topic
- `POST /api/aptitude/attempts` — save attempt
- `GET/POST /api/resume` — save and fetch analyses
- `GET /api/companies` — company list
- `GET /api/companies/:id` — company detail

**Phase 4 done when:** Dashboard shows real data from DB, DSA problems load from API, marking a problem as solved persists after page refresh.

---

## Phase 5: Real Features One by One (Weeks 5–8)

Add each feature after the previous one works end-to-end.

### Feature 1: SM-2 Spaced Repetition

**`src/utils/sm2.js`** (frontend and backend both use this):
```js
// SM-2 algorithm
// rating: 0=failed, 1=hard, 2=good, 3=easy
export function calculateNextReview(currentEF, currentInterval, rating) {
  let ef = currentEF;
  let interval = currentInterval;
  const q = rating; // 0-3 scale

  if (q < 2) {
    // Failed — reset
    interval = 1;
  } else {
    if (interval === 1) interval = 6;
    else if (interval === 6) interval = Math.round(interval * ef);
    else interval = Math.round(interval * ef);
    ef = ef + (0.1 - (3 - q) * (0.08 + (3 - q) * 0.02));
    ef = Math.max(1.3, ef);
  }

  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + interval);

  return { easeFactor: ef, intervalDays: interval, nextReviewDate };
}

// Map user rating buttons to SM-2 q values
export const RATING_MAP = { failed: 0, hard: 1, good: 2, easy: 3 };
```

**Backend:** On `POST /api/dsa/problems/:id/attempt`, call this function, save to `UserProblemAttempt`.

### Feature 2: Resume Analyzer (Deterministic Layer)

**Backend service** `src/services/resumeService.js`:
```js
const pdfParse = require('pdf-parse');

async function parseResumeText(fileBuffer) {
  const data = await pdfParse(fileBuffer);
  return data.text;
}

function runATSChecks(text) {
  const wordCount = text.split(/\s+/).length;
  const quantifiedBullets = (text.match(/\d+[%+x]|\d+ (users|projects|hours|days|%)/gi) || []).length;
  const standardSections = ['education', 'experience', 'projects', 'skills', 'achievements']
    .filter(s => text.toLowerCase().includes(s));

  // Simple multi-column detection: check for tab-heavy lines
  const hasMultiColumn = (text.match(/\t.*\t/g) || []).length > 5;

  // Action verb check
  const actionVerbs = ['built', 'developed', 'designed', 'implemented', 'led', 'created', 'improved', 'optimized'];
  const actionVerbCount = actionVerbs.filter(v => text.toLowerCase().includes(v)).length;

  const atsScore = Math.min(100, Math.round(
    (wordCount >= 300 && wordCount <= 650 ? 20 : 10) +
    (quantifiedBullets >= 3 ? 20 : quantifiedBullets * 6) +
    (standardSections.length * 8) +
    (!hasMultiColumn ? 15 : 0) +
    (actionVerbCount * 2)
  ));

  return { wordCount, quantifiedBullets, standardSections, hasMultiColumn, actionVerbCount, atsScore };
}
```

**Gemini integration** for AI suggestions (only after deterministic checks):
```js
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getAISuggestions(weakBullets) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `You are a resume expert for fresher engineering students in India.
For each weak bullet point below, suggest 3 rewrites that add measurable impact, action verbs, and tech specificity.
Respond ONLY in JSON: [{ "original": "...", "rewrites": ["...", "...", "..."] }]

Weak bullets:
${weakBullets.join('\n')}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}
```

### Feature 3: AI Interview Bot

**Backend** `src/services/interviewService.js`:
```js
async function getAIFeedbackAndFollowup(question, userAnswer, category) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `You are conducting a ${category} interview for a fresher engineering student in India.

Question asked: "${question}"
Student's answer: "${userAnswer}"

Respond ONLY in JSON:
{
  "scores": {
    "content": <0-10>,
    "structure": <0-10>,
    "specificity": <0-10>,
    "confidence": <0-10>
  },
  "feedback": "<2-3 sentences of specific, actionable feedback>",
  "followup": "<ONE natural follow-up question based on their answer, as a real interviewer would ask>",
  "fillerWords": ["list", "any", "filler", "words", "detected"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return JSON.parse(text.replace(/```json|```/g, '').trim());
}
```

**Frontend Interview Session Component:**
```jsx
// Simplified core logic
const [currentQ, setCurrentQ] = useState(0);
const [questions] = useState(getQuestionsForCategory(category));
const [exchanges, setExchanges] = useState([]);
const [answer, setAnswer] = useState('');
const [loading, setLoading] = useState(false);

const submitAnswer = async () => {
  setLoading(true);
  const res = await interviewService.submitAnswer({
    question: questions[currentQ],
    answer,
    category,
    sessionId
  });
  setExchanges(prev => [...prev, {
    question: questions[currentQ],
    answer,
    feedback: res.data.feedback,
    scores: res.data.scores,
    followup: res.data.followup
  }]);
  setAnswer('');
  setLoading(false);
  // Show followup or move to next main question
};
```

### Feature 4: Streak System

**Backend — update streak on activity** (call this from any activity endpoint):
```js
async function updateStreak(userId) {
  const user = await User.findById(userId);
  const today = new Date().toDateString();
  const lastActive = user.lastActiveDate?.toDateString();

  if (lastActive === today) return; // already active today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (lastActive === yesterday.toDateString()) {
    user.streak += 1; // continued streak
  } else if (user.streakFreezeAvailable > 0 && isYesterdayMissed(user.lastActiveDate)) {
    user.streakFreezeAvailable -= 1; // used freeze
  } else {
    user.streak = 1; // reset
  }
  user.lastActiveDate = new Date();
  await user.save();
}
```

---

## Phase 6: Polish, Deploy, Test (Week 9–10)

### Environment Variables for Production

Frontend `.env.production`:
```
VITE_API_URL=https://your-render-backend.onrender.com/api
```

Backend on Render: add all `.env` variables in the Render dashboard.

### Deployment Steps

**Frontend → Vercel:**
```bash
npm run build
# Connect GitHub repo to Vercel
# Set VITE_API_URL environment variable
# Deploy
```

**Backend → Render:**
- New Web Service → connect GitHub repo (ppp-server folder)
- Build command: `npm install`
- Start command: `node server.js`
- Add all environment variables

**Database → MongoDB Atlas:**
- Already on Atlas from Phase 0
- Set Atlas Network Access to allow Render's IP (or allow all: 0.0.0.0/0 for simplicity)

### Final Checklist Before Sharing With Friends

- [ ] Signup → verify email → onboarding → dashboard works end-to-end
- [ ] Login / logout / forgot password / reset works
- [ ] DSA problems load and attempt marking persists
- [ ] Streak updates daily
- [ ] Resume upload and ATS check works
- [ ] Interview bot gives real AI responses
- [ ] All pages have loading states and empty states
- [ ] Error states handle API failures gracefully
- [ ] Mobile responsive (test on phone)
- [ ] Dark/light theme works
- [ ] No console errors
- [ ] No hardcoded localhost URLs in production build

---

## Week-by-Week Summary

| Week | What You Build | Done When |
|---|---|---|
| 1 | Phase 0 setup + Phase 1A (layout, routing, common components) | Both servers start, routing works |
| 2 | Phase 1B (convert all HTML pages to React with mock data) | Every page renders correctly |
| 3 | Phase 2 (all MongoDB schemas + seed data) | Atlas shows all collections seeded |
| 3 | Phase 3 (full auth: signup, verify, login, forgot, reset) | Real email + JWT flow works |
| 4 | Phase 4A (dashboard, DSA problems connected to backend) | Real data on dashboard |
| 5 | Phase 4B (aptitude, companies, profile connected) | All core pages have real data |
| 6 | Phase 5A (SM-2 spaced repetition, streak system) | SR queue shows due problems |
| 7 | Phase 5B (resume analyzer layers 1+2+3 with Gemini) | Upload PDF → see real ATS score |
| 8 | Phase 5C (AI interview bot with dynamic follow-ups) | Full session → transcript saved |
| 9 | Phase 6 (deploy to Vercel + Render + Atlas) | Live URL works for friends |
| 10 | Polish: loading states, empty states, mobile test, QA | Share with friends |

---

## Common Mistakes to Avoid

1. **Don't build backend and frontend at the same time before understanding both.** Finish Phase 1 (all UI in React) before writing a single Express route.

2. **Don't store JWT in localStorage.** Store token in Zustand (in-memory) + persist to localStorage only the minimum (using Zustand persist). The interceptor handles attaching it.

3. **Don't skip email verification.** Without it, anyone can register with fake emails and you get invalid users.

4. **Don't hash passwords twice.** The Mongoose pre-save hook hashes once. If you also hash before calling `User.create()`, it double-hashes and login will never work.

5. **Don't call Gemini on every keystroke or page load.** Only call it when the user clicks "Analyze" or "Get AI Feedback." Cache responses.

6. **Don't ignore CORS.** Your Express CORS config must have `credentials: true` and the exact Vercel URL. Wildcard `*` won't work with credentials.

7. **Don't use `findOne()` everywhere for performance.** Add indexes to MongoDB for fields you frequently filter on (especially `userId` compound indexes).

8. **Don't build the admin panel until friends are using it.** It's overhead you don't need yet.

---

## Quick Reference: What Goes Where

| Concern | Where it lives |
|---|---|
| Page structure + JSX | `src/pages/` |
| Reusable UI components | `src/components/common/` |
| API calls | `src/services/` |
| Global state (user, auth, UI) | `src/store/` (Zustand) |
| Algorithms (SM-2, readiness) | `src/utils/` |
| Mock data (while backend builds) | `src/data/` |
| Express routes | `ppp-server/src/routes/` |
| Business logic | `ppp-server/src/controllers/` |
| DB schemas | `ppp-server/src/models/` |
| Reusable backend logic | `ppp-server/src/services/` |
| JWT middleware | `ppp-server/src/middleware/auth.js` |
| AI calls (Gemini) | `ppp-server/src/services/aiService.js` |
| Seed scripts | `ppp-server/src/seeders/` |
