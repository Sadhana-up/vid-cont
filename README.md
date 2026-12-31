# CRX Explainer

Ask a question, get an animated explainer video with voice over.

Current status: **ADK research + scene planning + Kokoro TTS + Remotion video
rendering**. A question is researched by a Google ADK agent and turned into a
Pydantic-validated scene plan by a second ADK planner agent. Each scene's
narration is synthesized locally with Kokoro-82M, the lesson is re-timed to the
real audio durations, rendered to an animated MP4 with Remotion, and played
back in the app.

See `PROCEDURE.txt` for the full pipeline plan and `TECH_STACK.txt` for tools.

## Requirements

- Python 3.11+
- [`uv`](https://docs.astral.sh/uv/)
- Node 18+ (Remotion renders with its bundled headless browser and FFmpeg)

## Setup

```bash
uv sync
uv run python scripts/download_kokoro.py
cd remotion && npm install
```

The Kokoro download is about 340 MB and is stored in `models/kokoro/` (ignored by
git).

## Run

```bash
uv run uvicorn app.main:app --reload
```

Then open http://127.0.0.1:8000

## Auth

Users sign in with email + password or Google OAuth. Sessions are stored in
SQLite (`data/auth.db`) and the browser gets an HttpOnly `crx_session` cookie.
"Remember me" sessions use a 7-day cookie extended while active; otherwise the
server session expires after 12 hours of inactivity and is refreshed while
active. The question and job endpoints require a session and a verified email.

Email verification and password-reset links are sent with Resend when
`RESEND_API_KEY` is configured; otherwise links are logged to the server log
for local development. Password resets revoke all sessions, changing a
password revokes other sessions, and account changes are recorded in the
`auth_audit` table.

To enable Google sign-in, set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in
`.env` and add `http://127.0.0.1:8000/api/auth/google/callback` as an
authorized redirect URI. If `CRX_BASE_URL` changes, update the redirect URI to
use that host. Signed-in users can connect Google from Account settings; the
Google email must match their account email.

## API

| Method | Path                      | Description                                   |
| ------ | ------------------------- | --------------------------------------------- |
| GET    | `/api/health`             | Health check                                  |
| POST   | `/api/auth/sign-up`       | `{"name","email","password","remember"}`, creates session |
| POST   | `/api/auth/sign-in`       | `{"email","password","remember"}`, creates session |
| POST   | `/api/auth/sign-out`      | Ends session and clears cookie                |
| POST   | `/api/auth/sign-out-all`  | Ends all sessions for the user                |
| GET    | `/api/auth/me`            | Current user + linked providers               |
| PATCH  | `/api/auth/me`            | Update name/email (re-verifies new email)     |
| POST   | `/api/auth/change-password` | Change or set password                      |
| POST   | `/api/auth/delete-account` | Delete account (password confirmation)       |
| POST   | `/api/auth/forgot-password` | Send password-reset link                    |
| POST   | `/api/auth/reset-password` | Reset password from token                    |
| POST   | `/api/auth/resend-verification` | Resend verification link                |
| GET    | `/api/auth/verify-email`  | Verify email from link                        |
| GET    | `/api/auth/google`        | Starts Google OAuth flow (`?link=1` links)    |
| GET    | `/api/auth/google/callback` | Google OAuth callback                       |
| POST   | `/api/ask`                | Accepts `{"question": "..."}`, returns job id |
| GET    | `/api/jobs/{id}`          | Current job status + storyboard               |
| GET    | `/api/jobs/{id}/events`   | SSE stream of progress updates                |
| GET    | `/api/jobs/{id}/manifest` | Final lesson manifest (409 until ready)       |
| GET    | `/api/jobs/{id}/video`    | Rendered MP4 stream (409 until ready)         |

## Video engine

The Remotion project lives in `remotion/`. It reads a lesson JSON, builds a
contiguous timeline from the scene frame fields, and renders animated title,
bullets, diagram, and equation scenes with a persistent teacher presenter,
sentence captions, scene header, and progress bar.

Preview the demo lesson in Remotion Studio:

```bash
cd remotion
npm run studio
```

Render any saved lesson JSON to `output/videos/<name>.mp4`:

```bash
cd remotion
node scripts/render.mjs ../output/lessons/test-vaccines-45s.json
```

Set `CRX_RENDER_ENABLED=false` to stop jobs after the storyboard without
rendering, or `CRX_TTS_ENABLED=false` to render silent videos.

## Visual themes

Every lesson gets a theme with its own background, palette, and fonts:

| Theme        | Background               | Best for                         |
| ------------ | ------------------------ | -------------------------------- |
| `midnight`   | dark dot grid + glows    | space, physics, computer science |
| `paper`      | warm ruled paper         | history, literature, humanities  |
| `chalkboard` | green chalkboard + frame | biology, classroom, young learners |
| `blueprint`  | technical blue grid      | math, engineering, technical topics |
| `sunset`     | plum/orange with waves   | creative arts, inspiration       |

The planner chooses `theme` based on subject, audience, and any explicit style
request. If a lesson JSON has no theme, Remotion picks one deterministically
from the title and subject. Override it by setting `"theme"` in the lesson JSON
to one of the names above.

## Voice over (TTS)

Narration is generated locally with Kokoro-82M through `kokoro-onnx` — free,
offline, and no API key:

```env
CRX_TTS_ENABLED=true
CRX_TTS_PROVIDER=kokoro
CRX_TTS_VOICE=am_michael
CRX_TTS_SPEED=1.0
CRX_TTS_LANG=en-us
CRX_TTS_KOKORO_MODEL_PATH=models/kokoro/kokoro-v1.0.onnx
CRX_TTS_KOKORO_VOICES_PATH=models/kokoro/voices-v1.0.bin
```

The pipeline writes per-scene WAV files to `remotion/public/audio/<job_id>/`,
measures their real durations, re-times all scene boundaries, then Remotion
plays each clip with `<Audio>` inside its scene.

Example:

```bash
curl -c cookies.txt -X POST http://127.0.0.1:8000/api/auth/sign-up \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ada","email":"ada@example.com","password":"password123"}'

curl -b cookies.txt -X POST http://127.0.0.1:8000/api/ask \
  -H 'Content-Type: application/json' \
  -d '{"question":"I don'"'"'t understand photosynthesis"}'
```

## Project layout

```
app/
  main.py      FastAPI app, static mount, entrypoint
  config.py    Settings (fps, resolution, auth, email)
  auth.py      Email/password + Google OAuth sessions
  email.py     Resend email sender with dev console fallback
  models.py    Scene / Lesson / Job schema
  store.py     In-memory job store + SSE pub/sub
  pipeline.py  question -> research -> scene plan -> TTS -> render
  tts.py       Kokoro-82M narration + scene re-timing
  renderer.py  Runs the Remotion renderer as a subprocess
  routes.py    API routes
  ai/
    researcher.py  ADK agent: explanation + narration
    planner.py     ADK agent: structured lesson JSON
remotion/      Remotion video engine (React + TypeScript)
scripts/       Model download helpers
static/        Frontend (auth, ask form, progress, video, storyboard)
```

## Next steps

1. Add word-level caption timing synced to the generated narration.
2. Add more visual scene types and a reusable component library.
3. Persist jobs in SQLite and clean up old lesson/video/audio artifacts.
