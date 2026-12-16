# EstateIQ — AI Real Estate Sales & Lead Management Platform

EstateIQ is a full-stack, AI-powered real estate sales and lead management platform built with **Next.js (App Router + TypeScript)**, **Tailwind CSS**, **Supabase PostgreSQL & Auth**, and the **Groq API**.

It helps real estate sales teams capture, qualify, prioritize, and manage buyer inquiries through conversational AI, transparent lead scoring, buyer intent analysis, and human-approved sales workflows.

EstateIQ helps sales teams answer four important questions:

- **Which leads need attention right now?** — Prioritized Today Queue, hot-lead indicators, and stale-lead alerts.
- **Which buyers show stronger purchase potential?** — Deterministic 0–100 lead scoring with Hot, Warm, and Cold classifications.
- **Why is a lead scored that way?** — Transparent, rule-based scoring with individual point breakdowns.
- **What should the agent do next?** — AI buyer intent insights, property matching, call summaries, site visits, and personalized follow-up drafts.

---

## Demo Access

Use the **Try Demo Account** button on `/login`, or sign in with the following credentials:

| Field | Details |
|---|---|
| Email | `demo@estateiq.app` |
| Password | `EstateIQ#Demo2026` |
| Role | `agent` |

Authentication is handled through Supabase Auth, with the agent profile stored in `public.profiles`.

To create or reset the demo user on a fresh Supabase project:

```bash
npm run seed:demo
```

### Important: Demo Data and Contact Information

The application contains sample leads and demo records for demonstration purposes. **Some names, phone numbers, email addresses, or other contact details in the demo dataset may correspond to actual individuals.**

Please do not use the WhatsApp or Gmail communication options to contact people listed in the demo data. These options may open communication channels using the contact details associated with a lead.

If you wish to test outbound communication, please use your own phone number or email address, or contact details for which you have explicit permission to communicate.

The demo environment is intended for evaluating the application's functionality. Please treat all displayed contact information responsibly.

---

## Architecture & Navigation

```text
Browser (Next.js App Router + Tailwind CSS)
│
├── Public Buyer Views (No login required)
│   ├── /capture       → Public lead capture form
│   └── /chat          → Conversational AI buyer qualification
│
└── Authenticated CRM Workspace
    (Supabase Auth cookie sessions + Row Level Security)
    │
    ├── /               → Dashboard, KPIs, Today Queue and alerts
    ├── /leads          → Lead management, search, filters and CSV import
    ├── /leads/[id]     → Lead details, scoring, buyer intent and insights
    ├── /pipeline       → Visual sales pipeline
    ├── /visits         → Site visit scheduling and management
    ├── /follow-ups     → Human-approved follow-up drafts
    ├── /qualify        → AI qualification and conversation management
    ├── /assistant      → AI-powered CRM assistant
    ├── /inventory      → Property inventory
    └── /settings       → Account and application settings
```

---

## Key Technical Decisions

### 1. Deterministic Lead Scoring vs. LLM Scoring

EstateIQ deliberately separates AI-based information extraction from the actual lead scoring calculation.

The AI interprets buyer conversations and extracts structured requirements such as budget, location, property type, and purchase timeline.

The final lead score is calculated using deterministic TypeScript business rules:

| Scoring Parameter | Maximum Points |
|---|---:|
| Budget compatibility | 30 |
| Purchase timeline urgency | 25 |
| Location preference match | 20 |
| Engagement and profile completeness | 25 |
| **Total** | **100** |

Lead classifications:

- **Hot:** 70–100
- **Warm:** 42–69
- **Cold:** 0–41

Identical inputs produce reproducible and explainable scores. Each scoring factor includes a breakdown explaining its contribution.

The LLM does not generate or modify the numerical score.

### 2. AI-Powered Buyer Qualification

EstateIQ uses the Groq API to interpret natural-language buyer conversations in English, Hindi, and Hinglish.

Its qualification workflow extracts:

- Buyer name and contact details
- Budget
- Preferred location
- Property type
- Purchase timeline
- Preferred project, when mentioned

The system identifies missing information and asks relevant follow-up questions to build a structured buyer profile.

The qualification workflow uses LangGraph to organize the conversation-processing steps.

### 3. AI Buyer Intent and Engagement Insights

EstateIQ provides a separate AI-driven buyer intent assessment.

It analyses conversation context to identify:

- Purchase certainty and interest
- Buying urgency
- Buying signals and hesitation
- Buyer objections
- Intent trends and conversation progression
- Recommended next action

This assessment is separate from the deterministic lead score and does not modify its numerical result.

