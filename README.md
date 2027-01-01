<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:1a1f35,100:58A6FF&height=160&section=header&text=AI%20Receipt%20Assistant&fontSize=34&fontColor=58A6FF&fontAlignY=45&animation=fadeIn"/>

# 🧾 AI Receipt Assistant

**Snap a receipt. Get instant AI-powered expense extraction, smart categorization, and financial summaries — built with Next.js 14 and deployed on Vercel.**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)
[![AI Powered](https://img.shields.io/badge/AI%20Powered-FF6B6B?style=for-the-badge&logo=openai&logoColor=white)]()

</div>

---

## 🧠 Overview

**AI Receipt Assistant** is a modern web application that uses AI vision to automatically extract, categorize, and analyze expense data from receipt images. Upload any receipt and instantly receive structured financial data — merchant name, line items, totals, tax breakdown, and smart expense categorization.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📸 **Receipt OCR** | AI vision extracts all data from receipt photos |
| 🏷️ **Smart Categorization** | Auto-tags expenses (Food, Travel, Office, etc.) |
| 💰 **Expense Analysis** | Totals, tax breakdown, per-item breakdown |
| 📊 **Spending Insights** | Track and visualize spending patterns |
| ⚡ **Real-time Processing** | Instant AI extraction with live feedback |
| 📱 **Mobile-Ready** | Optimized for phone camera uploads |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14 (App Router) |
| **Language** | TypeScript |
| **AI Engine** | AI vision extraction |
| **Validation** | Zod schemas |
| **Styling** | CSS Modules |
| **Hooks** | Custom React hooks |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
AI-Receipt-Assistant-/
├── app/                    # Next.js App Router
│   ├── api/                # API route handlers
│   ├── page.tsx            # Main application page
│   └── layout.tsx          # Root layout
├── components/             # UI components
│   ├── ReceiptUploader     # Upload & camera capture
│   ├── ReceiptDisplay      # Extracted data display
│   └── ExpenseSummary      # Analytics & summaries
├── hooks/                  # Custom React hooks
├── lib/                    # AI extraction utilities
├── schema/                 # Zod validation schemas
├── styles/                 # Global styles
└── changelog.json          # Feature changelog
```

---

## ⚠️ Private reviewer security status

Shared invoice storage and attachments are disabled pending an isolated owner-scoped data model. The reviewer is fail-closed by default. See [Reviewer safety and release blockers](docs/REVIEWER-SAFETY.md). No production readiness is claimed.

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/JSR2406/AI-Receipt-Assistant-.git
cd AI-Receipt-Assistant-

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your AI API key to .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

```env
AI_API_KEY=your_ai_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 💡 Use Cases

- **Personal Finance** — Track daily spending from receipts automatically
- **Business Expenses** — Digitize paper receipts for reimbursements
- **Accounting** — Generate categorized expense reports
- **Tax Preparation** — Organize deductible expenses by category

---

## 👨‍💻 Author

**Janmejay Singh Rathore**
- 🐙 GitHub: [@JSR2406](https://github.com/JSR2406)
- 💼 LinkedIn: [janmejay-singh-rathore](https://linkedin.com/in/janmejay-singh-rathore)
- 📧 Email: janmejaysingh2406@gmail.com

<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:58A6FF,100:0D1117&height=100&section=footer"/>
</div>
