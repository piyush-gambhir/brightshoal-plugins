# Brightshoal publisher guide

Use the Brightshoal publisher identity. Check for an existing listing before creating one. Keep account credentials, browser recordings and private review notes out of this public repository.

## Prepare the release

With Node 24 or newer and Python 3, run `npm run package`. This checks manifest versions, listing fields, OAuth metadata, skill references and the contents of both ZIPs. Use `claude plugin validate ./plugins/brightshoal` for Claude's local checks. Record the commit and archive hashes. Confirm the deployed MCP server supports the workflows before uploading anything.

To refresh the packaged skills from a reviewed platform checkout, run `node scripts/package.mjs <platform-path> --sync`. Review the diff, including any retired skills, then run the same command without `--sync` to verify parity. Never export internal research drafts. The publisher checks the SDK metadata and deployed resource digests against the packaged files before release.

## Listing copy

**Brightshoal**

Leads, analytics and SEO

Connect a Brightshoal account to review leads, discover unanswered customer questions and investigate search performance. Compare bookings, ad outcomes and campaign activity in the projects you can access. Prepare assistant changes and social drafts. Review and approve each requested change in Brightshoal before it runs.

- Publisher and proposed handle are Brightshoal and `brightshoal`.
- Category is Productivity. Use Marketing where offered.
- [Website](https://brightshoal.com) · [Documentation](https://brightshoal.com/developers#mcp) · [Support](https://brightshoal.com/support) · [Privacy](https://brightshoal.com/privacy) · [Terms](https://brightshoal.com/terms)
- Contact is hello@brightshoal.com. The square [PNG](plugins/brightshoal/assets/icon.png) is included in the package.
- The server is `https://api.brightshoal.com/mcp`. OAuth is required. Use CIMD with PKCE. Keep credentials out of package files.
- The plugin includes workflow instructions and connects directly to Brightshoal. Reads can include personal information from leads, conversations and bookings. Reports may use connected providers and quotas. An approved social publication can reach external audiences. Verify retention, recipients, audience age and legal acknowledgments with the publisher before answering portal questions.

## Submission order

1. In the [Claude directory](https://claude.ai/directory/manage), submit the MCP connector first. Verify the publisher organization, tool classifications, URL, OAuth flow, support contact and permanent slug. Submit the plugin from `piyush-gambhir/brightshoal-plugins` at `plugins/brightshoal` in that same organization. Validate the release commit in the portal, pair both listings and use manual publishing.
2. For [ChatGPT and Codex](https://platform.openai.com/plugins), use `dist/brightshoal-openai-0.2.0.zip`. This variant adds the required OpenAI OAuth extension on the server entry. Verify developer identity and domain, authorize the test account and inspect tool scans and imported review cases. Enter reviewer access and a private walkthrough link in the dashboard.
3. For [Grok Bot and Cursor](https://grok.com/marketplace/submit-a-plugin), use the public repository and both distribution targets. Use the [logo URL](https://raw.githubusercontent.com/piyush-gambhir/brightshoal-plugins/main/plugins/brightshoal/assets/icon.png). Confirm each app works before attesting. Check Grok availability separately.
4. For Perplexity Computer, test the portable Agent Plugins import with `dist/brightshoal-portable-0.2.0.zip`. Confirm a public publisher route with Perplexity before claiming a directory listing.

## Reviewer setup and walkthrough

Use a dedicated synthetic organization with an operator able to read projects, conversations, bookings and leads and propose lead outcomes. Provide a sign-in path that works without personal MFA or staff assistance. Restrict it to the sample organization. Do not weaken authentication on any customer account.

Create a Harbor Studio project, an open Sam Demo lead with an unanswered pricing question, two sample conversations about availability, one upcoming booking and a cancelled booking. Keep a separate private control project outside the grant. Use no real customer information.

Record a clean session. Show sign-in, project selection and the permissions granted. Run the five positive and three negative prompts in [the manifest](plugins/brightshoal/plugin.json) in order. Show that the lead stays open while pending, decline the review and check the unchanged outcome. Do not publish or contact anyone. Record each expected and actual tool and outcome, then disconnect and confirm a new call requires authorization. Redact tokens and review links. Restore the synthetic starting state before handing off.

For native skill clients, check discovery, fetch only the selected instructions and verify reference digests. Repeat with a restricted grant and confirm hidden resources cannot be read. On packaged clients confirm each workflow appears once and missing tools lead to a permission explanation. Recheck the deployed version and links before publication. Add directory links to the site only after they resolve.
