# Repository Hand-off: Delivering Full Git History to a Client

Use this guide when the client wants **their own GitHub repo** with the **complete commit history, branches, and tags** from `janvibuilds/Leafwise`, while your original repo remains untouched.

---

## What this does

| Before | After |
|--------|-------|
| One repo at `github.com/janvibuilds/Leafwise` | **Two** independent repos: |
| | - `janvibuilds/Leafwise` (unchanged) |
| | - `client-org/Leafwise` (identical history, new owner) |

The client gets a **stand-alone copy** they fully control — private/public settings, collaborators, CI/CD, branches, tags — without any connection to your account.

---

## Prerequisites

- You have **write access** to create a repo in the client's GitHub organization (or a Personal Access Token with `repo` scope from someone who does).
- Git is installed on your machine.
- You know the exact target repo URL (e.g., `https://github.com/client-org/Leafwise.git`).

---

## Step-by-step

### 1️⃣ Create an **empty** repo on the client's GitHub

1. Go to **New repository** while logged into the client's account/org.
2. **Repository name:** `Leafwise` (or whatever you agreed on).
3. **Visibility:** Private (recommended) or Public.
4. **⚠️ Critical:** **Uncheck** all initialization options — **no** README, `.gitignore`, license, or default branch.  
   You want a **completely empty** repo so the push can fast-forward all history.

### 2️⃣ Clone the source as a mirror (preserves every ref)

```bash
# From any working directory
git clone --mirror https://github.com/janvibuilds/Leafwise.git
```

- Creates a **bare** repo at `Leafwise.git/` containing **all branches, tags, and full history**.
- The original `janvibuilds/Leafwise` on GitHub is **untouched**.

### 3️⃣ Push the mirror into the client's empty repo

```bash
cd Leafwise.git

# Replace with the client's actual repo URL
git push --mirror https://github.com/client-org/Leafwise.git
```

**What `--mirror` copies:**

| Ref type | Result |
|----------|--------|
| `main` (or whatever default branch) | Becomes the target's default branch |
| All other branches (`feature/*`, `dev`, etc.) | Pushed with identical names |
| All tags (`v1.0`, `release-*`, etc.) | Pushed as-is |
| Remote-tracking refs | Become the new baseline in the target |

### 4️⃣ Verify

Open `https://github.com/client-org/Leafwise` — you should see:
- Same commit count
- Same branch list (click "Branches" → "All")
- Same tags (click "Releases" → "Tags")

> Commit **hashes will differ** (because the repo UUID changes), but the **graph of commits, messages, dates, and authors is identical**.

### 5️⃣ (Optional) Clean up local mirror

```bash
cd ..
rm -rf Leafwise.git
```

---

## Authentication options

| Method | When to use | Example |
|--------|-------------|---------|
| **PAT in URL** | Quick one-off; you have a token with `repo` scope | `git push --mirror https://ghp_TOKEN@github.com/client-org/Leafwise.git` |
| **SSH** | You have SSH keys registered for the client org | `git push --mirror git@github.com:client-org/Leafwise.git` |
| **GitHub CLI (`gh`)** | You prefer `gh` workflow | `gh repo create client-org/Leafwise --private --source=Leafwise.git --push` (but `--mirror` is safer for full refs) |

> **Never** paste real tokens in documentation or commit messages. Use a credential helper or environment variable.

---

## One-liner (if you have a PAT ready)

```bash
git clone --mirror https://ghp_YOURTOKEN@github.com/janvibuilds/Leafwise.git && \
cd Leafwise.git && \
git push --mirror https://ghp_YOURTOKEN@github.com/client-org/Leafwise.git
```

---

## What to tell the client

> "The repo at `github.com/client-org/Leafwise` now contains the **entire history** of the project — every commit, branch, and tag. It's a completely independent copy. You can:
> - Make it private/public
> - Add/remove collaborators
> - Set up your own CI/CD
> - Push new commits without affecting our `janvibuilds/Leafwise` repo
> 
> If you later want to sync new commits from our repo, just re-run the `git push --mirror` command (or add our repo as a remote and fetch/merge)."

---

## Related docs

- [Getting started](getting-started.md) — local development setup
- [Deployment](deployment.md) — production deployment (Vercel + Docker + Supabase)
- [Architecture](architecture.md) — system design and request lifecycles