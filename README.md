# Zordie AI

Zordie AI is a portfolio demo of an AI-assisted hiring platform for job seekers and hiring teams. The current build focuses on two complete, honest demo journeys that run without a backend or real credentials.

> Sample listings, sample employers and demo accounts are labelled as such. No real vacancy, user, metric or AI hiring decision is claimed.

## Demo journeys

### Candidate

1. Open **Find Jobs** and search or filter sample listings by skill, workplace, experience and salary.
2. Sign in with the demo candidate account.
3. Open a job, upload a resume file, and describe relevant experience.
4. See a transparent skill-coverage breakdown based only on skills mentioned in the application text.
5. Submit the demo application and see it in the candidate dashboard.
6. Complete a rubric-based interview practice session and review feedback.

Demo candidate:

```text
candidate@zordie.demo
demo1234
```

### Company

1. Sign in with the demo HR account.
2. Post a job; it appears at the top of Find Jobs in the same browser.
3. Review demo applications saved in that browser.
4. Treat skill coverage as a keyword-evidence check for human review, not as an automated hiring decision.

Demo HR:

```text
hr@zordie.demo
demo1234
```

## What is implemented

- React, TypeScript and Vite single-page application
- Route-level code splitting with React Router
- Candidate and HR role-based demo routes
- Shared sample job data with tested search, filter and sorting logic
- Saved jobs, resume metadata, applications, company-posted jobs and practice results persisted in `localStorage`
- Deterministic, explainable skill-coverage and interview-practice rubric logic with unit tests
- Loading, empty, error and not-found states in the main journeys
- Tailwind CSS, shadcn/ui and Radix UI components
- Optional Supabase client configuration through environment variables

## What is not implemented yet

- Production authentication and authorisation
- A shared backend database; demo state is per browser
- Resume parsing or storage of resume contents
- A live AI model for screening, interviews or feedback
- Real employer/candidate accounts, payments, email or webhooks
- Identity or document verification

Some secondary marketing and dashboard pages still contain sample content. The candidate and company journeys above are the supported demo path.

## Responsible-use choices

- Skill coverage shows matched and missing skills instead of hiding the logic behind a random score.
- Practice feedback is a transparent rubric based on detail, examples, structure and relevant keywords.
- Screening output is framed for human review.
- Demo auth is explicitly local-only and must be replaced before production use.

## Local setup

Install from the lockfile:

```bash
npm ci
```

Run the development server:

```bash
npm run dev
```

Run checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Or run all of them:

```bash
npm run check
```

## Optional Supabase configuration

The demo runs without Supabase. To connect a real project later, copy `.env.example` to `.env.local` and set:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Use only a publishable/anon key in the frontend. Never expose a service-role key. A production version also needs Supabase Auth, row-level security, server-side validation and a schema for companies, jobs, applications, resumes and interview sessions.

## Architecture notes

- `src/lib/demo-data.ts` contains sample jobs, pure filtering/scoring logic and the browser-local demo store.
- `src/lib/demo-data.test.ts` tests filtering, deterministic skill coverage and practice-answer scoring.
- `src/context/AuthContext.tsx` contains explicitly demo-only local authentication.
- `src/pages/InterviewSession.tsx` implements the practice question flow and feedback summary.
- `src/integrations/supabase/client.ts` creates a Supabase client only when environment variables are present.

## Project status

Interview-ready demo build in progress. A public deployment, screenshots and a short walkthrough video still need to be added after the repository changes are reviewed and pushed.
