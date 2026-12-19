---
title: "Connect Claude to heavendata"
description: "Add heavendata to Claude, Claude Code and other AI clients, sign in, choose the account, see what Claude can read and change, and end its access."
sidebar:
  order: 1
---

To connect Claude to heavendata, add the heavendata MCP server to Claude, then sign in
with your heavendata user and choose an account. MCP stands for Model Context Protocol.
The server URL is:

```text
https://mcp.heavendata.app/mcp
```

You need a heavendata user with access to at least one account.

## Add heavendata to Claude

These steps apply to Claude on the web and in the Claude apps. The labels in bold are
Claude's own and can change.

**If you find heavendata in Claude's [connector directory](https://claude.ai/connectors)**,
open it there, select **Connect** and [sign in](#sign-in-and-allow-access).

**Otherwise, add it by its server URL.** On a Free, Pro or Max plan:

1. Open [your connectors](https://claude.ai/customize/connectors).
2. Select **+ Add**, then **Add custom connector**.
3. Enter the server URL and select **Continue**.
4. Name it `heavendata`. For the sign-in, choose OAuth with Claude's own client. heavendata
   doesn't offer automatic registration or API keys.
5. Select **Add**, then **Connect**, and [sign in](#sign-in-and-allow-access).

A Free plan allows one custom connector.

On a Team or Enterprise plan, an Owner adds it once under **Organization settings** >
**Connectors**: **Add** > **Custom** > **Web**, then the server URL. Each member then opens
[their connectors](https://claude.ai/customize/connectors), selects **Connect** and signs
in as themselves. Anthropic's
[help article on custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
says who may add one.

In a chat, select **+**, then **Connectors**, and check that heavendata is turned on.

## Add heavendata to Claude Code

Run:

```sh
claude mcp add --transport http --scope user heavendata https://mcp.heavendata.app/mcp
claude mcp login heavendata
```

`--scope user` makes it available in all your projects. Instead of the second command you
can run `/mcp` inside Claude Code and sign in from there.

If you sign in to Claude Code with your Claude account, a connector you added in Claude is
available in Claude Code too, and you don't need these commands.

## Add heavendata to another AI client

Give the client the server URL `https://mcp.heavendata.app/mcp`. It must connect to a
remote MCP server over Streamable HTTP and sign in with OAuth, identifying itself with a
client ID metadata document. heavendata offers no API key and no dynamic client
registration.

For ChatGPT, see [Connect ChatGPT to heavendata](/en/ai-clients/connect-chatgpt.html).

## Sign in and allow access

Your browser opens heavendata. Sign in if you are asked to. The next page asks whether to
allow the program to use heavendata as you. For Claude it reads **Allow a program at
claude.ai to use heavendata as you?**, and for Claude Code **Allow a program on this
computer to use heavendata as you?** Allow it only if you started this yourself, just now.

| On the page | What it means |
| --- | --- |
| **Account** | The account Claude works in. Shown if you can open more than one. |
| **Allow it to work in other accounts you can open** | Off unless you tick it. Ticked, you can tell Claude in each chat which account to work in. |
| **Allow it to change data** | Ticked when the page opens. Clear it and Claude can only read. |

Select **Allow**. To change these choices later, remove heavendata from Claude, add it
again and sign in.

## What Claude can do

Claude can do only what your own permissions allow in the account.

| You can ask it to | Notes |
| --- | --- |
| Find products and product variants, and read their attribute values and prices | By text, SKU, article number, product type, category or attribute value, in each of the account's languages |
| Count products | In total, per product type, per category or per tag |
| Look up how the account is set up | Attributes, categories, product types, price lists, tags, product views, languages, and custom entities with their records |
| Export products | As an Excel, CSV or JSON file, with a link to download it |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**, and works where your AI client can pass the file on |

It doesn't set up product types, channels or publishing.

For example:

- "Show me the product with SKU 4012345-01, with its German and English descriptions."
- "How many products are in each category under Outdoor?"
- "Export the products of the category Sale as an Excel file."
- "Raise the prices of the products in the category Sale by 10%."

Check what Claude says it will change before you let it. Each person can make 600 calls a
minute in an account.

## What is sent where

- Claude asks heavendata for data as you. What heavendata answers goes to Anthropic, the
  company that runs Claude, under your own agreement with Anthropic. With another AI
  client, it goes to that client's vendor.
- heavendata runs no AI model of its own here. The model is your AI client's.
- Only the account you allow is read, and other accounts only if you ticked **Allow it to
  work in other accounts you can open**.

## End Claude's access

Your AI client stays signed in for up to 30 days, then asks you to sign in again. To end
it earlier:

- **In Claude**, open [your connectors](https://claude.ai/customize/connectors), select
  heavendata and choose **Disconnect**, or **Remove** to take it out altogether.
- **In Claude Code**, run `claude mcp logout heavendata`, then, to remove the server,
  `claude mcp remove heavendata`.
- **In heavendata**, open your
  **Security** page at `https://www.heavendata.app/security` in another browser or on another
  device. Under **Signed-in browsers**, select **Sign out** next to the browser you allowed
  the access in. The access ends within the hour.

Don't rely on signing out of heavendata in your browser to end the access. It also ends
when you lose your access to the account. See
[Security for your sign-in](/en/organization-settings/sign-in-security.html).
