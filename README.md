# EduSpark Learning Platform — Full-Stack Run Guide

This repository contains the **EduSpark** full-stack web application:
- **`frontend/`** — React + TypeScript + Vite + Tailwind CSS client (`http://localhost:5173`)
- **`backend/`** — Node.js + Express + TypeScript + SQLite (`node:sqlite`) REST API (`http://localhost:4000`)

---

## Prerequisites

- **Node.js** `v24+` (includes built-in `node:sqlite`)
- **npm** `v10+`

> **Windows PowerShell tip:** If PowerShell blocks `npm` script execution (`npm.ps1 cannot be loaded`), use `npm.cmd` instead of `npm` in PowerShell.

---

## Option 1: Run Backend & Frontend Together (Recommended)

From the project root (`c:\Users\ashis\Downloads\stitch_eduspark_learning_platform`):

1. **Install dependencies (first time only):**
   ```powershell
   npm.cmd --prefix backend install
   npm.cmd --prefix frontend install
   ```

2. **Start both servers together with one command:**
   ```powershell
   npm.cmd run dev
   ```
   This runs [scripts/dev.mjs](scripts/dev.mjs), launching:
   - Backend API: `http://localhost:4000` (health check: `http://localhost:4000/api/health`)
   - Frontend App: `http://localhost:5173` (automatically proxies `/api/*` requests to port `4000`)

3. **Open in your browser:**
   Visit [http://localhost:5173](http://localhost:5173).

Press `Ctrl + C` in the terminal to stop both servers.

---

## Option 2: Run Backend & Frontend in Separate Terminals

1. **Terminal 1 — Start the Backend API:**
   ```powershell
   cd backend
   npm.cmd run dev
   ```
   Wait until you see:
   `EduSpark API running on http://localhost:4000`

2. **Terminal 2 — Start the Frontend App:**
   ```powershell
   cd frontend
   npm.cmd run dev
   ```
   Open the local URL printed by Vite (`http://localhost:5173`).

---

## Optional Environment Configuration (`backend/.env`)

To customize ports or enable live Gemini responses for the AI Study Assistant, copy `backend/.env.example` to `backend/.env`:

```env
PORT=4000
CORS_ORIGIN=http://localhost:5173
DB_PATH=./data/eduspark.db
# GEMINI_API_KEY=your_api_key_here
```

*(Without `GEMINI_API_KEY`, the AI Study Assistant uses a built-in course-aware study mentor.)*

---

## Build & Test Commands

```powershell
# Run backend TypeScript build & API integration tests
npm.cmd --prefix backend run build
npm.cmd --prefix backend test

# Run frontend TypeScript check & production build
npm.cmd --prefix frontend run build
```
