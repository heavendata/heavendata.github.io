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
| Show files from the cloud drive | Up to 10 at a time, with a preview and download links. See [Files in the chat](#files-in-the-chat) |
| List the image variants | With their keys, sizes and file formats |
| Export products | As an Excel, CSV or JSON file, with a link to download it. The file is kept for 1 day |
| Change attribute values and prices, and create or change custom entity records | Needs **Allow it to change data** |
| Import products or custom entity records from a CSV or Excel file | Needs **Allow it to change data**. [Attach the file or give a link to it](#give-a-file) |
| Rename files and folders in the cloud drive | Needs **Allow it to change data**. Links to a renamed file keep working |
| Replace a file in the cloud drive with a new one, up to 100 MB | Needs **Allow it to change data**. [Attach the file or give a link to it](#give-a-file). See [Replace a file](#replace-a-file) |
| Create, change and delete image variants | Needs **Allow it to change data**. If you change the key of an image variant or delete it, the links that use the key stop working |

ChatGPT can't set up product types or channels, and it can't add files to the cloud drive, move them or
delete them. A change to a product, by hand or by import, doesn't reach your published products
unless you ask ChatGPT to publish it. A change to a custom entity record is live as soon as
it is made. Changes to files, folders and image variants need no publishing either. To check a
change first, ask ChatGPT to show it without saving it.

Each person can make 600 calls a minute in an account.

For example:

- "Show me the product with SKU 4012345-01, with its German and English descriptions."
- "How many products are in each category under Outdoor?"
- "Export the products of the category Sale as an Excel file."
- "Raise the prices of the products in the category Sale by 10%."
- "Find the PDFs in the folder Catalogs and give me their links."
- "Show me our logo."
- "Create an image variant of 1000 × 1000 pixels as a JPEG."

### Files in the chat

When you ask ChatGPT to show files from the cloud drive, one file appears as a card in the chat, and
two to ten files as a row of tiles. Select a tile to open its card.

The card shows a preview of the file, its name, its file name and when it was last updated. An
internal file, which the brand portal doesn't show, is marked **Internal**. Under **Download** are
links to the **Original** and to each image variant of the file. They save the file instead of
opening it in the browser.

The card of a file without a preview says **No preview available**. heavendata makes previews of
PDFs, Illustrator files and JPEG, PNG, GIF, TIFF, WebP, AVIF, JPEG XL, SVG and PSD images.

Anyone who has a link to a file can open it without signing in, even if the file is internal.

### Give a file

To import a file, or to replace one in the cloud drive, attach the new file to the chat. If ChatGPT
can't pass the attached file on, give it a link to the file instead.

The link must start with `https` and open the file itself, without a sign-in and without redirecting to
another address. Short links and many share links redirect, so they don't work.

### Replace a file

The new file takes the place of the old one, which isn't kept. The file keeps its name in the cloud
drive, and links to it keep working and open the new file.

The new file can be of another file type. The ending of the file name then changes with it:
`logo.jpg` replaced by a PNG becomes `logo.png`. If no image variants are made of the new file type,
such as SVG, the links to the file's image variants stop working. See
[Image variants](/en/assets/asset-variants.html) for the file types they are made of.

## What is sent where

- ChatGPT asks heavendata for data as you. heavendata's answers, including previews of
  files, go to OpenAI, the company that runs ChatGPT, under your own agreement with OpenAI.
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
