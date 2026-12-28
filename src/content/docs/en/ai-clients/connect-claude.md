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
| Find products and product variants, and read their attribute values and prices | By text, or by conditions on attributes and other fields, in each of the account's languages. See [Find products with an AI client](/en/ai-clients/find-products.html) |
| Count products | In total, per product type, per category or per tag |
| Look up how the account is set up | Attributes, categories, product types, price lists, tags, product views, languages, and custom entities with their records |
| Find files and folders in the cloud drive | By name, folder, file type or date, with a link to each file and to its [image variants](/en/assets/asset-variants.html). The files of products and custom entity records aren't in the cloud drive |
| Show files from the cloud drive | Up to 10 at a time, with download links. See [Files in the chat](#files-in-the-chat) |
| List the image variants | With their keys, sizes and file formats |
| Export products | As an Excel, CSV or JSON file, with a link to download it. The file is kept for 1 day |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**. Give [a link to the file](#give-a-file) |
| Rename files and folders in the cloud drive | Needs **Allow it to change data**. Links to a renamed file keep working |
| Replace a file in the cloud drive with a new one, up to 100 MB | Needs **Allow it to change data**. Give [a link to the file](#give-a-file). See [Replace a file](#replace-a-file) |
| Create, change and delete image variants | Needs **Allow it to change data**. If you change the key of an image variant or delete it, the links that use the key soon stop working |

Claude can't set up product types or channels, and it can't add files to the cloud drive, move them or
delete them. It can tell you [where in the app to do such a task](#tasks-you-do-in-the-app).

A change to a product, made directly or by import, doesn't reach your published products unless you ask
Claude to publish it. Changes to custom entity records, files, folders and image variants have no
such step: they apply without publishing. Before any of these changes, you can ask Claude to check
it first and show you the result without saving it.

Anyone who has a link to a file can open it without signing in, even if the file is internal, which
means that the brand portal doesn't show it.

Each person can make 600 calls a minute in an account.

For example:

- "Show me the product with SKU 4012345-01, with its German and English descriptions."
- "How many products are in each category under Outdoor?"
- "Export the products of the category Sale as an Excel file."
- "Raise the prices of the products in the category Sale by 10%."
- "Find the PDFs in the folder Catalogs and give me their links."
- "Show me our logo."
- "Create an image variant of 1000 × 1000 pixels as a JPEG."
- "Where do I set up a channel?"

### Files in the chat

When you ask Claude to show files from the cloud drive, one file appears as a card in the chat, and
two to ten files as a row of tiles. Select a tile to open its card. An AI client that can't show
cards, such as one in a terminal, can give you the links instead.

Under **Download**, the card has links to the **Original** and to each image variant of the file. They
save the file instead of opening it in the browser. An internal file is marked **Internal**.

### Give a file

To import a file, or to replace one in the cloud drive, give Claude a link to the file it should use.
Claude doesn't pass on a file you attach to the chat. Another AI client may do so.

The link must start with `https` and open the file itself, without a sign-in and without redirecting to
another address. Short links and many share links redirect, so they don't work.

### Replace a file

The new file takes the place of the old one, which isn't kept. Links to the file keep working and open
the new file. The name you see in the cloud drive stays the same.

The new file can be of another file type. The file name, which new links to the file end in, then gets the
new ending: `logo.jpg` replaced by a PNG becomes `logo.png`. If the new file
type has no image variants, such as SVG, the links to the file's image variants stop working. See
[When a file is replaced](/en/assets/asset-variants.html#when-a-file-is-replaced).

### Tasks you do in the app

For many tasks that Claude can't do, or can do only in part, it can look up where in heavendata you do
them. It can tell you:

- **The page**, such as **Integrations** > **Channels**, with a link if you're allowed to open it. The task can
  need a further permission: the **View channels** permission lets you open this page, and setting up a channel
  needs **Edit channels**.
- **Who can open the page**, if you aren't allowed to. If Claude names a permission, ask an administrator of the
  organization the account belongs to for that permission and any other the task needs, or have someone who has them
  do the task. If only an administrator can open the page, ask an administrator to do the task.
- **The documentation page** about the task, if there is one.

For a page in **Organization settings**, such as **Team** > **Users**, Claude can name the page, but it has no
link to it and can't check whether you're allowed to open it. To get there,
[open Organization settings](/en/organization-settings.html#open-organization-settings) from the user menu, for the
organization the account belongs to.

Looking up the page changes nothing in heavendata.

## What is sent where

- Claude asks heavendata for data as you. heavendata's answers, including small
  previews of the files it shows, go to Anthropic, the company that runs Claude, under your own agreement with
  Anthropic. With another AI client, they go to that client's vendor.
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

- **In heavendata**, in the browser where you allowed Claude, select **Sign out** in the user
  menu. Claude is signed out within the hour.
- **From another browser or device**, open your **Security** page at
  `https://www.heavendata.app/security`. Under **Signed-in browsers**, select **Sign out** next
  to the browser where you allowed Claude. Claude is signed out within the hour.

Signing out in one browser doesn't sign out an AI client you allowed in another. If you don't
know which browser you used, it isn't listed, or Claude is still signed in after an hour,
[sign out of all other browsers](/en/organization-settings/sign-in-security.html#sign-out-of-all-other-browsers)
on the Security page. This signs out every AI client you allowed in another browser. To sign
out those you allowed in the browser you're using, sign out there too.

Claude also loses an account when you lose access to it. For more about your browsers and
sign-ins, see
[Security for your sign-in](/en/organization-settings/sign-in-security.html).
