# Brightshoal plugins

Connect your AI assistant to your [Brightshoal](https://brightshoal.com) account. The `brightshoal` plugin adds the Brightshoal MCP server (`https://api.brightshoal.com/mcp`) to Claude Code, Claude, Codex, ChatGPT, Grok Bot and Cursor, so you can ask about your leads, conversations, assistants, analytics and Search work in plain language.

It contains the server connection and nothing else: no skills, commands, hooks or local code.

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
{ "mcpServers": { "brightshoal": { "url": "https://api.brightshoal.com/mcp" } } }
```

**Other MCP clients**

Add `https://api.brightshoal.com/mcp` as a remote (streamable HTTP) MCP server.

## Signing in

The first time a tool runs, your client opens Brightshoal in the browser. Sign in, choose the organization, and untick any permission you do not want the client to have. Disconnect it any time under **Settings > Account > MCP connections** in the console.

## What it can do

- **Read** with your own role: leads, conversations, assistants, knowledge, bookings, chat analytics, Google Analytics, outreach statistics, Business Profiles and Search (sites, findings, drafts, AI answer visibility and To do items).
- **Propose changes**, such as editing an assistant draft or updating a lead. A change never runs on its own: it opens a review in your Brightshoal console and runs only after you approve it there.
- Keys, users, payments and outbound sending are not available through the plugin.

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
