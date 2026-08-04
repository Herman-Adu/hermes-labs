# GitHub MCP Setup for Hermes Agent (Windows Desktop)

## Important: where secrets go

| File | Purpose | GitHub PAT? |
|------|---------|-------------|
| `landing-page-v3/.env.local` | **Next.js only** (KIE, public app env) | **No** — wrong place |
| `%LOCALAPPDATA%\hermes\.env` | Hermes secrets (host) | **Yes** — token here |
| `%LOCALAPPDATA%\hermes\config.yaml` | Hermes settings (no secrets ideal) | MCP server definition here |

Dashboard MCP page is mostly a **catalog** of Nous-approved servers (n8n, Linear, …).  
GitHub is **not** always a one-click catalog install — you add it as a **custom stdio server** via config or CLI.

---

## 1. Create PAT (if not done)

Fine-grained: https://github.com/settings/personal-access-tokens/new  
- Name: `hermes-agent-github-mcp`  
- Repos: `Herman-Adu/hermes-labs`  
- Permissions: Contents R/W, Pull requests R/W, Metadata R, Issues R/W (optional)

---

## 2. Put the token in Hermes host `.env` (not project `.env.local`)

Open PowerShell **on the host** (not Docker):

```powershell
# Path is typically:
# C:\Users\herma\AppData\Local\hermes\.env

notepad "$env:LOCALAPPDATA\hermes\.env"
```

Add **one** of these lines (MCP official name is preferred):

```env
GITHUB_PERSONAL_ACCESS_TOKEN=github_pat_...or_ghp_...
```

Optional alias if other tools expect it:

```env
GH_TOKEN=github_pat_...same_value...
```

Save. Do **not** commit this file. Do **not** put the PAT in `landing-page-v3/.env.local`.

---

## 3. Register the MCP server in `config.yaml`

```powershell
notepad "$env:LOCALAPPDATA\hermes\config.yaml"
```

Add (merge under existing keys — do not wipe the file):

```yaml
mcp_servers:
  github:
    command: "npx"
    args: ["-y", "@modelcontextprotocol/server-github"]
    env:
      # Prefer explicit; or rely on process env if Hermes passes host .env through
      GITHUB_PERSONAL_ACCESS_TOKEN: "${GITHUB_PERSONAL_ACCESS_TOKEN}"
    timeout: 60
```

If `${...}` substitution does not expand on your Hermes build, paste the token **only** in the `env:` block temporarily, or use CLI below.

### Prefer CLI if available (host terminal where `hermes` works)

```powershell
hermes mcp add github --command npx --args "-y,@modelcontextprotocol/server-github"
# then ensure GITHUB_PERSONAL_ACCESS_TOKEN is in %LOCALAPPDATA%\hermes\.env
hermes mcp list
```

Dashboard alternative: look for **MCP** → custom / advanced add → **stdio** command `npx` with args `-y` `@modelcontextprotocol/server-github` and env var `GITHUB_PERSONAL_ACCESS_TOKEN`. If the UI only shows catalog cards, use notepad/CLI — that is expected.

---

## 4. Prerequisites on the **host**

- Node.js installed (`node -v`, `npx -v` in PowerShell)
- Restart **Hermes Desktop** fully after config change (MCP loads at startup)

---

## 5. Verify

New chat (or `/reset`), then ask:

> List open PRs on Herman-Adu/hermes-labs

Expect tools named like `mcp_github_*`.

Also from host:

```powershell
hermes mcp list
```

---

## 6. Clean up project `.env.local`

If you added `GH_TOKEN` to `landing-page-v3/.env.local` for this experiment:

1. Move the value to `%LOCALAPPDATA%\hermes\.env` as `GITHUB_PERSONAL_ACCESS_TOKEN=...`
2. Remove `GH_TOKEN` from project `.env.local`
3. Keep only app keys there (e.g. `KIE_API_KEY`)

`.env.local` should stay gitignored — still do not treat it as Hermes config.

---

## 7. Optional: Docker transport (host Docker only)

Only if you prefer official image over npx — still **host** Hermes config, not a Caddy sidecar:

```yaml
mcp_servers:
  github:
    command: "docker"
    args: ["run", "-i", "--rm", "-e", "GITHUB_PERSONAL_ACCESS_TOKEN", "ghcr.io/github/github-mcp-server"]
    env:
      GITHUB_PERSONAL_ACCESS_TOKEN: "${GITHUB_PERSONAL_ACCESS_TOKEN}"
    timeout: 60
```

---

## Why agent sandbox cannot finish this alone

- Hermes MCP client runs in the **Desktop/host** process.
- Agent Docker sandbox has no `hermes` CLI, no host `config.yaml`, and usually no Docker socket.
- Wiring is a **host config** step; after restart, MCP tools appear in chat automatically.
