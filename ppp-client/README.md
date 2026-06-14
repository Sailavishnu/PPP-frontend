# 🖥️ PPP — Frontend Client

> The React frontend for the Placement Preparation Platform (PPP), providing a modern, responsive, and AI-integrated experience for students.

## 🛠 Tech Stack

- **Core**: React 19, Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Icons**: Lucide React / React Icons

## 📁 Folder Structure

```
src/
├── assets/         # Static assets like images and SVG icons
├── components/     # Reusable UI components (buttons, modals, cards)
├── context/        # React contexts (e.g., Theme context)
├── hooks/          # Custom hooks for logic separation
├── pages/          # Route-level components (Dashboard, Chat, AI)
├── services/       # Axios API wrappers (authService, userService)
├── store/          # Zustand global state (uiStore, authStore)
└── utils/          # Helper functions and formatters
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation
1. Clone the repo and navigate to the frontend directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 🔐 Environment Variables

Ensure the following variables are present in your `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## 📜 Available Scripts

- `npm run dev` — Starts the dev server
- `npm run build` — Builds the app for production
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs ESLint

## 🌐 Key Pages
- `/login` & `/register` — Authentication Flow
- `/app/dashboard` — Main User Dashboard
- `/app/ai-interview` — Groq AI-powered Mock Interviews
- `/app/resume` — Resume Analysis and JD Matching
- `/app/chat` — Real-time Community Chat
- `/admin` — Admin Control Panel
