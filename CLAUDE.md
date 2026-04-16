# Felon's Melon — Build Coordination

## Architecture Split

This repo has two concurrent builds running in parallel:

| Build | Session | Scope |
|---|---|---|
| **Full FM App** | https://claude.ai/code/session_01NzxjHGvPqtDzz78n48C7Gk | Complete Felon's Melon — FM Score engine, check-ins, coach assignment, inference, auth |
| **Record Kit Standalone** | https://claude.ai/code/session_01PcGdB7YdLzikb4cNxPMiPT | Mini FM — Proof, Narrative, Jobs module only. Runs without the full app. |

Same app, different builds. Record Kit is the bridgehead — shippable now while the full FM build catches up.

---

## Record Kit — What's Built

Routes live at `/record-kit/` and `/dashboard`.

**PROOF** (`/record-kit/proof`) — Free tier. Printable one-page progress doc with 6 domain scores, FM Score badge, coach name. Exports to PDF via jsPDF + html2canvas.

**NARRATIVE** (`/record-kit/narrative`) — Pro tier. Form → Claude API (`claude-sonnet-4-20250514`) → first-person reentry letter. User's FM Score, sobriety days, employment status, and coach name are injected into every generation.

**JOBS** (`/record-kit/jobs`) — Pro tier. Verified employer listings filtered by state, offense type, and FM Score minimum. Cards show `REAL SHOT` or `LONG SHOT` based on user's current score vs job minimum.

### Shared components
- `RecordKitShell` — tab nav wrapper for all three routes
- `ProGateModal` — upgrade prompt with FM Score-based discount calculator
- `FMScoreBadge` — reusable green score badge
- `DemoBar` — demo mode banner with FREE/PRO tier toggle (standalone only)

### API routes
- `POST /api/record-kit/narrative` — calls Claude, returns letter body
- `GET /api/record-kit/jobs` — filters job listings by state/offense type/FM score

---

## What Record Kit Reads vs. Owns

Record Kit **reads** from these FM systems (does not write):
- FM Score
- Check-in history (employment, housing, sobriety domains)
- Coach name
- User subscription status

Record Kit **owns**:
- `record_kit_proof` table
- `record_kit_narrative` table
- `record_kit_jobs` table
- All routes under `/record-kit/` and `/api/record-kit/`

**Do not touch:** FM Score calculation, check-in logic, coach assignment, inference engine. Record Kit is a consumer of those systems only.

---

## Merging Record Kit into the Full FM Build

When the full FM build is ready, swap these three things in Record Kit:

1. **Mock user** (`src/lib/mockData.ts` → `MOCK_USER`) — replace with real Supabase auth + user profile query
2. **Mock jobs** (`src/app/api/record-kit/jobs/route.ts`) — replace in-memory array with Supabase `record_kit_jobs` table query
3. **Demo bar** (`src/components/DemoBar.tsx`) — remove entirely; `UserContext` reads real subscription from Supabase user metadata

The `UserContext` shape, all components, and all routes stay the same. It's a data-layer swap, not a rewrite.

---

## Database Tables Needed (Supabase)

```sql
-- record_kit_proof
create table record_kit_proof (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  arrest_date date,
  generated_at timestamptz default now(),
  fm_score_snapshot int,
  employment_status text,
  housing_status text,
  sobriety_days int,
  coach_name text,
  pdf_url text
);

-- record_kit_narrative
create table record_kit_narrative (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  generated_at timestamptz default now(),
  offense_context text,
  growth_summary text,
  letter_body text,
  pdf_url text
);

-- record_kit_jobs
create table record_kit_jobs (
  job_id uuid default gen_random_uuid() primary key,
  employer_name text not null,
  role_title text not null,
  location text,
  state char(2),
  offense_types_allowed text[],
  ban_the_box boolean default false,
  fm_score_minimum int default 0,
  apply_url text,
  verified_at timestamptz default now()
);
```

RLS: users read/write their own rows. Service role writes job listings.

---

## Env Vars

```
ANTHROPIC_API_KEY          # Required for Narrative feature
NEXT_PUBLIC_SUPABASE_URL   # Required when wiring to real DB
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
```

Proof and Jobs work without any env vars in standalone/demo mode.
