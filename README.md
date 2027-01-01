<div align="center">
  <img src="./public/images/logo.svg" alt="Converso logo" width="92" />
  <h1>Converso</h1>
  <p><strong>Personalized learning, powered by real-time AI voice companions.</strong></p>

  <img src="https://img.shields.io/badge/Next.js-16.5.1-000000?logo=nextdotjs&logoColor=white" alt="Next.js 16.5.1" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Clerk-Authentication-6C47FF?logo=clerk&logoColor=white" alt="Clerk" />
  <img src="https://img.shields.io/badge/Supabase-Database-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Vapi-Voice_AI-7856FF" alt="Vapi voice AI" />
  <img src="https://img.shields.io/badge/Sentry-Monitoring-362D59?logo=sentry&logoColor=white" alt="Sentry" />
</div>

<br />

<p align="center">
  <img src="./public/readme/hero.png" alt="Converso learning companion dashboard preview" width="100%" />
</p>

## What is Converso?

Converso is an AI teaching platform where learners can create, discover, and talk with subject-specific learning companions. Each companion is configured with a topic, voice, speaking style, and session duration. Sessions run as live voice conversations, and completed sessions appear in the learner's journey.

## What you can do

- **Build a companion** around a subject and topic, with a chosen voice, style, and duration.
- **Explore the companion library** and filter companions by subject or search by topic.
- **Start a live voice lesson** and follow the conversation transcript.
- **Revisit your learning journey** with completed sessions, lesson counts, and companions you've created.
- **Sign in and manage access** with Clerk; subscription limits and pricing are connected to Clerk plans and features.

## Tech stack

| Area | Technology |
| --- | --- |
| Web app | [Next.js](https://nextjs.org/) App Router, [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| Styling and UI | [Tailwind CSS](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), Base UI, Radix UI |
| Authentication and plans | [Clerk](https://clerk.com/) |
| Application data | [Supabase](https://supabase.com/) |
| Live voice sessions | [Vapi](https://vapi.ai/), with OpenAI, Deepgram, and ElevenLabs providers configured in `lib/utils.ts` |
| Error monitoring | [Sentry](https://sentry.io/) |

## Get started

### Requirements

- Node.js and npm
- A Clerk application
- A Supabase project with the app's tables and access policies configured
- A Vapi account with the LLM, voice, and transcription providers configured

### Install and configure

```bash
npm install
```

Create a `.env.local` file in the project root and add your environment-specific values:

```dotenv
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

NEXT_PUBLIC_VAPI_WEB_TOKEN=your_vapi_public_web_token
```

Keep secret keys private. Do not commit `.env.local` or put secret keys in `NEXT_PUBLIC_` variables.

Configure Supabase tables and policies for the `companions` and `session_history` data used by the app. The companion records contain the author, subject, topic, voice, style, and duration; history records associate a user with a companion and a session timestamp. Database migrations are not included in this repository. The app uses Clerk identity when accessing Supabase, so configure access policies to match that authentication setup.

In Clerk, configure sign-in and the plan/features used for companion limits. In Vapi, configure valid provider credentials and voice/model settings for live sessions. The browser uses the Vapi **public web token**, not a Vapi private API key.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Home page and popular companions |
| `/companions` | Searchable companion library |
| `/companions/new` | Companion builder |
| `/companions/[id]` | Companion details and live lesson |
| `/my-journey` | Personal session history and created companions |
| `/subscription` | Clerk pricing table |

## Project layout

```text
app/                  Routes, layouts, and route-level loading/error UI
components/           Shared UI and companion/session components
constants/            Subjects, colors, voices, and static content
lib/actions/          Server actions for companion and session data
lib/                  Supabase, Vapi, and shared utility setup
public/               Static icons, images, and README preview
types/                Shared TypeScript declarations
```

## Notes

- Voice sessions run in the browser and require microphone permission.
- The app has no automated test script configured in `package.json`.
- Sentry is integrated for application error monitoring.
