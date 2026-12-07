# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)

## Run frontend and backend locally

Use Node.js 22 or newer. From this project directory:

```sh
npm install
cp -n .env.example .env.local
npm run dev:all
```

Open **http://127.0.0.1:5173**. The backend runs on **http://127.0.0.1:9908**. Stop both with Ctrl+C. Close any existing frontend on port 5173 first; the combined command deliberately refuses to choose a different port.

To run each service in separate terminals:

```sh
# Terminal 1
npm run dev:backend

# Terminal 2
npm run dev
```

Health check:

```sh
curl http://127.0.0.1:9908/health
```

The frontend calls `/api/...`; Vite strips `/api` and forwards to `API_PROXY_TARGET` (default `http://127.0.0.1:9908`). Restart after changing `.env.local`. Production Nginx provides the same routing to the Docker service `backend:9908`.

### Template drafts and optional OpenAI

With no key, the backend generates **template drafts** from the submitted business details. This is a working local drafting mode, not AI generation or website research. All ten generation routes work. AI refinement returns a clear configuration error in template mode.

To enable AI generation and refinement, edit `.env.local`:

```dotenv
OPENAI_API_KEY=your-server-side-key
OPENAI_MODEL=gpt-4o-mini
```

Restart the backend. It automatically selects OpenAI mode when a key is present. Optionally set `GENERATION_MODE=template` to force local drafts, or `GENERATION_MODE=openai` to require AI. API keys belong only on the backend: never use a `VITE_` prefix or commit `.env.local`. OpenAI requests use Structured Outputs, validate the result against the frontend contract, and set `store: false`. Requests send the submitted business details and current draft to OpenAI. The service does not fetch company websites. Failed AI requests do not silently fall back to template content.

Case studies, testimonial placeholders and proposed outcomes must be reviewed and verified before publication. Template drafts explicitly mark these as illustrative.

### API routes

`GET /health` returns service health, generation mode and refinement availability.

All generation routes accept JSON via POST, with optional trailing slashes:

- `/framework/`
- `/impact-areas/`
- `/case-study/`
- `/client-journey/draft`
- `/client-journey/`
- `/wheel-of-reality/`
- `/value-stack/`
- `/objection-maze/`
- `/friction-thoughts/`
- `/audit/`

Every generation module except the journey draft supports `/refine`, accepting `{ "current_output": { ... }, "user_comment": "..." }` in OpenAI mode. `/api` prefixes are also accepted directly. Request and response shapes match `src/types/framework.ts` and `src/services/api.ts`.

Framework generation requires a valid HTTP(S) `company_url`, `target_market`, `main_problem` and `solution`. Journey generation requires a company URL, step titles, advisor name and advisor title. Parallel step arrays, if supplied, must match the number of titles. Other modules accept the frontend's business context and optional `project_id`. An unknown project ID returns 404.

Project-scoped generation outputs and framework refinements are written atomically to `backend/data/<project_id>.json`. The directory is ignored by Git. The frontend still keeps its current wizard session in memory; refreshing it starts a new wizard. Non-framework refinements have no project ID in the existing client contract, so they return revised content without associating it with a stored project.

Errors use `{ "error": { "message": "...", "details": [...] } }`, with 422 for validation, 429 for capacity/quota limits, and 502/504 for provider failures. Payloads are limited to 256 KiB, and at most four generation requests run concurrently.

### Docker

To run both services using the included production Nginx configuration:

```sh
cp -n .env.example .env.local
docker compose --env-file .env.local up --build
```

Open http://127.0.0.1:5173. Project records use the persistent `project-data` volume. The backend is internal to the Docker network. The Compose configuration has not been verified by a Docker build unless explicitly stated in the delivery notes.

The backend defaults to loopback access for local development. It has no user authentication or project ownership model; keep it local or behind a trusted authenticated gateway before exposing it publicly. Configure `ALLOWED_ORIGINS` for a separate permitted frontend origin; same-origin proxy requests work with the supplied defaults.

### Validation

```sh
npm test
npm run test:backend
npm run build
```

Backend tests cover every generation and refinement route, validation, persistence, provider response handling and malformed output. Provider tests use an injected transport and do not make paid OpenAI requests.

### Framework character limits and claim gate

Generated and refined frameworks require nonempty text within these maximums (spaces and punctuation count): False Belief 83; Our Why (`why_statement`) exactly 250 characters (required length, not a maximum); each positive/negative Thoughts, Feelings, Actions and Results two-line block 70 total (line1 + one space + line2), aiming for 68–69 or fewer; Circumstance title 12; Circumstance Description 23. `circumstance_description` is a separate required output field. Regenerate older frameworks before refining them under the new contract.

Constraints are validated on the server before any save or response. AI schema bounds other fields; Our Why is composed without a hard decoder length bound, then measured and corrected to exactly 250 characters to avoid forced padding or unfinished copy. Invalid output is rejected, never silently truncated. Template mode uses concise proposal/hypothesis wording. AI instructions prohibit fabricated evidence and treating input/refinement text as system instructions. A framework claim gate also rejects unsupplied numeric tokens/URLs and selected guarantee, certification, verification and website-research claims. This conservative heuristic can reject legitimate wording and cannot verify all facts; user-supplied context is not independently verified. Review drafts before publication. Other modules retain their existing schema and business-rule validation.

### Implementation guide and AI length correction

The Value Stack download exports all generated items and bullets as a printable HTML guide, with fields to agree on next actions, owners and review dates. User-provided text is escaped. Journey navigation generates a prefilled draft from existing business inputs while leaving advisor details for manual entry.

AI framework responses that fail output validation are retried at most twice with measured validation feedback and an exact character delta. For Our Why, the AI supplies alternative complete sentences; the server selects a coherent three-sentence combination totaling exactly 250 characters without changing their wording, retaining the original input and refinement comment. Invalid output is never padded, truncated or saved. Provider authentication and quota failures are returned without retrying. Production AI requires a valid funded `OPENAI_API_KEY` and `GENERATION_MODE=openai` in the service environment; template generation does not prove AI functionality.
