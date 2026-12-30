# Brightshoal plugins

Use your Brightshoal account to triage leads, investigate a traffic drop, review bookings or plan social posts. Start with a specific question such as “Which enquiries need follow-up?” or “Which landing pages lost search traffic last week?”

Brightshoal connects to `https://api.brightshoal.com/mcp`. Compatible hosts can discover relevant workflows and fetch instructions and references on demand. The plugin also includes portable Markdown skills for clients that load them from disk. Use one installation per client to avoid duplicate workflows. Packaged skills are visible locally even if the connection lacks a required tool. The server checks access on every request.

## Install

**Claude Code**

```sh
claude plugin marketplace add piyush-gambhir/brightshoal-plugins
claude plugin install brightshoal@brightshoal
```

**Codex**

```sh
codex plugin marketplace add piyush-gambhir/brightshoal-plugins
```

Then open `/plugins` in Codex and install **Brightshoal**.

**Grok Bot and Cursor**

Both clients share the plugin in `plugins/brightshoal/.cursor-plugin/plugin.json`. The repository catalog is `.cursor-plugin/marketplace.json`. The plugin uses the same remote server as Claude Code and discovers available tools when you connect.

To try the connection directly in Cursor, add the `brightshoal` entry below to the existing configuration in `~/.cursor/mcp.json` if you have not installed the plugin.

```json
{
  "mcpServers": {
    "brightshoal": {
      "type": "http",
      "url": "https://api.brightshoal.com/mcp",
      "auth": {
        "CLIENT_ID": "https://cursor.com/oauth/mcp-client.json"
      }
    }
  }
}
```

**ChatGPT and Perplexity**

Where plugin imports are enabled, select the Agent Plugins ZIP from the release. Authenticate with Brightshoal. If imports are unavailable, use a supported remote connector. Availability depends on your plan and workspace policy.

**Other MCP clients**

Add `https://api.brightshoal.com/mcp` as a remote (streamable HTTP) MCP server.

## Signing in

The first time a tool runs, your client opens Brightshoal in the browser. Sign in and review the requested permissions. Account access covers current and future eligible memberships. Use `list_organizations` when available, then pass the intended `org_id` to each business tool. Platform staff privileges do not add memberships. Disconnect it any time under **Settings > Account > MCP connections** in the console.

## What it can do

- **Read** with your own role: leads, conversations, assistants, knowledge, bookings, chat analytics, Google Analytics, outreach statistics, Business Profiles and Search (sites, findings, drafts, AI answer visibility and To do items).
- **Propose changes**, such as editing an assistant draft or updating a lead. A change never runs on its own: it opens a review in your Brightshoal console and runs only after you approve it there.
- Authorized admins can request social publication or scheduling after console review. A map refresh can spend paid checks. Some provider reads use quota or incur charges. Check the action, destination and cost before proceeding.
- Direct messages, credential management, payments and membership administration are excluded.

## Verify a connection

1. Sign in with a test organization and grant project read access.
2. Ask "Which Brightshoal projects can I access?" Confirm that `list_projects` returns only projects in that organization.
3. Disconnect the client in Brightshoal. Repeat the request and confirm that a new tool call requires sign-in.

## Support

hello@brightshoal.com · [Privacy](https://brightshoal.com/privacy) · [Terms](https://brightshoal.com/terms) · [Developers](https://brightshoal.com/developers)

## Website workspace

The product site lives in [`apps/web`](apps/web). From the repository root, run
`make web-dev` for a local preview on port 3000 (Python 3 and npm), or
`make web-check` to check the scripts and links and build the static site in
`apps/web/.output` with Node.js. The website has no runtime dependencies.

## Distribution

See the [publisher guide](MARKETPLACES.md) for portable and OpenAI ZIPs, skill synchronization and review scenarios.
