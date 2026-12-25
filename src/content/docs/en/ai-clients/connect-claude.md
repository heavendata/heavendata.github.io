---
title: "Connect Claude to heavendata"
description: "Add heavendata to Claude, Claude Code and other AI clients, sign in, choose the account, see what Claude can read and change, and sign it out."
sidebar:
  order: 1
---

To connect Claude to heavendata, add the heavendata MCP server to Claude, then sign in
with your heavendata user and choose an account. MCP stands for Model Context Protocol.
The server URL is:

```text
https://mcp.heavendata.app/mcp
```

You need a heavendata user with access to at least one account. For another AI client,
see [Add heavendata to another AI client](#add-heavendata-to-another-ai-client).

## Add heavendata to Claude

These steps apply to Claude on the web and in the desktop app. The labels in bold are
Claude's own and can change.

### From the directory

If you find heavendata in Claude's [connector directory](https://claude.ai/connectors),
open it there, select **Connect** and [sign in](#sign-in-and-allow-access).

### By its server URL

Otherwise, add it by its server URL. On a Free, Pro or Max plan (Free allows one custom
connector):

1. Open [your connectors](https://claude.ai/customize/connectors).
2. Select **+ Add**, then **Add custom connector**.
3. Enter the server URL and select **Continue**.
4. Name it `heavendata`. For the sign-in, choose OAuth with Claude's own client.
5. Select **Add**, follow Claude's prompts to connect and [sign in](#sign-in-and-allow-access).

On a Team or Enterprise plan, an Owner adds it once under **Organization settings** >
**Connectors**: **Add** > **Custom** > **Web**, then the server URL, with the name and
sign-in as in step 4. Each member then opens
[their connectors](https://claude.ai/customize/connectors), selects **Connect** and signs
in as themselves. Anthropic's
[help article on custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
says who may add one.

## Add heavendata to Claude Code

If you sign in to Claude Code with your Claude account, heavendata is available there once
you've added it in Claude, and you don't need these commands. Otherwise run:

```sh
claude mcp add --transport http --scope user heavendata https://mcp.heavendata.app/mcp
claude mcp login heavendata
```

`--scope user` makes it available in all your projects. Instead of the second command you
can run `/mcp` inside Claude Code and sign in from there.

## Add heavendata to another AI client

Give the client the server URL `https://mcp.heavendata.app/mcp`. It must connect to a
remote MCP server over Streamable HTTP and sign in with OAuth, identifying itself with a
client ID metadata document. heavendata offers no API key and no dynamic client
registration. The rest of this page applies to your client too: read it for "Claude".

For ChatGPT, see [Connect ChatGPT to heavendata](/en/ai-clients/connect-chatgpt.html).

## Sign in and allow access

Your browser opens heavendata. Sign in if you are asked to. The next page asks whether to
allow the program to use heavendata as you. For Claude it reads **Allow a program at
claude.ai to use heavendata as you?**, and for Claude Code **Allow a program on this
computer to use heavendata as you?** Allow it only if you started this yourself, just now.

| On the page | What it means |
| --- | --- |
| **Account** | The account Claude works in. Shown if you can open more than one. |
| **Allow it to work in other accounts you can open** | Shown together with **Account**. Off unless you tick it. Ticked, you can tell Claude in each chat which account to work in. |
| **Allow it to change data** | Ticked when the page opens. Clear it and Claude can only read. |

Select **Allow**. To change these choices later, disconnect heavendata in Claude, connect
it again and sign in. In Claude Code, run `claude mcp logout heavendata`, then
`claude mcp login heavendata`.

In a chat, select **+**, then **Connectors**, and check that heavendata is turned on.

## What Claude can do

Claude can do only what your own permissions allow in the account.

| You can ask it to | Notes |
| --- | --- |
| Find products and product variants, and read their attribute values and prices | By text, SKU, article number, product type, category, tag, last update or any attribute value, in each of the account's languages, sorted as you ask. See [Find products with an AI client](/en/ai-clients/find-products.html) |
| Count products | In total, per product type, per category or per tag |
| Look up how the account is set up | Attributes, categories, product types, price lists, tags, product views, languages, and custom entities with their records |
| Export products | As an Excel, CSV or JSON file, with a link to download it. The file is kept for 1 day |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**, and works where your AI client can pass the file on |

Claude can't set up product types or channels. A change to a product, by hand or by
import, doesn't reach your published products unless you ask Claude to publish it. A change
to a custom entity record is live as soon as it is made. To check a change first, ask
Claude to show it without saving it.

Each person can make 600 calls a minute in an account.

For example:

- "Show me the product with SKU 4012345-01, with its German and English descriptions."
- "How many products are in each category under Outdoor?"
- "Export the products of the category Sale as an Excel file."
- "Raise the prices of the products in the category Sale by 10%."

## What is sent where

- Claude asks heavendata for data as you. heavendata's answers go to Anthropic, the
  company that runs Claude, under your own agreement with Anthropic. With another AI
  client, they go to that client's vendor.
- heavendata runs no AI model of its own for this.

## Sign Claude out

Claude stays signed in for up to 30 days, then asks you to sign in again. To end
it earlier:

- **In Claude**, open [your connectors](https://claude.ai/customize/connectors), select
  heavendata and choose **Disconnect**, or **Remove** to take it out altogether.
- **In Claude Code**, sign out, then, if you also want to remove the server, remove it:

  ```sh
  claude mcp logout heavendata
  claude mcp remove heavendata
  ```

- **In heavendata**, open your
  **Security** page at `https://www.heavendata.app/security` in another browser or on another
  device. Under **Signed-in browsers**, select **Sign out** next to the browser you allowed
  heavendata in. Claude is signed out within the hour. If you already signed out in that
  browser, it isn't listed: select **Sign out of all other browsers** instead.

The Security page offers **Sign out** only for your other browsers. Signing out of
heavendata in the browser itself, without the Security page, doesn't sign Claude out. Claude
also loses the account when you lose access to it. See
[Security for your sign-in](/en/organization-settings/sign-in-security.html).
