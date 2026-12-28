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
| Find products and product variants, and read their attribute values and prices | By text, or by conditions on attributes and other fields, in each of the account's languages. See [Find products with an AI client](/en/ai-clients/find-products.html) |
| Count products | In total, per product type, per category or per tag |
| Look up how the account is set up | Attributes, categories, product types, price lists, tags, product views, languages, and custom entities with their records |
| Find files and folders in the cloud drive | By name, folder, file type or date, with a link to each file and to its [image variants](/en/assets/asset-variants.html). The files of products and custom entity records aren't in the cloud drive |
| Show files from the cloud drive | Up to 10 at a time, with download links. See [Files in the chat](#files-in-the-chat) |
| List the image variants | With their keys, sizes and file formats |
| Export products | As an Excel, CSV or JSON file, with a link to download it. The file is kept for 1 day |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**, and works where ChatGPT can pass on the file you attach to the chat |
| Rename files and folders in the cloud drive | Needs **Allow it to change data**. Links to a renamed file keep working |
| Replace a file in the cloud drive with a new one, up to 100 MB | Needs **Allow it to change data**, and works where ChatGPT can pass the new file on. See [Replace a file](#replace-a-file) |
| Create, change and delete image variants | Needs **Allow it to change data**. If you change the key of an image variant or delete it, the links that use the key soon stop working |

ChatGPT can't set up product types or channels, and it can't add files to the cloud drive, move them or
delete them. It can tell you [where in the app to do such a task](#tasks-you-do-in-the-app).

A change to a product, made directly or by import, doesn't reach your published products unless you ask
ChatGPT to publish it. Changes to custom entity records, files, folders and image variants have no
such step: they apply without publishing. Before any of these changes, you can ask ChatGPT to check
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

When you ask ChatGPT to show files from the cloud drive, one file appears as a card in the chat, and
two to ten files as a row of tiles. Select a tile to open its card.

Under **Download**, the card has links to the **Original** and to each image variant of the file. They
save the file instead of opening it in the browser. An internal file is marked **Internal**.

### Replace a file

The new file takes the place of the old one, which isn't kept. Links to the file keep working and open
the new file. The name you see in the cloud drive stays the same.

The new file can be of another file type. The file name, which new links to the file end in, then gets the
new ending: `logo.jpg` replaced by a PNG becomes `logo.png`. If the new file
type has no image variants, such as SVG, the links to the file's image variants stop working. See
[When a file is replaced](/en/assets/asset-variants.html#when-a-file-is-replaced).

### Tasks you do in the app

For many tasks that ChatGPT can't do, or can do only in part, it can look up where in heavendata you do
them. It can tell you:

- **The page**, such as **Integrations** > **Channels**, with a link if you're allowed to open it. The task can
  need a further permission: the **View channels** permission lets you open this page, and setting up a channel
  needs **Edit channels**.
- **Who can open the page**, if you aren't allowed to. If ChatGPT names a permission, ask an administrator of the
  organization the account belongs to for that permission and any other the task needs, or have someone who has them
  do the task. If only an administrator can open the page, ask an administrator to do the task.
- **The documentation page** about the task, if there is one.

For a page in **Organization settings**, such as **Team** > **Users**, ChatGPT can name the page, but it has no
link to it and can't check whether you're allowed to open it. To get there,
[open Organization settings](/en/organization-settings.html#open-organization-settings) from the user menu, for the
organization the account belongs to.

Looking up the page changes nothing in heavendata.

## What is sent where

- ChatGPT asks heavendata for data as you. heavendata's answers, including small
  previews of the files it shows, go to OpenAI, the company that runs ChatGPT, under your own
  agreement with OpenAI.
- heavendata runs no AI model of its own for this.

## Sign ChatGPT out

ChatGPT stays signed in for up to 30 days, then asks you to sign in again. To end
it earlier:

- **In ChatGPT**, open **Settings** > **Plugins**, select heavendata and disconnect it.
- **In the browser where you allowed ChatGPT**, select **Sign out** in heavendata's user menu.
- **From another browser or device**, open your **Security** page at
  `https://www.heavendata.app/security`. Under **Signed-in browsers**, select **Sign out** next
  to the browser where you allowed ChatGPT.

When you sign out in heavendata, either way, ChatGPT is signed out within the hour.

Signing out in one browser doesn't sign out an AI client you allowed in another. If you don't
know which browser you used, that browser isn't listed, or ChatGPT is still signed in
after an hour,
[sign out of all other browsers](/en/organization-settings/sign-in-security.html#sign-out-of-all-other-browsers)
on the Security page. This signs out every AI client except those you allowed in the browser
you're using since you last signed in there. To sign those out, sign out there too.

ChatGPT also loses an account when you lose access to it. For more about your browsers and
sign-ins, see
[Security for your sign-in](/en/organization-settings/sign-in-security.html).

For Claude, Claude Code or another AI client, see
[Connect Claude to heavendata](/en/ai-clients/connect-claude.html).
