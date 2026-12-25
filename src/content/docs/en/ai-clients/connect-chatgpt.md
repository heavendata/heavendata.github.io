---
title: "Connect ChatGPT to heavendata"
description: "Add heavendata to ChatGPT, sign in, choose the account, see what ChatGPT can read and change, and sign it out."
sidebar:
  order: 2
---

To connect ChatGPT to heavendata, add the heavendata MCP server to ChatGPT, then sign in
with your heavendata user and choose an account. MCP stands for Model Context Protocol.
The server URL is:

```text
https://mcp.heavendata.app/mcp
```

You need a heavendata user with access to at least one account. Adding it by its server
URL also needs ChatGPT Business, Enterprise or Edu.

## Add heavendata to ChatGPT

The labels in bold are ChatGPT's own and can change.

### From the directory

If you find heavendata in ChatGPT's [plugin directory](https://chatgpt.com/plugins),
open it there, install it, select **Connect** and [sign in](#sign-in-and-allow-access).

### By its server URL

Otherwise, add it by its server URL. OpenAI offers this for ChatGPT Business, Enterprise
and Edu, on the web. In a Business workspace only admins and owners can do it;
in Enterprise and Edu they can also let other members.

1. Open [chatgpt.com/plugins](https://chatgpt.com/plugins).
2. Select **+**, then **Add custom MCP server**.
3. Enter the name `heavendata`. Under **Connection**, enter the server URL.
4. For the authentication, choose **OAuth**.
5. Read the risk warning and tick **I understand and want to continue**.
6. Select **Create as a plugin**, then follow ChatGPT's prompts to connect and
   [sign in](#sign-in-and-allow-access).

See OpenAI's
[help article on custom MCP servers](https://help.openai.com/en/articles/12584461)
for who may add and share one.

## Sign in and allow access

Your browser opens heavendata. Sign in if you are asked to. The next page asks whether to
allow the program to use heavendata as you. For ChatGPT it reads **Allow a
program at chatgpt.com to use heavendata as you?** Allow it only if you started this
yourself, just now.

| On the page | What it means |
| --- | --- |
| **Account** | The account ChatGPT works in. Shown if you can open more than one. |
| **Allow it to work in other accounts you can open** | Shown together with **Account**. Off unless you tick it. Ticked, you can tell ChatGPT in each chat which account to work in. |
| **Allow it to change data** | Ticked when the page opens. Clear it and ChatGPT can only read. |

Select **Allow**. To change these choices later, disconnect heavendata in ChatGPT,
connect it again and sign in.

In a chat, type `@` and choose heavendata, or select **+** and choose it there. ChatGPT may
ask you to confirm before it changes data.

## What ChatGPT can do

ChatGPT can do only what your own permissions allow in the account.

| You can ask it to | Notes |
| --- | --- |
| Find products and product variants, and read their attribute values and prices | By text, SKU, article number, product type, category, tag, last update or any attribute value, in each of the account's languages, sorted as you ask. See [Find products with an AI client](/en/ai-clients/find-products.html) |
| Count products | In total, per product type, per category or per tag |
| Look up how the account is set up | Attributes, categories, product types, price lists, tags, product views, languages, and custom entities with their records |
| Export products | As an Excel, CSV or JSON file, with a link to download it. The file is kept for 1 day |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**, and works where your AI client can pass the file on |

ChatGPT can't set up product types or channels. A change to a product, by hand or by
import, doesn't reach your published products unless you ask ChatGPT to publish it. A change
to a custom entity record is live as soon as it is made. To check a change first, ask
ChatGPT to show it without saving it.

Each person can make 600 calls a minute in an account.

For example:

- "Show me the product with SKU 4012345-01, with its German and English descriptions."
- "How many products are in each category under Outdoor?"
- "Export the products of the category Sale as an Excel file."
- "Raise the prices of the products in the category Sale by 10%."

## What is sent where

- ChatGPT asks heavendata for data as you. heavendata's answers go to OpenAI, the
  company that runs ChatGPT, under your own agreement with OpenAI.
- heavendata runs no AI model of its own for this.

## Sign ChatGPT out

ChatGPT stays signed in for up to 30 days, then asks you to sign in again. To end
it earlier:

- **In ChatGPT**, open **Settings** > **Plugins**, select heavendata and disconnect it.
- **In heavendata**, open your
  **Security** page at `https://www.heavendata.app/security` in another browser or on another
  device. Under **Signed-in browsers**, select **Sign out** next to the browser you allowed
  heavendata in. ChatGPT is signed out within the hour. If you already signed out in that
  browser, it isn't listed: select **Sign out of all other browsers** instead.

The Security page offers **Sign out** only for your other browsers. Signing out of
heavendata in the browser itself, without the Security page, doesn't sign ChatGPT out. ChatGPT
also loses the account when you lose access to it. See
[Security for your sign-in](/en/organization-settings/sign-in-security.html).

For Claude, Claude Code or another AI client, see
[Connect Claude to heavendata](/en/ai-clients/connect-claude.html).
