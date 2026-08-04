# GitHub MCP Setup for Hermes Agent

Add this to your **host** `~/.hermes/config.yaml` (the Hermes Agent config on your machine, not inside Docker):

```yaml
mcp_servers:
  github:
    command: "npx"
    args: ["-y", "@modelcontextprotocol/server-github"]
    env:
      GITHUB_PERSONAL_ACCESS_TOKEN: "ghp_xxxxxxxxxxxxxxxxxxxx"
    timeout: 60
```

## Prerequisites

1. **Node.js** — required for `npx`. Install from [nodejs.org](https://nodejs.org/) if not present.
2. **GitHub Personal Access Token** — create at [github.com/settings/tokens](https://github.com/settings/tokens) with at least `repo` scope.
3. **MCP Python package** (optional, not needed for this server) — `pip install mcp` in your Hermes environment.

## After Configuring

1. Restart Hermes Desktop (or the Hermes process)
2. On startup, Hermes connects to the GitHub MCP server and discovers its tools
3. Tools are registered with the `mcp_github_*` prefix, e.g.:
   - `mcp_github_list_issues`
   - `mcp_github_create_pull_request`
   - `mcp_github_search_repositories`
   - `mcp_github_get_file_contents`
   - `mcp_github_create_or_update_file`
4. These tools appear alongside built-in tools in every conversation

## Verify

Run `/reset` in a new chat, then ask:
> "List the open issues on Herman-Adu/hermes-labs"

If MCP is connected, Hermes will call `mcp_github_list_issues` and show results.

## Troubleshooting

- **"Failed to connect to MCP server 'github'"** — ensure Node.js is installed and on PATH, and the token is valid
- **Tools not appearing** — check `~/.hermes/config.yaml` has correct indentation under `mcp_servers:`
- **Server timeout** — increase `timeout: 120` for large repos
- Restart Hermes after any config change — MCP servers are loaded at startup only