Engagement Insights provide descriptive behavioural metrics, such as buyer and agent message counts, buyer response patterns, recent replies, and unanswered agent messages. These are not an additional lead score.

### 4. Structured AI Responses and Validation

The Groq model configuration is centralized in `src/lib/groq.ts`.

```env
GROQ_MODEL=openai/gpt-oss-120b
```

AI responses are requested in structured JSON format and validated using **Zod** before being used or persisted.

This helps maintain consistent response structures and reduces the risk of malformed AI-generated data entering the application.

### 5. Security, Grants and Row Level Security

Security is enforced through Supabase Auth, server-side API routes, explicit database grants, and PostgreSQL Row Level Security.

- RLS remains enabled on CRM tables.
- Public access is restricted to the data required by public buyer-facing features.
- Authenticated users access CRM data through the configured policies.
- `SUPABASE_SERVICE_ROLE_KEY` and `GROQ_API_KEY` remain server-side and are never exposed through client components.
- Buyer messages and other user-provided content are treated as untrusted input in AI workflows.

Database permissions and RLS policies are configured through the Supabase migrations.

### 6. Double-Booking Prevention

Site visit scheduling includes an application-level appointment conflict check and a PostgreSQL partial unique index:

`idx_appointments_unique_active_slot`

The index prevents duplicate active appointments for the same project and scheduled time.

### 7. Human-in-the-Loop Communication

AI-generated follow-up messages are never automatically sent to customers.

All drafts enter a pending approval queue where agents can review, edit, approve, reject, copy, or mark them as sent.

WhatsApp and Gmail options prepare communication for the agent. The agent remains responsible for reviewing and sending the message.

Human takeover is also supported in buyer conversations. Agents can pause AI responses, communicate directly with buyers, and explicitly return control to AI when appropriate.

---

## Database Schema

EstateIQ uses Supabase PostgreSQL for persistent application data.

The database includes the following tables:

- `profiles`
- `projects`
- `leads`
- `conversations`
- `messages`
- `appointments`
- `follow_up_drafts`
- `call_summaries`
- `activities`

SQL migrations are maintained in:

```text
supabase/migrations/
```

Apply the migrations in numerical order using the Supabase SQL Editor when setting up a fresh project. The migrations configure the required tables, indexes, triggers, grants, and RLS policies.

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Khwaish-Shah0207/EstateIQ-.git
cd EstateIQ-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env.local` and add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

GROQ_API_KEY=your-groq-api-key
GROQ_MODEL=openai/gpt-oss-120b
```

Keep secret keys private. Do not commit `.env.local` or expose server-side credentials in client-side code.

### 4. Configure Supabase

Create a Supabase project and run the SQL migration files from `supabase/migrations/` in numerical order using the Supabase SQL Editor.

Ensure that the required Auth settings and environment variables are configured.

### 5. Seed sample data and demo account

