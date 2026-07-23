# Ensemble — AI-Powered Event Planning Platform

A multi-agent event planning platform built with **Laravel (API) + React (Vite/Tailwind) + MySQL**.

One **Event Manager Agent** orchestrates eight specialist sub-agents — Venue, Budget, Vendor,
Invitation, Schedule, Marketing, Analytics, and Admin — to plan weddings, birthdays,
conferences, graduation parties, corporate events, and concerts.

## What's included

```
eventai/
├── backend/     Laravel 11 API (models, migrations, controllers, agent services, routes)
└── frontend/    React 18 + Vite + Tailwind SPA (all pages, dark mode, chatbot)
```

This repo ships all the **application code** — models, migrations, controllers, the agent
service layer, and the full React frontend. It intentionally omits the generic Laravel
installer boilerplate (public/index.php, config/*.php, etc.) that `composer create-project`
generates for you in seconds. Follow the setup steps below to get a runnable app in ~10 minutes.

## Architecture: the agent system

```
                        ┌────────────────────────┐
                        │   Event Manager Agent   │  ← orchestrator (App\Services\Agents\EventManagerAgent)
                        └────────────┬────────────┘
        ┌───────────┬────────────┬───┴────────┬────────────┬─────────────┬──────────────┐
        ▼           ▼            ▼             ▼            ▼             ▼              ▼
   Venue Agent  Budget Agent  Vendor Agent  Invitation   Schedule     Marketing     Analytics
   finds/checks  calculates/  finds/rates   Agent        Agent        Agent         Agent
   capacity/     suggests/    photographers sends email/ builds       drafts posts/ generates
   compares      reports      caterers/     sms, tracks  timelines,   posters/      reports,
   prices                     decorators    RSVPs        reminders,   hashtags      tracks
                                                          conflicts                  attendance

                        ┌────────────────────────┐
                        │      Admin Agent        │  ← manages users, reviews bookings, platform stats
                        └────────────────────────┘
```

Every agent lives in `backend/app/Services/Agents/` as a plain PHP class with a focused
public API (e.g. `VenueAgent::findVenues()`, `BudgetAgent::suggestAlternatives()`). The
`EventManagerAgent::planEvent()` method is the orchestration entry point: it's called from
`EventController@store` whenever a user submits the "Create Event" brief, and it fans out to
Venue, Budget, Vendor and Schedule agents to build a consolidated plan. A lightweight
`ChatbotAgent` routes free-text chat messages to the right specialist by keyword — swap its
`route()` method for a call to an LLM provider to make replies fully generative.

## Setup

### 1. Backend (Laravel + MySQL)

```bash
cd backend

# Scaffold the standard Laravel skeleton, then drop this repo's app/ and routes/ over it
composer create-project laravel/laravel tmp-laravel "^11.0"
cp -r tmp-laravel/. .        # brings in public/, config/, bootstrap/providers.php, etc.
rm -rf tmp-laravel

composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"

cp .env.example .env
php artisan key:generate

# Create a MySQL database named `eventai` (or update .env), then:
php artisan migrate --seed

php artisan serve   # http://localhost:8000
```

Seeded accounts:
- **Admin:** admin@ensemble.ai / password
- **Demo user:** demo@ensemble.ai / password

### 2. Frontend (React + Vite + Tailwind)

```bash
cd frontend
npm install
npm run dev   # http://localhost:5173
```

Set `VITE_API_URL` in a `.env` file inside `frontend/` if your API isn't at
`http://localhost:8000/api`.

## Design system

The interface uses a "mission control for your event" visual identity — a deep ink /
warm ivory palette with a brass-gold accent, Fraunces for display type, Public Sans for
body, and IBM Plex Mono for the agent labels and data readouts. The signature element is
the **Agent Console** (`frontend/src/components/AgentConsole.jsx`): a status-node strip
representing the nine agents, used in the landing hero and the live dashboard. Dark mode
is the default theme and toggles via the sun/moon control in the navbar.

## Pages

Landing · About · Services · Pricing · Login/Register · Dashboard · Create Event · Calendar ·
Budget · Vendor Marketplace · Guest Management · Reports · Settings · Admin Dashboard ·
floating Chatbot (present on every page).

## Extending this scaffold

- **Email/SMS**: `InvitationAgent::sendEmail/sendSms` are stubbed with logging — wire in a
  Laravel `Mailable` and your SMS provider client (Africa's Talking/Twilio) using the
  `SMS_PROVIDER`/`SMS_API_KEY` env vars already scaffolded in `.env.example`.
- **Poster generation**: `MarketingAgent::posterBrief()` returns a text brief — connect it to
  an image-generation API to produce an actual poster asset.
- **Chatbot**: `ChatbotAgent::route()` is keyword-based — replace with a call to an LLM API for
  fully generative replies while keeping the same agent-routing contract.
