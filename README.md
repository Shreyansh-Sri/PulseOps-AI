# PulseOps AI ⚡ — Autonomous Incident Intelligence & SRE Copilot


PulseOps AI is an intelligent DevOps dashboard designed to eliminate manual log analysis during production failures. By pairing real-time telemetry monitoring with Google Gemini AI models, PulseOps AI automatically diagnoses root causes, estimates business impact, suggests targeted remediations, and dispatches multi-channel alerts to your engineering team.

---


## 📑 Table of Contents
1. [Overview & Core Value](#-overview--core-value)
2. [Key Capabilities](#-key-capabilities)
3. [Architecture & Workflow](#-architecture--workflow)
4. [Tech Stack](#-tech-stack)
5. [Project Structure](#-project-structure)
6. [Prerequisites](#-prerequisites)
7. [Installation & Setup](#-installation--setup)
8. [Environment Configuration](#-environment-configuration)
9. [Available Scripts](#-available-scripts)
10. [Troubleshooting & FAQs](#-troubleshooting--faqs)

---

## 🎯 Overview & Core Value

Modern production environments produce thousands of lines of logs every minute. When a critical outage strikes, Site Reliability Engineers (SREs) and DevOps professionals often spend precious minutes locating the breaking point. 

**PulseOps AI solves this by:**
- Aggregating error streams and pipeline states in real time.
- Running autonomous LLM diagnostics across logs to isolate root causes.
- Providing an in-app interactive troubleshooting terminal to test fixes.
- Alerting teams proactively over Slack and Email before customer impact escalates.

---

## ✨ Key Capabilities

### 1. Real-Time Telemetry & Monitoring Dashboard
- **Incident Board**: Tracks active and resolved issues, categorized by severity (`Critical`, `High`, `Medium`).
- **Telemetry Cards**: Live visibility into P99 Latency, Error Rates, MTTR (Mean Time to Resolution), and Infrastructure Health.
- **Service Status Indicators**: Immediate visual indicators for primary microservices and pipelines.


### 2. Google Gemini-Powered Diagnostics
- **Automated Root-Cause Analysis**: Sends contextual stack traces and logs to Google Gemini (`gemini-2.5` / `gemini-1.5-flash`).
- **Impact Assessment**: Identifies affected services and user impact.
- **Remediation Plans**: Generates exact, copy-pasteable terminal commands and config patches to restore service.

### 3. Interactive Log Inspector & AI Troubleshooter
- **Real-Time Log Stream**: View raw, timestamped logs directly in a side drawer without leaving the dashboard.
- **Interactive AI Chat**: Ask follow-up questions to the AI about anomalous log patterns.
- **One-Click Patch Application**: Review suggested fixes and test patches against the pipeline.

### 4. Multi-Channel Alert Engine
- **Slack Incoming Webhooks**: Dispatches rich incident cards directly into team channels (e.g. `#alerts`, `#sre-incidents`).
- **Email Notifications**: Dual support for **Resend API** and standard **SMTP** (Gmail, SendGrid, Amazon SES, Mailgun).


### 5. Cyber-Ops Dark UI & Resiliency
- High-contrast, dark terminal palette with custom CSS variables and subtle glow accents.
- Built-in Next.js error boundary (`error.tsx`) and custom 404 page (`not-found.tsx`).

---


## 🔄 Architecture & Workflow

```
[ Incoming Telemetry & Logs ]
             │
             ▼
    ┌─────────────────┐
    │  PulseOps Core  │ <─── SRE / Engineer (Dashboard UI)
    └────────┬────────┘
             │
     ┌───────┴────────────────────────┐
     ▼                                ▼
┌──────────────────────┐   ┌──────────────────────┐
│  Google Gemini API   │   │ Alert Dispatch Engine│
│  - Root Cause        │   │  - Slack Webhooks    │
│  - Code Fixes        │   │  - Resend / SMTP     │
│  - Blast Radius      │   └──────────────────────┘
└──────────────────────┘
```

1. **Detection**: Metrics or log errors exceed critical thresholds.
2. **Analysis**: Log snippets are submitted to the `/api/diagnose` or `/api/troubleshoot` endpoints.
3. **Synthesis**: Google Gemini analyzes the trace and outputs structured insights.
4. **Notification**: The `/api/notify` endpoint pushes alerts to team channels and on-call mailboxes.
5. **Resolution**: SRE reviews the AI recommendations in the Log Inspector and applies remediations.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom CSS design tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI / LLM SDK**: Official Google Gen AI SDK (`@google/genai`)
- **Email Providers**: [Resend](https://resend.com/) & [Nodemailer](https://nodemailer.com/)

---

## 📂 Project Structure

```
PulseOps AI/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── diagnose/         # Incident diagnosis endpoint (Google Gemini)
│   │   │   ├── troubleshoot/     # Log inspector conversational AI assistant
│   │   │   ├── incidents/        # Incident data retrieval & status management
│   │   │   └── notify/           # Slack & Email dispatch pipeline
│   │   ├── signup/               # Registration & team onboarding page
│   │   ├── error.tsx             # Global application error boundary
│   │   ├── not-found.tsx         # Custom 404 handling page
│   │   ├── layout.tsx            # Global layout, fonts, and metadata
│   │   ├── page.tsx              # Application landing page
│   │   └── globals.css           # Theme tokens, utilities & terminal styles
│   ├── components/
│   │   ├── Dashboard.tsx         # Central SRE Command Center dashboard
│   │   ├── LogInspectorDrawer.tsx# Drawer for viewing raw logs & AI troubleshooting
│   │   ├── GeminiDiagnoseModal.tsx# Modal displaying in-depth incident diagnosis
│   │   ├── Navbar.tsx            # App header with live system health badges
│   │   └── Footer.tsx            # Operational status footer
│   └── lib/
│       └── mailer.ts             # Email transmission helper (Resend & SMTP)
├── .env.local                    # Local secrets and configuration (gitignored)
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript compiler configuration
└── README.md                     # Documentation
```

---

## 📋 Prerequisites

Before running the project, make sure you have:
- **Node.js**: `v18.17.0` or higher (Node 20+ recommended)
- **npm** (comes with Node), **pnpm**, or **yarn**
- A **Google Gemini API Key**: Obtain a free or paid key from [Google AI Studio](https://aistudio.google.com/app/apikey).

---

## ⚡ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Shreyansh-Sri/PulseOps-AI.git
   cd "PulseOps AI"
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Configure your environment variables**:
   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local # or create .env.local manually
   ```

4. **Start the local development server**:
   ```bash
   npm run dev
   ```

5. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Environment Configuration

Set the following variables inside your `.env.local` file:

```env
# ==========================================
# Google Gemini API (Required for AI features)
# ==========================================
# Get your key at https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# ==========================================
# Slack Alerts (Optional)
# ==========================================
# 1. Create an App at https://api.slack.com/apps
# 2. Enable Incoming Webhooks and add to your channel
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL

# ==========================================
# Email Notifications - Option 1: Resend (Recommended)
# ==========================================
# Register at https://resend.com
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL=alerts@pulseops.dev
ALERT_EMAIL_RECIPIENT=oncall-team@yourdomain.com

# ==========================================
# Email Notifications - Option 2: SMTP (Fallback)
# ==========================================
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_TO=oncall-team@yourdomain.com
```

> **Note**: `.env.local` is listed in `.gitignore` and will never be committed to source control.

---

## 📜 Available Scripts

In the project root, you can run:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with hot-reloading at `http://localhost:3000`. |
| `npm run build` | Compiles and optimizes the application for production deployment. |
| `npm run start` | Boots the compiled production build. |
| `npm run lint` | Runs ESLint to check for code quality and style violations. |
| `npx tsc --noEmit` | Performs a complete TypeScript type check across the entire project. |

---

## ❓ Troubleshooting & FAQs

### 1. Why does AI diagnosis return a fallback response?
Ensure that `GEMINI_API_KEY` is present in your `.env.local` file and that you restarted your dev server (`npm run dev`) after creating or editing the file. Next.js only loads newly added environment variables upon server restart.

### 2. How do I test email alerts locally?
You can use standard Gmail with an **App Password** via SMTP, or sign up for a free tier account at [Resend](https://resend.com), verify a test sender, and add `RESEND_API_KEY` to `.env.local`.

### 3. How do I inspect container logs?
From the main Dashboard, locate any incident card and click **Inspect Logs & AI**. This slides out the Log Inspector drawer where you can view terminal output and interact with the AI assistant.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
