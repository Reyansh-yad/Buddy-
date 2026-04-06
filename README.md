# Buddy AI — AI-Powered Learning Platform

Buddy AI is a full-stack Next.js platform where users boost their growth through AI-powered chat, 3D visual learning, smart notes, and instant explanations of complex topics.

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 **AI Chat Buddy** | Chat with an AI tutor in Teacher or Friend mode. Ask anything, get clear explanations with real-world analogies. Supports voice input. |
| 📝 **Smart Notes** | Create and manage notes. Use AI to Enhance, Simplify, Summarize, or generate Quiz questions from any note. |
| 🌐 **3D Visual Learning** | Interactive 3D models for Atom Structure, Solar System, DNA Helix, Neural Network, Sound Wave, and Crystal Lattice — powered by React Three Fiber. |
| ⚡ **AI Explainer** | Paste any complex topic and get it explained in your chosen format: Simple, Visual, Bullet Points, or Detailed. |
| 📊 **Dashboard** | Track topics explored, notes created, AI chats, and learning streaks. Quick access to all features. |

## 🚀 Getting Started

### 1. Clone and install

```bash
npm install
```

### 2. Add your OpenAI API key

```bash
cp .env.example .env.local
# Edit .env.local and set your OPENAI_API_KEY
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

> **Note:** The app works without an API key — all pages and the 3D viewer are fully functional. AI features show a demo message until an API key is configured.

## 🛠 Tech Stack

- **Next.js 15** — App Router, Server Components, API Routes
- **React Three Fiber + Drei** — 3D interactive visualizations
- **Tailwind CSS** — Utility-first styling with custom dark theme
- **OpenAI SDK** — GPT-4o-mini for chat, explanations, and note enhancement
- **Lucide React** — Icon library

## 📁 Project Structure

```
src/
├── app/
│   ├── page.js              # Landing/Home page
│   ├── dashboard/page.js    # Learning dashboard
│   ├── chat/page.js         # AI Chat with voice input
│   ├── notes/page.js        # Smart Notes editor
│   ├── visualize/page.js    # 3D Visual Learning
│   └── api/
│       ├── chat/route.js    # AI Chat API
│       ├── explain/route.js # Topic Explanation API
│       └── notes/route.js   # Notes AI API
├── components/
│   ├── Navbar.js            # Responsive navigation
│   └── Scene3D.js           # All 3D scenes (Three.js)
└── app/globals.css          # Global styles & utilities
```

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | Your OpenAI API key (required for AI features) |
| `OPENAI_MODEL` | Model to use (default: `gpt-4o-mini`) |

