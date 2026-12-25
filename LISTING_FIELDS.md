# Autodesk Design and Make Marketplace — listing fields (paste-ready)

Prepared 2026-12-25 from the official Autodesk App Submission Form (marketing and technical information), the getting started guide and the MCP publisher guide. Field limits are quoted in the right column.

## Publisher profile

| Field | Value |
| --- | --- |
| Publisher type | Individual |
| Company | Rewuu |
| Product | Rewuu Feedback Forms |
| Category | AI customer feedback software |
| Contact email | madashti23@gmail.com |
| Website | https://rewuu.com/ |
| Support | https://rewuu.com/help |
| Privacy policy | https://rewuu.com/privacy |
| Terms of service | https://rewuu.com/terms |

## App info

| Field | Value | Limit |
| --- | --- | --- |
| App name | Rewuu Feedback Forms | 50 characters |
| App type | Web-based (MCP server) | |
| Program | Plugin (MCP server) | |
| OS | Any (remote server) | |
| Cloud product URL | https://rewuu.com/mcp | |
| Category | AI customer feedback software | |
| Price | Free | |
| Version | 1.0.0 | |
| Website | https://rewuu.com/ | |
| Support | https://rewuu.com/help | |
| Privacy policy | https://rewuu.com/privacy | |
| Terms of service | https://rewuu.com/terms | |
| Documentation | https://rewuu.com/integrations/mcp | |
| Repository | https://github.com/madashti23/rewuu-autodesk-mcp | |

## App name (max 50)

Rewuu Feedback Forms

## App short description (max 200)

Connect an AI assistant to Rewuu Feedback Forms over MCP to make feedback forms and read customer conversations.

## App description (max 4000)

Rewuu Feedback Forms is AI customer feedback software. It helps a business learn why customers chose its product, where friction appeared, and what would make them recommend it.

Rewuu Feedback Forms runs a remote MCP server at https://rewuu.com/mcp. Connect any MCP client that supports remote servers, sign in as the Rewuu business owner, and approve the connection.

With the access the owner allows, an AI assistant can:
- Make a feedback form from a name and purpose and return its published link.
- List and inspect forms, their links, settings and collection status.
- List and read original customer conversations, each with every question and answer as written.
- Add a rule to a rule set when the owner asks, and read rule sets.
- Send an event to a form; the form's rules decide whether a conversation starts and the result returns the invitation link to share.

Connections expire automatically after 90 days. Customer contact details and withdrawn conversations are not returned by the server.

Privacy policy: https://rewuu.com/privacy
Terms of service: https://rewuu.com/terms
Documentation: https://rewuu.com/integrations/mcp

## Version info

1.0.0
- Initial release.
- Tools: create_form, list_forms, get_form, list_rule_sets, list_conversations, get_conversation, add_rule, get_rule_set, send_event.

## Documentation section (max 2000)

1. Open https://rewuu.com/integrations/mcp for setup steps for any MCP client.
2. Add https://rewuu.com/mcp as a remote MCP server in your client.
3. Start the connection and sign in at Rewuu as the business owner and choose Allow.
4. Ask your assistant to list forms or create a form, and confirm the tools appear.
5. See the MCP reference at https://rewuu.com/docs/api for tool names and permissions.

## Installation/Uninstallation (max 1000)

No install is needed. Rewuu Feedback Forms is a remote MCP server at https://rewuu.com/mcp.
Add the server URL in your MCP client and approve the connection as the Rewuu business owner.
To disconnect, remove the server from your client, or open Settings > Integrations > Connected apps in Rewuu and disconnect it. Grants also expire after 90 days.

## Additional Information (max 2000)

Website: https://rewuu.com/
Documentation: https://rewuu.com/integrations/mcp
Support: https://rewuu.com/help
Privacy policy: https://rewuu.com/privacy
Terms of service: https://rewuu.com/terms
Source and listing package: https://github.com/madashti23/rewuu-autodesk-mcp
MCP Tool Manifest: mcp-tool-manifest.json (submitted with this listing)
Connection: remote MCP server at https://rewuu.com/mcp.

## Known Issues (max 1000)

The MCP server connects as the Rewuu business owner and acts only on that business.
Connected assistants cannot modify or delete existing forms, conversations or rules.
The server does not return customer contact details or withdrawn conversations.
A connection lasts 90 days unless revoked.

## App icon (required)

- File: `assets/logo-120x120.png`
- Size: 120 x 120 pixels, PNG, transparent-aware
- Source: `assets/logo.svg`

## App screenshots (optional; up to 10)

- Allowed: png, gif, jpg, jpeg
- Maximum dimensions: 2000 x 2000 pixels
- DPI: 96 or 72
- Maximum file size: 20 MB each
- Suggested set: (1) Rewuu Feedback Forms dashboard, (2) an MCP client showing the Rewuu tools, (3) a customer conversation view. Add a caption to each.

## MCP server artifacts (required)

1. MCP Tool Manifest: `mcp-tool-manifest.json`
2. Publisher Declaration Form: https://airtable.com/appHPAcNTdVz1ff79/pagR4kGoN4qjIYGGY/form

## Submission

1. Sign in at https://apps.autodesk.com/en and complete the publisher profile as an individual.
2. Complete the Publisher Declaration Form.
3. Open Publisher Corner https://apps.autodesk.com/en/MyUploads, paste the fields above, upload the icon and screenshots, and attach `mcp-tool-manifest.json`.
4. Submit. Autodesk replies within 24 hours.
