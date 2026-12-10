# Deployment

How to put Leafwise on the internet. Three pieces, each deployable
independently:

```text
your-domain.com        ┐
app.your-domain.com    ┴─▶  Vercel project (frontend/, Next.js)     ──▶  Supabase
                                                                    (Auth · Postgres · Storage)
api.your-domain.com    ───▶  Docker container (backend/, FastAPI)   ──▶  Supabase
```

The frontend is **one** Next.js deployment serving two hostnames; `proxy.ts`
routes between them. The backend is stateless (model baked into the image,
images in Supabase Storage), so any container host works. Supabase is hosted;
you only need to create the project and apply the schema.

> **Before you start:** a domain you control DNS for. The site needs the apex
> **and** an `app.` subdomain pointing at the same deployment, and the
> `@supabase.co` session cookies span both.

---

## 1. Supabase (production project)

1. Create a project at [supabase.com](https://supabase.com).
2. Apply the schema + seed (see [../supabase/README.md](../supabase/README.md)):
   migrations create the `predictions`/feedback tables, RLS policies, and the
   private `prediction-images` bucket; `seed.sql` inserts the 38 classes.
3. **Authentication → URL Configuration** — set production values:
   - Site URL: `https://your-domain.com`
   - Redirect URLs:
     - `https://your-domain.com/auth/callback`
     - `https://app.your-domain.com/**`
4. If you use the Google button, enable the Google provider and add
   `https://your-domain.com/auth/callback` to its allowed/default redirect
   URLs in Google's console.
5. Note the values you will need below (**Settings → API**):
   project URL, publishable key (`sb_publishable_…`), secret/service-role key
   (`sb_secret_…`), and — for legacy HS256 projects — the JWT secret. Modern
   ES256 projects are verified against the project JWKS automatically, but
   the backend still requires `SUPABASE_JWT_SECRET` to be present (leave the
   real secret in place; see `backend/app/config.py`).

## 2. Backend (FastAPI) — Render, Railway, Fly.io, or any Docker host

The repo ships a production `backend/Dockerfile` (Slim Python + pinned
`requirements.txt`, model assets copied in). Build context is `backend/`:

```bash
docker build -t leafwise-api backend/
docker run --env-file backend/.env -p 8000:8000 leafwise-api
curl localhost:8000/health/ready   # 200 once the model has loaded
```

On a host, create a **Web Service** with:

- Runtime: Docker, context/root = `backend/`
- Start command: the image `CMD` already runs
  `uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}`
  (`$PORT` is injected by Render/Railway; never hard-code a port)
- Health check path: `/health/ready` (`/health/live` is unconditional)

Environment variables (see [../backend/.env.example](../backend/.env.example)
for the dev defaults):

| Variable | Production value |
| --- | --- |
| `ENVIRONMENT` | `production` |
| `SUPABASE_URL` | `https://<ref>.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | `sb_secret_…` (**server-only**, never exposed to the browser) |
| `SUPABASE_JWT_SECRET` | legacy JWT secret (required by config validation) |
| `CORS_ORIGINS` | `https://your-domain.com,https://app.your-domain.com` |

**Sizing:** TensorFlow inference needs roughly 1–2 GB of RAM. The smallest
free tiers (512 MB) will likely OOM or time out — use a small paid instance
(a few $/month) or self-host the container. No persistent disk is needed:
uploads go to Supabase Storage and the model is baked into the image.

## 3. Frontend (Next.js) — Vercel

1. Import the repository into Vercel. **Root Directory: `frontend/`**
   (framework auto-detection handles the rest).
2. Add the environment variables below (from
   [../frontend/.env.example](../frontend/.env.example)). `NEXT_PUBLIC_*`
   values are inlined at **build** time — change one and redeploy.
3. **Domains:** add both `your-domain.com` and `app.your-domain.com` to the
   *same* project, with the DNS records Vercel shows. The proxy expects both
   hostnames to reach this deployment.

| Variable | Production value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_…` |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` |
| `NEXT_PUBLIC_APP_URL` | `https://app.your-domain.com` |
| `NEXT_PUBLIC_COOKIE_DOMAIN` | `your-domain.com` (the apex — required for the shared session cookie) |
| `NEXT_PUBLIC_API_URL` | `https://api.your-domain.com` (your backend URL) |

## 4. Verify the deployment

Run through this list once, in order:

- [ ] `GET https://api.your-domain.com/health/ready` returns 200.
- [ ] `https://your-domain.com` shows the marketing site.
- [ ] `https://your-domain.com/supported-plants` lists 38 classes — this
      page is rendered from the backend, so it proves frontend ↔ API
      connectivity and CORS.
- [ ] `https://app.your-domain.com` redirects to `/login` on the apex.
- [ ] Sign up (or sign in with Google), land on the dashboard, scan a leaf,
      and open History — the saved image must load (signed Storage URL).
- [ ] Password reset email arrives and the link lands on the apex domain.

## Troubleshooting

| Symptom | Likely cause / fix |
| --- | --- |
| CORS errors in the browser console | Backend `CORS_ORIGINS` must list **both** `https://your-domain.com` and `https://app.your-domain.com`, exactly (scheme included). |
| Every API call returns 401 | `SUPABASE_JWT_SECRET` doesn't match the project, or `SUPABASE_SERVICE_ROLE_KEY` is a publishable key (the backend refuses `sb_publishable_…` there by design). |
| Login loop between apex and `app.` | `NEXT_PUBLIC_COOKIE_DOMAIN` must be the apex domain; clear cookies for both hosts and sign in again. |
| Redirects go to `*.vercel.app` | `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_APP_URL` still hold preview or `lvh.me` values — set the real domains and redeploy. |
| `/health/ready` stays 503 | Model assets failed to load — check container logs; confirm `models/` is inside the image and the instance has enough RAM. |
| Scan works but history images 404/403 | Signed URLs expired or wrong bucket: check `PREDICTION_BUCKET` matches Supabase Storage, and the service-role key is correct. |
| Mixed-content warnings | `NEXT_PUBLIC_API_URL` must be `https://…` in production. |

## Known gaps before a public launch

- **Rate limiting** is not implemented in the app. Configure it at the
  platform edge (Render/Vercel controls or Cloudflare) — especially on the
  predict endpoint, which costs real compute per call.
- **Email confirmation** is off in the documented dev setup (avoids Supabase
  free-plan rate limits). Re-enable it in production if you rely on verified
  addresses; password reset works either way.
- The model is an academic Plant Village classifier (see
  [../backend/models/MODEL_CARD.md](../backend/models/MODEL_CARD.md)) —
  keep the responsible-use framing on the site; it is not field advice.
