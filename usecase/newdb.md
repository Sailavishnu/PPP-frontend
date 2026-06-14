# PPP Database Schema Guide

This guide provides a practical overview of the active database collections in the application. It explains **why** each schema exists, how it is used across the platform, and lists the key attributes stored inside them.

---

## 1. Core Platform Models

### `User`
**Use Case:** The central hub for all user data. It handles authentication (login/signup), stores the user's public profile, tracks their gamification progress (XP, streaks), and saves their aesthetic preferences.
**Key Attributes:**
- **Auth:** `email`, `password` (hashed), `googleId`
- **Profile:** `name`, `college`, `branch`, `phone`, `bio`, `theme` (light/dark)
- **Gamification:** `xp`, `streak`, `currentStage`, `skillVector` (DSA, aptitude, etc.)
- **Status:** `role` (user/admin), `accountStatus`, `isSenior`

### `TestResult`
**Use Case:** Stores the final performance metrics after a user completes any test (Aptitude, Subject, Interview, or AI Interview). This data is queried to build the user's Dashboard charts and track their readiness score. It deliberately excludes per-question attempts to keep the database extremely fast and space-efficient.
**Key Attributes:**
- `userId` (Link to User)
- `module` (aptitude | subject | interview | ai_interview)
- `score`, `correctCount`, `totalQuestions`, `totalTimeSec`
- `takenAt`

---

## 2. Community Models

### `InterviewExperience`
**Use Case:** Powers the Community section. When a user completes a real-world interview, they can publish their story here. It is stored globally so all other users on the platform can read it, learn from it, and search for specific companies.
**Key Attributes:**
- `userId` (Link to Author)
- `company`, `role`
- `experienceText`, `tags`
- `createdAt`

### `QuickTip`
**Use Case:** Also sits in the Community section. Allows users to drop bite-sized advice, cheat sheets, or motivational pointers. Like interview experiences, these are public and broadcasted to everyone.
**Key Attributes:**
- `userId` (Link to Author)
- `title`, `category`, `tipContent`
- `createdAt`

---

## 3. Real-Time Chat Models

### `Conversation`
**Use Case:** Acts as a container for direct messages (1-on-1 DMs) between two specific users. It is used to populate the chat sidebar, showing who you are talking to and who sent the last message.
**Key Attributes:**
- `participants` (Array of 2 User IDs)
- `lastMessageAt`
- `hiddenFor` (Array of users who have "cleared" or hidden this chat from their view)

### `Message`
**Use Case:** Stores the actual text messages sent inside a Conversation. For maximum efficiency, this collection enforces a strict 500-message limit per chat; any message beyond 500 is automatically deleted. 
**Key Attributes:**
- `conversationId` (Link to Conversation)
- `authorId` (Link to Sender)
- `body` (The actual text)
- `readBy`, `deletedFor`, `deletedForEveryone`

---

## 4. Feedback & Notifications

### `Notification`
**Use Case:** Powers the in-app bell icon. It alerts users when someone sends them a message or interacts with them. To save space, notifications are instantly deleted from the database the moment the user clicks/reads them.
**Key Attributes:**
- `userId` (Link to User receiving it)
- `kind` (message, system, etc.)
- `title`, `body`, `targetUrl` (where to navigate when clicked)

### `SupportTicket`
**Use Case:** A private channel for users to report bugs, ask for help, or dispute platform issues. Admins read and resolve these via the Admin Panel.
**Key Attributes:**
- `userName`, `userEmail`, `category`, `subject`, `message`
- `status` (open/resolved), `replies` (Admin responses)

### `Review`
**Use Case:** Users can submit testimonials about how much they love the app. These are stored here and can be showcased publicly on a landing page.
**Key Attributes:**
- `userName`, `message`

---

## 5. Admin Utilities

### `AdminHistory`
**Use Case:** An audit log. Every time an admin bans a user, deletes a post, or changes a setting, it is silently recorded here so platform owners can review admin activity.
**Key Attributes:**
- `adminEmail`, `action`, `module`, `metadata`

### `AdminNotification`
**Use Case:** When admins want to send out a mass email (like a newsletter or platform update) to users, they draft it here. The system processes these drafts and blasts them to user inboxes.
**Key Attributes:**
- `title`, `subject`, `message`, `recipientType`, `status`

### `AdminSetting`
**Use Case:** A global configuration file stored in the database. It allows admins to flip a switch to turn on "Maintenance Mode" or update support contact info without redeploying the code.
**Key Attributes:**
- `maintenance` (enabled, message)
- `general` (platformName, supportEmail)
- `notification` (senderName, senderEmail)