```bash
npm run seed
npm run seed:demo
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and use **Try Demo Account** on the login page.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Add the required environment variables under **Project Settings → Environment Variables**.
4. Deploy the application.
5. Configure the deployed application URL under **Supabase → Authentication → URL Configuration**, including the Site URL and required Redirect URLs.

Ensure all server-side credentials are configured in Vercel and are not exposed to the browser.

---

## Feature Status

### Implemented

- Supabase Auth login and registration with a demo agent account.
- Dashboard with KPIs, Today Queue, stale-lead alerts, upcoming visits, pending drafts, and recent activity.
- Public lead capture form and conversational AI buyer chat.
- English, Hindi, and Hinglish buyer qualification.
- Speech-to-text input in the buyer chat, where supported by the browser.
- Lead creation, editing, search, filtering, CSV import, and automatic rescoring.
- Deterministic 0–100 lead scoring with transparent point breakdowns and Hot/Warm/Cold classifications.
- AI Buyer Intent assessment with buying signals, hesitation, objections, intent trends, and recommended next actions.
- Engagement Insights with descriptive conversation and response metrics.
- Property recommendations across three seeded projects:
  - Apex Crest Residences
  - Veridian Park Villas
  - Horizon Business Lofts
- AI call transcript summarization.
- AI Qualification workspace with human takeover and explicit return-to-AI control.
- AI-powered CRM assistant with confirmation-gated actions.
- Visual sales pipeline with New, Qualified, Visit, and Booked stages.
- Site visit scheduling with conflict prevention, rescheduling, cancellation, completion, and calendar integration.
- Follow-up draft generation with human approval and editing.
- WhatsApp and Gmail communication handoff.
- Activity timeline across leads and CRM actions.
- Inventory view with project details and integration status.

### Partially Implemented

- **Automated reminders:** Reminder and stale-lead information is calculated within the application. Scheduled background automation is not configured.
- **Multi-role access:** Agent and admin roles are supported in the profile structure, but a complete multi-agent organization and assignment workflow is not implemented.
- **Calendar integration:** Calendar event creation is supported through a calendar link. Full OAuth-based two-way synchronization is not implemented.
- **Communication delivery:** WhatsApp and Gmail handoff is available, but automated sending through provider APIs is not implemented.

### Planned Future Enhancements

- Automated WhatsApp, SMS, and email delivery through official provider integrations.
- Automated telephony and call recording integrations.
- Advanced conversion analytics and sales performance reporting.
- Multi-agent team management and lead assignment rules.
- Scheduled background jobs for reminders and follow-up automation.
- Full Google Calendar synchronization.

---

## Assumptions and Trade-offs

EstateIQ was developed with a focus on demonstrating a practical, maintainable AI-powered CRM workflow while keeping the architecture manageable.

- **Technology choices:** Next.js, TypeScript, Supabase, and Groq were selected to avoid unnecessary infrastructure and simplify deployment. A separate Python backend, Redis, and vector database were not required for the current feature set.
- **AI vs. deterministic logic:** LLMs are used for natural-language understanding and conversational insights, while numerical lead scoring remains rule-based for consistency and explainability.
- **Demo inventory:** The three property projects are sample records intended to demonstrate property matching and inventory management. They should not be treated as verified live listings.
- **Demo contact information:** Sample lead contact details are provided for demonstration. Their accuracy, ownership, and availability for communication are not guaranteed. Testers should use their own contact details or obtain permission before initiating communication.
- **Currency:** The application is designed primarily for the Indian real estate market and uses INR formatting, including Lakh and Crore conventions.
- **Outbound communication:** Paid messaging APIs and automated delivery were avoided in favour of prepared messages and manual agent approval.
- **Human oversight:** AI-generated summaries, intent assessments, and follow-up drafts are intended to assist agents, not replace their judgment. Agents remain responsible for reviewing important decisions and customer communication.
- **Background automation:** Features that require continuous scheduled execution, such as automated reminders, would need an additional background-job or scheduling service.

---

## Proposed Pricing Model

EstateIQ could be offered as a subscription-based SaaS product for real estate agencies and property sales teams.

The following is an **illustrative pricing proposal**, not an existing commercial subscription or confirmed market price.

| Plan | Proposed Price | Intended Users |
|---|---:|---|
| Starter | Free | Individual agents exploring the platform |
| Professional | ₹1,499 / agent / month | Independent agents and small teams |
| Business | ₹2,999 / agent / month | Growing agencies with multiple agents |
| Enterprise | Custom pricing | Large brokerages and real estate organizations |

### Potential Plan Differentiation

- **Starter:** Basic lead management, limited AI qualification, and sample inventory.
- **Professional:** Expanded AI usage, lead scoring, buyer intent analysis, follow-up drafts, and site visit management.
- **Business:** Team workflows, advanced reporting, increased AI usage limits, and centralized lead management.
- **Enterprise:** Custom integrations, organization-level controls, dedicated onboarding, and configurable usage limits.

Actual pricing would need to be validated against AI API costs, usage patterns, customer requirements, and competing CRM solutions.

---

## AI Tools Disclosure

AI-assisted development tools were used during the development of EstateIQ to support the software engineering workflow.

**ChatGPT (OpenAI)** was used for technical brainstorming, architecture discussions, debugging assistance, code explanations, documentation support, and reviewing implementation approaches.

**Antigravity** was used as an AI-assisted development environment to support code navigation, implementation, frontend development, debugging, and iterative refinement of application features.

These tools served as development aids. Implementation decisions, integration of components, testing, and review of the resulting application were part of the development process.

### Application Runtime AI

The AI capabilities available to users within EstateIQ are powered by the **Groq API**, using the configured `openai/gpt-oss-120b` model.

Runtime AI features include:

- Conversational buyer qualification.
- Structured extraction of buyer requirements.
- AI Buyer Intent assessment.
- Personalized follow-up draft generation.
- Call transcript summarization.
- AI-assisted CRM queries and actions.

Structured AI outputs are validated using Zod, while lead scoring and other deterministic business logic are handled by application code.

---

## Project Goal

EstateIQ aims to make real estate sales workflows more organized, explainable, and responsive by bringing buyer conversations, lead intelligence, property matching, and agent actions into one workspace.

**EstateIQ — Clarity for Every Property Inquiry.**
