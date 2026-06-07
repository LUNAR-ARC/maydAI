# maydAI

> A situational health and wellness advisor with AI-powered medicine identification — built as a full-stack web application with five specialized advisory modules.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [How to Run](#how-to-run)
- [Module Reference](#module-reference)
- [Scanner Modes](#scanner-modes)
- [API Routes](#api-routes)
- [Design System](#design-system)
- [Known Considerations](#known-considerations)

---

## Overview

maydAI is a conversational health companion that helps users navigate everyday wellness decisions. It combines natural language advisory across five health domains with a multi-mode medicine identification scanner powered by vision AI.

The application is built as a single-page frontend served alongside a Node.js/Express REST API backend. All AI inference runs through the Groq SDK, using separate models for text and vision tasks.

---

## Features

- **Five advisory modules** — Pharmacy, Scanner, Home Remedies, Urgent Care, and Mind & Mood, each with its own tailored AI context and UI
- **Multi-mode medicine scanner** — Scan Only, Describe Only, or Scan + Describe combined mode for best-guess identification with confidence caveats
- **Animated tab UI** — Curved gradient canvas animation that updates per active module
- **Glassmorphism interface** — Dark flat background with layered glass-effect cards
- **Vision AI integration** — Separate vision model for image-based medicine identification
- **Centralized backend config** — Single Groq config layer imported across all route files

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, Vanilla JS, CSS3 (single-file `index.html`) |
| Backend | Node.js, Express |
| AI SDK | Groq SDK |
| Text model | `llama-3.3-70b-versatile` |
| Vision model | `meta-llama/llama-4-scout-17b-16e-instruct` |
| Fonts | Cormorant Garamond (display), Jost (body) |
| Runtime | Windows (PowerShell) / Node.js |

---

## Project Structure

```
maydai/
│
├── index.html                  # Single-file frontend (all tabs, styles, JS)
│
├── server.js                   # Express entry point, mounts all routes
│
├── config/
│   └── groq.js                 # Groq SDK client initialization (API key, exports)
│
├── routes/
│   ├── pharmacy.js             # /api/pharmacy — drug info, interactions, dosage
│   ├── scanner.js              # /api/scanner — vision AI medicine identification
│   ├── remedies.js             # /api/remedies — home remedy suggestions
│   ├── urgentcare.js           # /api/urgentcare — triage and symptom assessment
│   └── mood.js                 # /api/mood — mental wellness and emotional support
│
├── prompts.js                  # System prompts for all five modules
│
├── .env                        # Environment variables (not committed)
├── .gitignore
└── package.json
```

---

## Prerequisites

Before running maydAI, ensure the following are installed:

- **Node.js** v18 or higher — [https://nodejs.org](https://nodejs.org)
- **npm** v9 or higher (bundled with Node.js)
- A **Groq API key** — [https://console.groq.com](https://console.groq.com)

Verify your environment:

```powershell
node -v
npm -v
```

---

## Environment Setup

1. In the project root (`C:\Users\mrnee\Downloads\maydai`), create a `.env` file:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=3000
```

2. Make sure `.env` is listed in `.gitignore` — never commit your API key.

---

## How to Run

### 1. Navigate to the project directory

```powershell
cd C:\Users\mrnee\Downloads\maydai
```

### 2. Install dependencies

```powershell
npm install
```

This installs Express, the Groq SDK, dotenv, and any other declared dependencies from `package.json`.

### 3. Start the backend server

```powershell
node server.js
```

You should see output confirming the server is running:

```
maydAI server running on http://localhost:3000
```

### 4. Open the application

Open your browser and navigate to:

```
http://localhost:3000
```

The Express server serves `index.html` as the root response. All five tabs will be available immediately.

---

### Development Mode (optional — auto-restart on changes)

If you want the server to restart automatically when you edit backend files, install `nodemon` globally:

```powershell
npm install -g nodemon
```

Then run:

```powershell
nodemon server.js
```

---

### Troubleshooting

| Issue | Fix |
|---|---|
| `Cannot find module 'groq-sdk'` | Run `npm install` again in the project root |
| `Error: GROQ_API_KEY is not defined` | Check that `.env` exists and has the correct key |
| Port 3000 already in use | Change `PORT` in `.env` to `3001` or kill the conflicting process |
| Scanner returns no result | Ensure the image is clear and well-lit; try Describe Only mode as fallback |
| Route 404 errors | Confirm `server.js` correctly mounts all five route files under `/api/` |

---

## Module Reference

| Tab | Route | Model | Description |
|---|---|---|---|
| Pharmacy | `POST /api/pharmacy` | llama-3.3-70b-versatile | Drug information, dosage guidance, interaction checks |
| Scanner | `POST /api/scanner` | llama-4-scout-17b (vision) | Image-based medicine identification |
| Home Remedies | `POST /api/remedies` | llama-3.3-70b-versatile | Natural and home-based remedy suggestions |
| Urgent Care | `POST /api/urgentcare` | llama-3.3-70b-versatile | Symptom triage and when-to-seek-care guidance |
| Mind & Mood | `POST /api/mood` | llama-3.3-70b-versatile | Emotional wellness and mental health support |

---

## Scanner Modes

The Scanner module supports three identification modes to handle varying input quality:

| Mode | Input Used | Best For |
|---|---|---|
| **Scan Only** | Image alone | Clear, well-lit photos of labeled medicine |
| **Describe Only** | Text description alone | When no image is available |
| **Scan + Describe** | Image + text combined | Ambiguous images; highest accuracy |

The AI is instructed to always commit to a best-guess identification with a confidence note, rather than refusing ambiguous input.

---

## API Routes

All routes accept `application/json` POST bodies and return JSON responses.

### Pharmacy
```
POST /api/pharmacy
Body: { "message": "What is the dosage for ibuprofen?" }
```

### Scanner
```
POST /api/scanner
Body: { "mode": "scan+describe", "image": "<base64>", "description": "round white pill" }
```

### Home Remedies
```
POST /api/remedies
Body: { "message": "What helps with a sore throat at home?" }
```

### Urgent Care
```
POST /api/urgentcare
Body: { "message": "I have chest tightness and shortness of breath" }
```

### Mind & Mood
```
POST /api/mood
Body: { "message": "I've been feeling very anxious lately" }
```

---

## Design System

| Property | Value |
|---|---|
| Background | `#2C2C2C` (flat dark) |
| Card style | Glassmorphism (`backdrop-filter: blur`) |
| Display font | Cormorant Garamond |
| Body font | Jost |
| Tab animation | Curved animated gradient canvas, color-keyed per module |
| Layout | Single-page, tab-switched, no routing library |

---

## Known Considerations

- **Not a medical substitute** — maydAI provides informational responses only. It does not replace professional medical advice, diagnosis, or treatment.
- **Vision model accuracy** — Medicine identification via image depends heavily on image quality, lighting, and label legibility. Always verify with a pharmacist or physician.
- **Session statefulness** — The frontend holds conversation context per tab for the session duration. Refreshing the page resets all context.
- **Rate limits** — Groq's free tier has per-minute token limits. High-frequency use may return rate-limit errors from the API.

---

## License

This project was built under time pressure as a submission project. Licensing terms to be defined by the project owner.

---

*Built with Groq + Llama. Designed for speed, clarity, and real-world wellness utility.*
