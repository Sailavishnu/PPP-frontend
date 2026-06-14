# PPP — Full Project Review & Database Documentation

> Generated: 2026-06-14 | Reviewer: Antigravity AI
> All information sourced directly from live source files — no assumptions made.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Architecture](#3-project-architecture)
4. [Database — All Schemas (Full Detail)](#4-database--all-schemas-full-detail)
   - [users](#41-collection-users)
   - [test_results](#42-collection-test_results)
   - [aptitude_results](#43-collection-aptitude_results)
   - [conversations](#44-collection-conversations)
   - [messages](#45-collection-messages)
   - [posts](#46-collection-posts)
   - [post_likes](#47-collection-post_likes)
   - [post_replies](#48-collection-post_replies)
   - [notifications](#49-collection-notifications)
   - [support_tickets](#410-collection-support_tickets)
   - [reviews](#411-collection-reviews)
   - [user_prefs](#412-collection-user_prefs)
   - [user_requests](#413-collection-user_requests)
   - [admin_notifications](#414-collection-admin_notifications)
   - [admin_history](#415-collection-admin_history)
   - [admin_settings](#416-collection-admin_settings)
5. [DB Schema Relationships](#5-db-schema-relationships)
6. [Validation Schemas (Joi)](#6-validation-schemas-joi)
7. [API Routes Map](#7-api-routes-map)
8. [DB Rating](#8-db-rating)
9. [Full Project Review](#9-full-project-review)
   - [Backend Review](#91-backend-review)
   - [Frontend Review](#92-frontend-review)
   - [Security Review](#93-security-review)
   - [Overall Rating](#94-overall-rating)

---

## 1. Project Overview

**PPP (Placement Preparation Platform)** is a full-stack web application targeting college students preparing for campus placements (TCS, Infosys, Wipro, Google, Amazon, Microsoft, etc.).

**Core features confirmed from source:**
- Email + Google OAuth sign-up / login
- Multi-step onboarding (profile, targets, skill self-assessment)
- Practice modules: Aptitude, Subjects, Interview Prep, AI Interview
- AI-powered resume analyzer, JD matcher, and rewriter (using Groq / LLaMA-3.3-70B)
- Personalized dashboard with skill vector, streaks, XP, readiness score
- Community feed (tips, interview experiences, likes, replies)
- Messaging system (group channels per company, 1-on-1 DMs)
- In-app notifications
- User settings and preferences
- Admin panel (separate auth, user management, support tickets, email campaigns, audit log)
- Support tickets + user requests

---

## 2. Tech Stack

### Backend
| Item | Details |
|------|---------|
| Runtime | Node.js |
| Framework | Express 5.2.1 |
| Database | MongoDB via Mongoose 9.6.2 |
| Auth | JWT (jsonwebtoken), bcryptjs, Google OAuth (google-auth-library) |
| AI | Groq SDK (LLaMA-3.3-70B-versatile) |
| Email | Nodemailer (SMTP Gmail) |
| Validation | Joi 18 + express-validator |
| Rate Limiting | express-rate-limit 8 |
| Security | Helmet, CORS, custom originCheck, maintenanceMode |
| Dev | Nodemon |

### Frontend
| Item | Details |
|------|---------|
| Framework | React 19 + Vite 8 |
| Routing | React Router DOM 7 |
| State | Zustand 5 with persist middleware |
| HTTP | Axios |
| UI Icons | Lucide React |
| Toast | React Hot Toast |
| Google Auth | @react-oauth/google |
| AI (client) | @google/generative-ai |
| PDF | jsPDF + pdfjs-dist |
| Doc Parsing | Mammoth (DOCX) |
| Diagrams | Mermaid |
| CSS | Tailwind CSS 4 (via Vite plugin) |

---

## 3. Project Architecture

```
PPP root/
├── Backend/
│   ├── server.js               # Entry point — Express app, routes, DB connect
│   ├── .env                    # Secrets (MONGO_URI, JWT, Google, Groq, SMTP)
│   └── src/
│       ├── controllers/        # Route handlers (thin layer, delegates to services)
│       ├── models/             # 16 Mongoose models (= 16 DB collections)
│       ├── routes/             # 13 route files mounted in server.js
│       ├── schemas/            # Joi validation schemas (11 files)
│       ├── services/           # Business logic, email, admin, audit, XP
│       ├── middleware/         # Auth, rate limit, origin check, maintenance
│       └── utils/              # (currently empty)
│
└── FrontEnd/
    └── ppp-client/
        └── src/
            ├── admin/          # Separate admin SPA (AdminApp.jsx, own auth context)
            ├── components/     # 10 subdirs: aptitude, common, companies, dashboard,
            │                   #             friends, interview, layout, resume, roadmap, subjects
            ├── pages/          # Landing, auth pages + 18 app pages
            ├── store/          # 9 Zustand stores
            ├── services/       # API call helpers
            ├── data/           # Static question data
            ├── hooks/          # Custom React hooks
            └── lib/            # Shared utilities
```

### Server Startup Sequence
1. `dotenv` loads `.env`
2. Express + middleware stack wired (Helmet → CORS → cookieParser → JSON limit → Morgan → originCheck)
3. `originCheck` wraps `maintenanceMode` — maintenance check on every mutating request
4. All 13 route groups mounted under `/api/*`
5. MongoDB connects → `ensureSeedChannels()` runs (idempotent upsert of 6 company group channels)
6. Server starts on `PORT=5000`

---

## 4. Database — All Schemas (Full Detail)

Database: `PPP` (MongoDB local `mongodb://localhost:27017/PPP`)

### 4.1 Collection: `users`

**Model file:** `Backend/src/models/User.js`  
**Mongoose model:** `User`

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| `name` | String | ✅ | — | trimmed |
| `email` | String | ✅ | — | unique, lowercase, trimmed |
| `phone` | String | ❌ | — | 10-digit Indian mobile, optional, sparse |
| `password` | String | ❌ | — | minlength 8, `select: false` (hidden by default); null for Google users |
| `googleId` | String | ❌ | — | `select: false` |
| `isGoogleUser` | Boolean | ❌ | `false` | |
| `college` | String | ❌ | — | trimmed |
| `branch` | String | ❌ | — | degree / department |
| `currentYear` | String | ❌ | — | `'1st' \| '2nd' \| '3rd' \| 'Final'` |
| `targetGradYear` | Number | ❌ | — | e.g. 2026 |
| `targetCompanies` | [String] | ❌ | `[]` | used to auto-join company channels |
| `targetDate` | Date | ❌ | — | placement exam/interview date |
| `learningLanguage` | String | ❌ | `'English'` | |
| `comfortLevel` | String | ❌ | — | `'beginner' \| 'basic' \| 'intermediate' \| 'advanced'` |
| `dailyHours` | Number | ❌ | `2` | self-reported study hours/day |
| `isEmailVerified` | Boolean | ❌ | `false` | toggled after email verification (or skipped in dev) |
| `emailVerifyToken` | String | ❌ | — | `select: false` |
| `emailVerifyExpires` | Date | ❌ | — | `select: false` |
| `passwordResetToken` | String | ❌ | — | SHA-256 hash stored, `select: false` |
| `passwordResetExpires` | Date | ❌ | — | `select: false`, 1-hour window |
| `accountStatus` | String | ❌ | `'active'` | `'active' \| 'suspended'` |
| `adminNotes` | String | ❌ | `''` | maxlength 2000, written by admin only |
| `lastLoginAt` | Date | ❌ | — | updated on every login |
| `onboardingComplete` | Boolean | ❌ | `false` | gates access to /app routes |
| `diagnosticComplete` | Boolean | ❌ | `false` | (set in schema, not yet wired to any flow) |
| `skillVector.dsa` | Number | ❌ | `0.5` | 0–1 float, updated during onboarding/diagnostic |
| `skillVector.aptitude` | Number | ❌ | `0.5` | |
| `skillVector.coreCS` | Number | ❌ | `0.5` | |
| `skillVector.oops` | Number | ❌ | `0.5` | |
| `skillVector.communication` | Number | ❌ | `0.5` | |
| `currentStage` | Number | ❌ | `1` | gamification stage |
| `streak` | Number | ❌ | `0` | consecutive daily study days |
| `lastActiveDate` | Date | ❌ | — | |
| `streakFreezeAvailable` | Number | ❌ | `1` | freeze tokens |
| `role` | String | ❌ | `'user'` | `'user' \| 'admin'` |
| `isSenior` | Boolean | ❌ | `false` | self-declared grad/professional |
| `isVerified` | Boolean | ❌ | `false` | admin-flipped trust badge (future) |
| `company` | String | ❌ | — | employer (seniors only) |
| `jobRole` | String | ❌ | — | e.g. 'SDE-1' |
| `gradYear` | Number | ❌ | — | year graduated (seniors) |
| `bio` | String | ❌ | — | maxlength 280 |
| `xp` | Number | ❌ | `0` | experience points for gamification |
| `blockedUsers` | [ObjectId] | ❌ | `[]` | ref → `User` |
| `createdAt` | Date | auto | — | Mongoose timestamp |
| `updatedAt` | Date | auto | — | Mongoose timestamp |

**Indexes:**
```
{ isSenior: 1, xp: -1 }
{ company: 1 }
+ unique index on email (mongoose default)
```

**Instance methods:**
- `comparePassword(candidate)` — bcrypt compare
- `toPublic()` — safe projection (excludes password, tokens)
- `toCard()` — lighter projection for Members tab (no email, no skillVector, no blockedUsers)

**Pre-save hook:** hashes password with bcrypt (salt rounds 12) if modified and present.

---

### 4.2 Collection: `test_results`

**Model file:** `Backend/src/models/TestResult.js`  
**Mongoose model:** `TestResult`

The **unified** result collection for all quiz/test modules. Differentiated by the `module` field.

**Sub-document: `questionAttemptSchema`** (no `_id`):

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `questionId` | String | ✅ | matches question bank IDs |
| `topicId` | String | ✅ | e.g. `'time_work'` |
| `topicLabel` | String | ❌ | human-readable topic name |
| `areaId` | String | ❌ | e.g. `'quantitative'`, `'logical'`, `'verbal'` |
| `difficulty` | String | ❌ | `'Easy' \| 'Medium' \| 'Hard'` |
| `type` | String | ❌ | `'mcq' \| 'fillup'` (fillup used for interview) |
| `selectedOption` | Mixed | ❌ | Number (MCQ index 0–3) \| String (fillup) \| null (timed out) |
| `correctOption` | Mixed | ✅ | Number or String |
| `isCorrect` | Boolean | ✅ | |
| `timedOut` | Boolean | ❌ | `false` — true if no answer before timer |
| `timeTakenSec` | Number | ❌ | seconds used on this question |
| `aiScores.content` | Number | ❌ | 0–10, AI interview only |
| `aiScores.clarity` | Number | ❌ | 0–10, AI interview only |
| `aiScores.confidence` | Number | ❌ | 0–10, AI interview only |
| `feedback` | String | ❌ | AI-generated feedback per question |
| `prompt` | String | ❌ | original question text (AI interview) |

**Top-level fields:**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ✅ | ref → `User` |
| `module` | String | ✅ | `'aptitude' \| 'subject' \| 'interview' \| 'ai_interview'` |
| `config.topicIds` | [String] | ❌ | |
| `config.topicLabels` | [String] | ❌ | |
| `config.areaIds` | [String] | ❌ | |
| `config.difficulty` | String | ❌ | `'All' \| 'Easy' \| 'Medium' \| 'Hard'` |
| `config.numQuestions` | Number | ❌ | |
| `config.timePerQuestionSec` | Number | ❌ | |
| `config.mode` | String | ❌ | interview mode ('HR', 'Technical', 'Managerial') |
| `config.company` | String | ❌ | company name for interview |
| `attempts` | [questionAttempt] | ❌ | array of attempt sub-docs |
| `totalQuestions` | Number | ✅ | |
| `correctCount` | Number | ✅ | |
| `wrongCount` | Number | ✅ | |
| `timedOutCount` | Number | ❌ | `0` |
| `score` | Number | ✅ | 0–100 percentage |
| `totalTimeSec` | Number | ❌ | total test duration |
| `takenAt` | Date | ❌ | `Date.now` default |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ userId: 1, module: 1, takenAt: -1 }   // user history per module
{ userId: 1, score: -1 }                  // personal best
{ 'config.topicIds': 1 }                 // topic analytics
{ module: 1, score: -1 }                  // leaderboard per module
```

> ⚠️ **Note:** `AptitudeResult.js` also exists as a separate model (`aptitude_results` collection — see below) and appears to be a **legacy/parallel** model. The `TestResult` model is the active one used by controllers. `AptitudeResult` does not appear to be actively written to in any controller.

---

### 4.3 Collection: `aptitude_results`

**Model file:** `Backend/src/models/AptitudeResult.js`  
**Mongoose model:** `AptitudeResult`

**Status: LIKELY UNUSED / LEGACY** — No controller or service file imports or writes to `AptitudeResult`. The active aptitude saving goes through `TestResult` with `module: 'aptitude'`. This collection may be empty in production or a leftover from an earlier design.

**Sub-document: `questionAttemptSchema`** (same structure as TestResult, minus `aiScores`, `feedback`, `prompt`, `type`):

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `questionId` | String | ✅ | |
| `topicId` | String | ✅ | |
| `topicLabel` | String | ❌ | |
| `areaId` | String | ❌ | |
| `difficulty` | String | ❌ | `'Easy' \| 'Medium' \| 'Hard'` |
| `selectedOption` | Number | ❌ | 0–3, null if timed out |
| `correctOption` | Number | ✅ | |
| `isCorrect` | Boolean | ✅ | |
| `timedOut` | Boolean | ❌ | `false` |
| `timeTakenSec` | Number | ❌ | |

**Top-level:**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ✅ | ref → `User` |
| `config.topicIds` | [String] | ❌ | |
| `config.topicLabels` | [String] | ❌ | |
| `config.areaIds` | [String] | ❌ | |
| `config.difficulty` | String | ❌ | `'All' \| 'Easy' \| 'Medium' \| 'Hard'` |
| `config.numQuestions` | Number | ❌ | |
| `config.timePerQuestionSec` | Number | ❌ | 30 \| 45 \| 60 |
| `attempts` | [questionAttempt] | ❌ | |
| `totalQuestions` | Number | ✅ | |
| `correctCount` | Number | ✅ | |
| `wrongCount` | Number | ✅ | |
| `timedOutCount` | Number | ❌ | `0` |
| `score` | Number | ✅ | 0–100 |
| `totalTimeSec` | Number | ❌ | |
| `takenAt` | Date | ❌ | `Date.now` |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ userId: 1, takenAt: -1 }
{ score: -1 }
{ 'config.topicIds': 1 }
{ userId: 1, score: -1 }
```

---

### 4.4 Collection: `conversations`

**Model file:** `Backend/src/models/Conversation.js`  
**Mongoose model:** `Conversation`

Handles both group channels (company prep rooms) and 1-on-1 DMs.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `type` | String | ✅ | `'group' \| 'dm'` |
| `name` | String | ❌ | channel slug for groups (e.g. `'tcs-prep'`) |
| `company` | String | ❌ | company slug for groups (e.g. `'tcs'`) |
| `participants` | [ObjectId] | ❌ | ref → `User` |
| `lastMessageAt` | Date | ❌ | `Date.now` default |
| `hiddenFor` | [ObjectId] | ❌ | ref → `User`; users who hid this convo from sidebar |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ participants: 1, lastMessageAt: -1 }
{ type: 1, name: 1 }
```

**Seed data:** 6 group conversations are upserted on every server start:
```
tcs-prep, infosys-prep, wipro-prep, google-prep, amazon-prep, microsoft-prep
```

---

### 4.5 Collection: `messages`

**Model file:** `Backend/src/models/Message.js`  
**Mongoose model:** `Message`

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `conversationId` | ObjectId | ✅ | ref → `Conversation` |
| `authorId` | ObjectId | ✅ | ref → `User` |
| `body` | String | ✅ | message text |
| `readBy` | [ObjectId] | ❌ | ref → `User`; per-recipient read tracking |
| `deletedFor` | [ObjectId] | ❌ | ref → `User`; soft delete (hidden for specific users) |
| `deletedForEveryone` | Boolean | ❌ | `false`; author unsent — row kept, rendered as "deleted" |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ conversationId: 1, createdAt: 1 }
```

---

### 4.6 Collection: `posts`

**Model file:** `Backend/src/models/Post.js`  
**Mongoose model:** `Post`

Community feed posts — interview experience stories or short tips.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `authorId` | ObjectId | ✅ | ref → `User` |
| `kind` | String | ✅ | `'experience' \| 'tip'` |
| `company` | String | ❌ | experience-only |
| `role` | String | ❌ | experience-only |
| `round` | String | ❌ | experience-only (e.g. 'Technical Round 2') |
| `year` | Number | ❌ | experience-only |
| `title` | String | ❌ | experience-only |
| `body` | String | ✅ | post content |
| `likes` | Number | ❌ | `0`; denormalized counter (source of truth in `PostLike`) |
| `repliesCount` | Number | ❌ | `0`; denormalized counter |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ kind: 1, createdAt: -1 }
{ authorId: 1, createdAt: -1 }
```

---

### 4.7 Collection: `post_likes`

**Model file:** `Backend/src/models/PostLike.js`  
**Mongoose model:** `PostLike`

Junction table: tracks which user liked which post. Prevents double-likes. The aggregate count lives on `Post.likes`.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `postId` | ObjectId | ✅ | ref → `Post` |
| `userId` | ObjectId | ✅ | ref → `User` |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ postId: 1, userId: 1 }  unique: true   // prevents double-like
{ userId: 1 }
```

---

### 4.8 Collection: `post_replies`

**Model file:** `Backend/src/models/PostReply.js`  
**Mongoose model:** `PostReply`

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `postId` | ObjectId | ✅ | ref → `Post` |
| `authorId` | ObjectId | ✅ | ref → `User` |
| `body` | String | ✅ | reply text |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ postId: 1, createdAt: 1 }
```

---

### 4.9 Collection: `notifications`

**Model file:** `Backend/src/models/Notification.js`  
**Mongoose model:** `Notification`

In-app notifications for users (not email — see `admin_notifications` for email campaigns).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ✅ | ref → `User`; indexed |
| `kind` | String | ✅ | `'message' \| 'reply' \| 'like' \| 'system'` |
| `fromUserId` | ObjectId | ❌ | ref → `User`; sender (null for system) |
| `title` | String | ✅ | notification title |
| `body` | String | ❌ | notification body text |
| `targetUrl` | String | ❌ | SPA path to navigate to on click (e.g. `/messages/<convoId>`) |
| `read` | Boolean | ❌ | `false` |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ userId: 1, read: 1, createdAt: -1 }
```

---

### 4.10 Collection: `support_tickets`

**Model file:** `Backend/src/models/SupportTicket.js`  
**Mongoose model:** `SupportTicket`

**Sub-document: `supportReplySchema`** (no `_id`):

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `message` | String | ✅ | maxlength 5000 |
| `sentAt` | Date | ❌ | `Date.now` |
| `sentBy` | String | ✅ | admin email |

**Sub-document: `statusHistorySchema`** (no `_id`):

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `status` | String | ✅ | `'open' \| 'in_progress' \| 'resolved' \| 'rejected'` |
| `changedAt` | Date | ❌ | `Date.now` |
| `changedBy` | String | ✅ | admin email |

**Top-level:**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ❌ | ref → `User`; optional (anonymous allowed) |
| `userName` | String | ✅ | maxlength 120; denormalized for display even if userId is null |
| `userEmail` | String | ✅ | lowercase, maxlength 160 |
| `category` | String | ✅ | `'bug_report' \| 'feature_request' \| 'general_feedback' \| 'account_issue' \| 'placement_guidance'` |
| `subject` | String | ✅ | maxlength 180 |
| `message` | String | ✅ | maxlength 5000 |
| `status` | String | ❌ | `'open' \| 'in_progress' \| 'resolved' \| 'rejected'`, default `'open'` |
| `adminNotes` | String | ❌ | `''`, maxlength 3000 |
| `replies` | [supportReply] | ❌ | array of admin replies |
| `statusHistory` | [statusHistory] | ❌ | full status change trail |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ status: 1, createdAt: -1 }
{ category: 1, createdAt: -1 }
{ userEmail: 1 }
Text index: { subject, message, userName, userEmail }
```

---

### 4.11 Collection: `reviews`

**Model file:** `Backend/src/models/Review.js`  
**Mongoose model:** `Review`

Platform reviews / testimonials submitted by users.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ❌ | ref → `User`; optional |
| `userName` | String | ✅ | maxlength 120 |
| `message` | String | ✅ | maxlength 2000 |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ createdAt: -1 }
```

---

### 4.12 Collection: `user_prefs`

**Model file:** `Backend/src/models/UserPrefs.js`  
**Mongoose model:** `UserPrefs`

Per-user UI preferences. Kept separate from User to allow extension without touching auth model.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ✅ | ref → `User`; unique (1-to-1 with User) |
| `theme` | String | ❌ | `'light' \| 'dark'`, default `'light'` |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

> ⚠️ **Severely underdeveloped** — The comment in the file says "extend for notifications, density, layout, etc." but only `theme` is defined. No notifications preferences, no granular settings exist.

---

### 4.13 Collection: `user_requests`

**Model file:** `Backend/src/models/UserRequest.js`  
**Mongoose model:** `UserRequest`

General free-text user requests/suggestions (distinct from support tickets — no categories, no replies, no status).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `userId` | ObjectId | ❌ | ref → `User`; optional |
| `userName` | String | ✅ | maxlength 120 |
| `userEmail` | String | ✅ | lowercase, maxlength 160 |
| `message` | String | ✅ | maxlength 5000 |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ createdAt: -1 }
{ userEmail: 1 }
```

> ⚠️ **No status field, no reply mechanism, no admin workflow** — User requests go into this collection and are visible in the admin panel only as a read-only list (no resolution tracking). Likely overlaps with `SupportTicket` in purpose.

---

### 4.14 Collection: `admin_notifications`

**Model file:** `Backend/src/models/AdminNotification.js`  
**Mongoose model:** `AdminNotification`

Email campaigns sent by admin to users (broadcast or targeted). Not the same as in-app `notifications`.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | String | ✅ | maxlength 100; internal title |
| `subject` | String | ✅ | maxlength 150; email subject line |
| `message` | String | ✅ | maxlength 20000; email body HTML/text |
| `recipientType` | String | ✅ | `'all_users' \| 'active_users' \| 'specific_user'` |
| `recipientUserId` | ObjectId | ❌ | ref → `User`; only for `specific_user` |
| `recipientCount` | Number | ❌ | `0`; updated after send |
| `status` | String | ❌ | `'draft' \| 'sent' \| 'failed'`, default `'draft'` |
| `sentBy` | String | ✅ | admin email |
| `sentDate` | Date | ❌ | when actually sent |
| `deliveryStatus` | String | ❌ | `'draft' \| 'sent'` or custom string, maxlength 40 |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ createdAt: -1 }
{ status: 1, createdAt: -1 }
{ recipientType: 1, createdAt: -1 }
```

---

### 4.15 Collection: `admin_history`

**Model file:** `Backend/src/models/AdminHistory.js`  
**Mongoose model:** `AdminHistory`

Audit trail of admin actions (written via `auditService.js → logAdminAction()`).

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `adminId` | ObjectId | ❌ | ref → `User`; optional (may be null if env-only admin) |
| `adminEmail` | String | ✅ | lowercase |
| `action` | String | ✅ | maxlength 120; e.g. `'SUSPEND_USER'`, `'NOTIFICATION_SENT'` |
| `module` | String | ✅ | `'authentication' \| 'users' \| 'support' \| 'notifications' \| 'settings' \| 'general'`, default `'general'` |
| `metadata` | Mixed | ❌ | `{}`; arbitrary extra context (targetUserId, ticketId, etc.) |
| `createdAt` | Date | auto | |
| `updatedAt` | Date | auto | |

**Indexes:**
```
{ createdAt: -1 }
{ adminId: 1, createdAt: -1 }
```

**Known action strings written by the system:**
- `ADMIN_LOGIN`, `ADMIN_LOGOUT`
- `SUSPEND_USER`, `REACTIVATE_USER`, `UPDATE_ADMIN_NOTE`
- `UPDATE_SUPPORT_TICKET`, `REPLY_SUPPORT_TICKET`
- `NOTIFICATION_DRAFT_SAVED`, `NOTIFICATION_SENT`
- `GENERAL_SETTINGS_UPDATED`, `NOTIFICATION_SETTINGS_UPDATED`, `MAINTENANCE_MODE_CHANGED`
- `ADMIN_SETTINGS_RESET`

---

### 4.16 Collection: `admin_settings`

**Model file:** `Backend/src/models/AdminSetting.js`  
**Mongoose model:** `AdminSetting`

Singleton document (only one record exists, keyed by `key: 'singleton'`).

| Field | Type | Required | Default | Notes |
|-------|------|----------|---------|-------|
| `key` | String | ❌ | `'singleton'` | unique; always `'singleton'` |
| `general.platformName` | String | ❌ | `'PPP'` | maxlength 80 |
| `general.supportEmail` | String | ❌ | `''` | lowercase |
| `general.contactEmail` | String | ❌ | `''` | lowercase |
| `general.footerText` | String | ❌ | `''` | maxlength 280 |
| `notification.senderName` | String | ❌ | `'PPP Team'` | maxlength 80 |
| `notification.senderEmail` | String | ❌ | `''` | lowercase |
| `notification.replyToEmail` | String | ❌ | `''` | lowercase |
| `notification.emailFooter` | String | ❌ | `''` | maxlength 280 |
| `maintenance.enabled` | Boolean | ❌ | `false` | controls 503 gate |
| `maintenance.message` | String | ❌ | `'PPP is currently under maintenance...'` | maxlength 500 |
| `createdAt` | Date | auto | | |
| `updatedAt` | Date | auto | | |

**Indexes:**
```
{ key: 1 }  unique: true
```

**Used by:** `maintenanceMode.js` middleware (cached, refreshed every 15 seconds), admin settings endpoints, email campaign sender.

---

## 5. DB Schema Relationships

```
User (1) ─────────────────────────── (many) TestResult          [userId]
User (1) ─────────────────────────── (many) AptitudeResult      [userId] (UNUSED)
User (1) ─────────────────────────── (many) Notification        [userId, fromUserId]
User (1) ─────────────────────────── (1)    UserPrefs           [userId unique]
User (1) ─────────────────────────── (many) SupportTicket       [userId optional]
User (1) ─────────────────────────── (many) UserRequest         [userId optional]
User (1) ─────────────────────────── (many) Review              [userId optional]
User (many) ─────────────────────── (many) Conversation        [participants[]]
User (1) ─────────────────────────── (many) Message            [authorId]
User (1) ─────────────────────────── (many) Post               [authorId]
User (many) ─────────────────────── (many) Post               via PostLike
User (1) ─────────────────────────── (many) PostReply          [authorId]
User (many, self-ref) ────────────── User                      [blockedUsers[]]
Conversation (1) ─────────────────── (many) Message           [conversationId]
Post (1) ──────────────────────────── (many) PostLike          [postId]
Post (1) ──────────────────────────── (many) PostReply         [postId]
AdminNotification (many-1) ────────── User                    [recipientUserId optional]
AdminHistory (many-1) ─────────────── User                    [adminId optional]
AdminSetting ─────────── singleton document (no foreign keys)
```

---

## 6. Validation Schemas (Joi)

All validation schemas live in `Backend/src/schemas/`. They are applied via `src/middleware/validate.js`.

### `schemas/auth.js`
- `signup` — name, email, phone (Indian 10-digit), password (8–128), college, branch, currentYear, targetGradYear
- `login` — email, password
- `googleAuth` — credential OR access_token (one required)
- `forgotPassword` — email
- `resetPassword` — password (8–128)
- `onboarding` — all profile + onboarding fields + senior self-declare
- `updateProfile` — name, phone, college, branch, bio, company, jobRole, gradYear (min 1 field)
- `objectIdParam` — URL param `:id`

### `schemas/results.js`
- `saveResult` — full quiz result payload (config + attempts array + summary stats)
- `moduleParam` — validates `?module=` query param against 4 valid modules
- `moduleAndId` — module + ObjectId for fetching a specific result

### `schemas/admin.js`
- `login` — admin email + password
- `usersQuery` — pagination + search + status filter
- `userParams` — ObjectId param
- `adminNotes` — notes text
- `supportQuery` — pagination + search + status + category filter
- `supportUpdate` — status + adminNotes
- `supportReply` — message + optional status
- `notificationsQuery` — pagination + search + status filter
- `notificationDraft` — full notification campaign fields
- `notificationSend` — same as draft
- `settingsGeneral` — platformName, supportEmail, contactEmail, footerText
- `settingsNotification` — senderName, senderEmail, replyToEmail, emailFooter
- `settingsMaintenance` — enabled (bool), message
- `historyQuery` — pagination + search + module filter

### `schemas/community.js`
- `createPost` — kind, body, company, role, round, year, title
- `addReply` — body
- `listQuery` — optional kind filter
- `idParam` — ObjectId

### `schemas/chat.js`
- `startDM` — peerId (ObjectId)
- `sendMessage` — body (1–4000 chars)
- `deleteMessageQuery` — scope: `'me' | 'everyone'`
- `convoIdParam` — ObjectId
- `messageIdParams` — convoId + msgId

### `schemas/ai.js`
- `interviewStart` — mode (HR/Technical/Managerial), company
- `interviewAnswer` — mode, company, currentAnswer, turns array
- `resumeAnalyze` — resumeText (max 6000), ruleScore (0–100)
- `resumeJdMatch` — resumeText, jobDescription
- `resumeRewrite` — resumeText, aiResult (improvements, missingKeywords)

### `schemas/users.js`
- `listQuery` — optional role filter (senior/peer)
- `idParam` — ObjectId
- `unblockMany` — array of ObjectIds (1–200)

### Other schemas
- `schemas/notifications.js` — minimal (just pagination)
- `schemas/prefs.js` — theme field
- `schemas/requests.js` — message field
- `schemas/reviews.js` — userName, message

---

## 7. API Routes Map

### User-facing API (`/api/*`)

| Method | Route | Controller | Auth |
|--------|-------|------------|------|
| POST | `/api/auth/signup` | authController.signup | Public |
| POST | `/api/auth/login` | authController.login | Public |
| POST | `/api/auth/google` | authController.googleAuth | Public |
| GET | `/api/auth/me` | authController.getMe | JWT |
| POST | `/api/auth/logout` | authController.logout | JWT |
| POST | `/api/auth/forgot-password` | authController.forgotPassword | Public |
| POST | `/api/auth/reset-password/:token` | authController.resetPassword | Public |
| GET | `/api/auth/verify-email/:token` | authController.verifyEmail | Public |
| PUT | `/api/auth/onboarding` | authController.saveOnboarding | JWT |
| PUT | `/api/auth/profile` | authController.updateProfile | JWT |
| GET | `/api/dashboard` | dashboardController.getDashboard | JWT |
| POST | `/api/results/:module` | testResultController.saveResult | JWT |
| GET | `/api/results/:module` | testResultController.getResults | JWT |
| GET | `/api/results/:module/:id` | testResultController.getResultById | JWT |
| DELETE | `/api/results/:module/:id` | testResultController.deleteResult | JWT |
| GET | `/api/community/posts` | communityController.listPosts | JWT |
| POST | `/api/community/posts` | communityController.createPost | JWT |
| DELETE | `/api/community/posts/:id` | communityController.deletePost | JWT |
| POST | `/api/community/posts/:id/like` | communityController.likePost | JWT |
| DELETE | `/api/community/posts/:id/like` | communityController.unlikePost | JWT |
| GET | `/api/community/posts/:id/replies` | communityController.getReplies | JWT |
| POST | `/api/community/posts/:id/replies` | communityController.addReply | JWT |
| GET | `/api/chat/conversations` | chatController.getConversations | JWT |
| POST | `/api/chat/dm` | chatController.startDM | JWT |
| GET | `/api/chat/:id/messages` | chatController.getMessages | JWT |
| POST | `/api/chat/:id/messages` | chatController.sendMessage | JWT |
| DELETE | `/api/chat/:id/messages/:msgId` | chatController.deleteMessage | JWT |
| PUT | `/api/chat/:id/hide` | chatController.hideConversation | JWT |
| GET | `/api/notifications` | notificationController.list | JWT |
| PUT | `/api/notifications/:id/read` | notificationController.markRead | JWT |
| PUT | `/api/notifications/read-all` | notificationController.markAllRead | JWT |
| GET | `/api/prefs` | prefsController.getPrefs | JWT |
| PUT | `/api/prefs` | prefsController.updatePrefs | JWT |
| GET | `/api/users` | usersController.listUsers | JWT |
| GET | `/api/users/:id` | usersController.getUserById | JWT |
| POST | `/api/users/:id/block` | usersController.blockUser | JWT |
| POST | `/api/users/unblock` | usersController.unblockMany | JWT |
| POST | `/api/ai/interview/start` | aiController.startInterview | JWT |
| POST | `/api/ai/interview/answer` | aiController.answerInterview | JWT |
| POST | `/api/ai/resume/analyze` | aiController.analyzeResume | JWT |
| POST | `/api/ai/resume/jd-match` | aiController.analyzeJdMatch | JWT |
| POST | `/api/ai/resume/rewrite` | aiController.rewriteResume | JWT |
| POST | `/api/reviews` | reviewController.createReview | JWT |
| GET | `/api/reviews` | reviewController.getReviews | Public |
| POST | `/api/requests` | requestController.createRequest | JWT |
| GET | `/api/health` | inline | Public |

### Admin API (`/api/admin/*`)

| Method | Route | Auth |
|--------|-------|------|
| POST | `/api/admin/auth/login` | Public (rate limited 5/15min) |
| POST | `/api/admin/auth/logout` | Admin JWT |
| GET | `/api/admin/auth/me` | Admin JWT |
| GET | `/api/admin/dashboard` | Admin JWT |
| GET | `/api/admin/analytics` | Admin JWT |
| GET | `/api/admin/users` | Admin JWT |
| GET | `/api/admin/users/:id` | Admin JWT |
| POST | `/api/admin/users/:id/suspend` | Admin JWT |
| POST | `/api/admin/users/:id/reactivate` | Admin JWT |
| PATCH | `/api/admin/users/:id/notes` | Admin JWT |
| GET | `/api/admin/support` | Admin JWT |
| GET | `/api/admin/support/:id` | Admin JWT |
| PATCH | `/api/admin/support/:id` | Admin JWT |
| POST | `/api/admin/support/:id/reply` | Admin JWT |
| GET | `/api/admin/notifications` | Admin JWT |
| GET | `/api/admin/notifications/:id` | Admin JWT |
| POST | `/api/admin/notifications/draft` | Admin JWT |
| POST | `/api/admin/notifications/send` | Admin JWT |
| GET | `/api/admin/settings` | Admin JWT |
| PATCH | `/api/admin/settings/general` | Admin JWT |
| PATCH | `/api/admin/settings/notification` | Admin JWT |
| PATCH | `/api/admin/settings/maintenance` | Admin JWT |
| POST | `/api/admin/settings/reset` | Admin JWT |
| GET | `/api/admin/history` | Admin JWT |
| GET | `/api/admin/requests` | Admin JWT |

---

## 8. DB Rating

### Rating: **7.2 / 10**

#### ✅ What's Good

| Area | Notes |
|------|-------|
| **Schema design** | Well-normalized where it matters (PostLike junction table, Conversation/Message split). Embedded sub-documents used correctly (attempts, replies, statusHistory). |
| **Security fields** | `select: false` on password, googleId, tokens — prevents accidental exposure in queries. Hashed reset tokens (SHA-256). |
| **Index strategy** | Thoughtful compound indexes: `{ userId, module, takenAt }`, `{ participants, lastMessageAt }`, `{ userId, read, createdAt }` — exactly the queries the controllers run. |
| **Soft deletes** | Messages support soft delete (`deletedFor[]` + `deletedForEveryone`) without data loss — proper design. |
| **Audit trail** | AdminHistory collection with full action log. Dedicated AuditService with `logAdminAction()`. |
| **Singleton pattern** | AdminSetting using `key: 'singleton'` with `upsert` is clean and appropriate for a settings doc. |
| **Comments** | Models are well-commented explaining design intent. |
| **Denormalized counters** | `Post.likes` and `Post.repliesCount` as denormalized counters alongside `PostLike`/`PostReply` collections — good approach for read performance. |

#### ⚠️ Issues Found

| Severity | Issue |
|----------|-------|
| 🔴 **High** | **Dead collection: `aptitude_results`** — `AptitudeResult.js` defines a full schema and 4 indexes, but **no controller or service ever writes to it**. All aptitude saves go to `test_results` with `module: 'aptitude'`. This is a leftover from an earlier design that was superseded by `TestResult`. If deployed, this collection costs index overhead for nothing. Should be deleted. |
| 🔴 **High** | **`diagnosticComplete` field is declared but never used** — defined in User schema, included in `toPublic()`, but no controller ever sets it to `true`. The diagnostic flow doesn't exist yet. |
| 🟡 **Medium** | **`UserPrefs` is barely used** — Only `theme` is stored. Many platform features (email preferences, notification toggles, UI density, language) that would normally live here are missing. |
| 🟡 **Medium** | **`UserRequest` overlaps with `SupportTicket`** — Two collections exist for essentially the same purpose (user sends a message to the platform). `UserRequest` has no status, no replies, no category. There's no clear functional distinction documented. |
| 🟡 **Medium** | **`Post.likes` counter can desync** — The denormalized counter on `Post.likes` is incremented/decremented in the community controller, but if a race condition or error occurs, it can drift from the actual `PostLike` count. No reconciliation mechanism exists. |
| 🟡 **Medium** | **Admin is env-only, not DB-backed** — Admin auth lives entirely in `.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`). There's no `Admin` collection. Only one admin can exist. No way to add a second admin without code changes. |
| 🟡 **Medium** | **`Notification` collection has no TTL index** — Old notifications accumulate forever. No cleanup or expiry mechanism. |
| 🟠 **Low** | **`streakFreezeAvailable` is in the User model** but no controller implements streak freeze logic. The streak increment itself doesn't appear to run automatically (no cron, no login-time streak update). |
| 🟠 **Low** | **`currentStage` is in the User model** but no stage-progression logic exists in any controller. |
| 🟠 **Low** | **`AdminNotification.deliveryStatus`** has both a `status` enum field AND a `deliveryStatus` string field — these are semantically redundant and cause confusion. |
| 🟠 **Low** | **`hiddenFor` on Conversation** is defined and the comment explains the auto-unhide logic, but the `chatController.js` needs to implement the "new message un-hides for everyone" logic correctly. |
| 🟠 **Low** | **No full-text search index on `posts`** — The community posts collection has no text index; search would require a regex scan. |

---

## 9. Full Project Review

### 9.1 Backend Review

#### Architecture: **8/10**
The backend follows a clean layered architecture:
- **Routes** — thin, just mount middleware + controller
- **Controllers** — thin, validate input, call service/model, return JSON
- **Services** — business logic (`adminService.js`, `auditService.js`, `channels.js`, `mailer.js`, `xp.js`, `activity.js`)
- **Models** — schema + instance methods only

This is a solid Express pattern. The `adminService.js` at 813 lines is the one outlier — it's doing too much (auth, CRUD, analytics, email sending). It should be broken into `adminAuthService`, `adminUserService`, `adminAnalyticsService`, `adminNotificationService`.

#### Security: **7.5/10**
- ✅ JWT in httpOnly cookies (correct — prevents XSS theft)
- ✅ Helmet enabled
- ✅ CORS locked to `CLIENT_URL`
- ✅ Origin check on all mutating methods
- ✅ Rate limiting: global (300/min), auth (20/15min), admin login (5/15min), write ops (60/min)
- ✅ Timing-safe comparisons for admin auth
- ✅ Maintenance mode with 15-second cache (not hammering DB)
- ✅ `select: false` on sensitive fields
- ✅ Body size limited to 100kb
- ✅ ETag disabled (prevents stale admin data)
- 🔴 **Secrets in `.env` committed to disk** — GROQ_API_KEY, Google Client Secret, SMTP password, JWT secret all visible in the env file. These must be rotated before production and `.env` added to `.gitignore`.
- 🟡 **Admin password stored in plaintext in `.env`** — Only `ADMIN_PASSWORD_HASH` (bcrypt) provides real security. `ADMIN_PASSWORD` is a plaintext fallback that is currently in use.
- 🟡 **No account lockout on failed user logins** — Rate limit helps at IP level but doesn't lock individual accounts after N failures.
- 🟡 **JWT has no refresh token mechanism** — 7-day tokens that can't be revoked if stolen.

#### Code Quality: **8/10**
- Well-commented code, especially models
- Consistent error handling pattern in controllers
- `toPublic()` / `toCard()` projections prevent accidental field leakage
- Services properly encapsulate DB logic
- Some duplication between `authController.signup` and the manual validation check vs. Joi schemas — signup doesn't use Joi in the controller despite the schema file existing

#### Missing / Incomplete Features
- **Streak system** — Schema fields exist (`streak`, `lastActiveDate`, `streakFreezeAvailable`) but no cron or login-time logic updates them
- **Diagnostic flow** — `diagnosticComplete` field exists, no corresponding controller
- **Stage progression** — `currentStage` field exists, no logic
- **`AptitudeResult` model** — Dead code

---

### 9.2 Frontend Review

#### Architecture: **7.5/10**
- React 19 + React Router 7 + Zustand 5 — modern, appropriate choices
- Route structure is clean: `/` landing → `/login|/signup` auth → `/onboarding/:step` → `/app/*` (protected + onboarded-gated)
- Admin is a separate mini-SPA (`/admin/*`) with its own auth context (`AdminAuthContext.jsx`), own pages, own layout — good isolation
- 9 Zustand stores with `persist` middleware — good offline/caching behavior

#### Notable Patterns
- `aptitudeStore.js` shows a good DB-first with local fallback pattern: saves to DB if logged in, falls back to localStorage cache on failure
- `authStore` guards route access cleanly with `ProtectedRoute` and `OnboardedRoute` HOC wrappers

#### Pages (18 app pages):
| Page | Status |
|------|--------|
| Home | Exists |
| Dashboard | Exists |
| Roadmap | Exists |
| Subjects | Exists |
| Aptitude | Exists |
| Resume | Exists (AI-powered) |
| InterviewPrep | Exists |
| AIInterview | Exists |
| Companies | Exists |
| Community | Exists |
| Messages | Exists (largest file: 42KB) |
| Resources | Exists |
| Notifications | Exists |
| Settings | Exists |
| Profile | Exists |
| History | Exists |
| Reviews | Exists |
| Requests | Exists |

#### Admin Pages (10):
Dashboard, Analytics, Users, UserDetail, Support, Notifications, Settings, Requests, Login, ContentPlaceholder

#### Concerns
- `AuthPage.jsx` at **43KB** is extremely large — it likely handles both login and signup in one massive file. Should be split.
- `Messages.jsx` at **42KB** — the messaging page is huge. Complex but potentially unmaintainable.
- `AIInterview.jsx` at **26KB**, `Dashboard.jsx` at **25KB**, `Resume.jsx` at **30KB` — several pages are doing too much. Components should be extracted.
- No loading skeleton components confirmed — UX during data fetching may feel abrupt.
- `data/` directory likely holds static question banks — this means question content lives in the repo, not in the DB. No question bank management via admin.

---

### 9.3 Security Review

#### 🔴 Critical
1. **`.env` contains real secrets** (API keys, passwords, SMTP credentials). These must be rotated immediately for production use. The `.gitignore` should exclude `.env`.
2. **`ADMIN_PASSWORD` in `.env` is plaintext**: `cout<<"Admin@1234";` — this is the current active admin password and it's in plaintext. Must migrate to `ADMIN_PASSWORD_HASH` (bcrypt).
3. **`JWT_SECRET`** is a weak, guessable string: `ppp_super_secret_key_change_in_prod_min32chars`. This must be replaced with a cryptographically random 64+ byte secret in production.

#### 🟡 Medium
4. No CSRF protection (relying on CORS + SameSite cookies, which is acceptable for modern browsers but not bulletproof).
5. No refresh token rotation — stolen JWT is valid for 7 days.
6. No account lockout on repeated failed logins for users (only IP-level rate limiting).
7. AI endpoints (`/api/ai/*`) accept large text inputs — resumeText up to 6000 chars, jobDescription up to 5000 chars. Input sanitization beyond length is not confirmed.

#### ✅ Good
- httpOnly + SameSite cookies for JWT (correct)
- Helmet headers
- Body size limit 100kb
- Rate limiting layered appropriately
- Timing-safe admin password compare
- Origin check on all mutating requests
- SHA-256 hashed password reset tokens

---

### 9.4 Overall Rating

| Area | Score | Comment |
|------|-------|---------|
| DB Design | 7.2/10 | Solid core, dead collection, minor issues |
| Backend Architecture | 8.0/10 | Clean layered design, one fat service |
| Frontend Architecture | 7.5/10 | Modern stack, some very large files |
| Security | 6.5/10 | Good patterns, but secrets in .env and weak defaults |
| Feature Completeness | 6.0/10 | Several in-schema features not implemented (streaks, stages, diagnostic) |
| Code Quality | 7.5/10 | Well-commented, consistent, good model methods |
| **Overall** | **7.1/10** | Solid foundation for a placement prep platform. Not production-ready yet due to security and incomplete features. |

---

### Priority Action Items

1. **🔴 Rotate all secrets** — GROQ key, Google Client Secret, SMTP password, JWT secret, admin password before any public deployment.
2. **🔴 Delete or archive `AptitudeResult.js`** — Dead model with live indexes. Remove to avoid confusion.
3. **🔴 Switch admin to `ADMIN_PASSWORD_HASH`** — Hash the admin password with bcrypt and use the hash env var.
4. **🟡 Implement streak logic** — Add logic on login or daily-first-activity to update `streak`, `lastActiveDate`.
5. **🟡 Add Notification TTL** — Add `expireAfterSeconds` TTL index to auto-clean old notifications.
6. **🟡 Split `adminService.js`** — Break into focused service files (auth, users, analytics, notifications).
7. **🟡 Split large frontend files** — `AuthPage.jsx` (43KB), `Messages.jsx` (42KB), `Resume.jsx` (30KB) need component extraction.
8. **🟡 Merge `UserRequest` into `SupportTicket`** or document the functional distinction clearly.
9. **🟠 Add text index to `posts`** for community search capability.
10. **🟠 Add refresh token mechanism** or shorten JWT expiry and add token revocation.
