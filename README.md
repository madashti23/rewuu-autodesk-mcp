# Rewuu Feedback Forms — MCP server

Rewuu Feedback Forms is AI customer feedback software from [Rewuu](https://rewuu.com/). This repository holds the Autodesk Design and Make Marketplace listing package for the Rewuu Feedback Forms remote MCP server.

Connect any MCP client that supports remote servers to https://rewuu.com/mcp, sign in as the Rewuu business owner, and approve the connection.

## What the server provides

| Tool | What it does |
| --- | --- |
| create_form | Makes and publishes a feedback form and returns its link. |
| list_forms | Lists the business's forms with their links, status and settings. |
| get_form | Reads one form with its link, status and settings. |
| list_rule_sets | Lists the business's rule set choices for forms. |
| list_conversations | Lists customer conversations, newest first, for one form or since a date and time. |
| get_conversation | Reads one customer conversation with every question and answer. |
| add_rule | Adds one rule to a rule set. |
| get_rule_set | Reads one rule set with each rule's status. |
| send_event | Sends an event to a form; the form's rules decide whether a conversation starts and the result returns the link to share. |

## Connect

`mcp-config.json` contains a ready client entry:

```json
{
  "mcpServers": {
    "rewuu": {
      "url": "https://rewuu.com/mcp"
    }
  }
}
```

## Listing package

- `LISTING_FIELDS.md` — paste-ready fields for the Autodesk Design and Make Marketplace submission.
- `mcp-tool-manifest.json` — MCP Tool Manifest for submission.
- `mcp-config.json` — client configuration for the remote server.
- `assets/logo-120x120.png` — listing icon.
- `assets/logo.svg` — logo source.
- `scripts/wording-scan.mjs` — checks public wording.

## Resources

- Website: https://rewuu.com/
- MCP server: https://rewuu.com/mcp
- Documentation: https://rewuu.com/integrations/mcp
- Privacy policy: https://rewuu.com/privacy
- Terms of service: https://rewuu.com/terms
- Repository: https://github.com/madashti23/rewuu-autodesk-mcp

## License

MIT
