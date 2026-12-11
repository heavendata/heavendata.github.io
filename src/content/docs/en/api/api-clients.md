---
title: "API clients"
description: "Create, edit, regenerate and delete API clients under Settings, which scopes to give them, and what happens to a running system when you replace a secret."
sidebar:
  order: 1
---

An API client lets another system, such as an ERP, use the
[heavendata API](/en/api.html) for one account. It has a client ID, a client secret and
a list of scopes that say which calls it may make.

## Who can manage API clients

Only an
[organization administrator](/en/organization-settings/user-management.html#users) of
the account's organization sees **API clients** under **Settings** in the app. Each
account has its own API clients.

The list shows each API client's **Name**, **Client ID**, **Scopes**, **Created** and
**Last used**. **Last used** is the last time the API client got an access token, not
its last call, and it can be up to five minutes behind. **Never** means it hasn't got a
token yet.

## Create an API client

1. Open **Settings** > **API clients** and select **New API client**.
2. Enter a **Name** that tells you which system uses it, for example "ERP nightly".
3. Select at least one scope under **Scopes**.
4. Select **Create**.
5. Copy the **Client ID**, the **Client secret** and the **Token URL**, then select
   **Done**.

**The client secret is shown only this once.** After you select **Done** it can't be
shown again. If you lose it, [regenerate the secret](#regenerate-the-secret).

If copying fails, the page says **Couldn't copy to the clipboard. The browser didn't
allow it. Select the text and copy it by hand.** Select the value and copy it yourself
before you select **Done**.

To use the values, see
[Connect a system with an API client](/en/api.html#connect-a-system-with-an-api-client).

## Scopes

A **Manage** scope allows every change, running and publishing included, but not
viewing. A system that reads and changes the same data needs both the **View** and the
**Manage** scope. The
[API reference](https://api.heavendata.app/#description/scopes) names the calls each
scope allows.

| Group | Scope | Name in the API |
| --- | --- | --- |
| Product data | View languages, attributes, product types, custom entities, categories, price lists, and tags | `catalog:setup:read` |
| Product data | Manage languages, categories, price lists, and tags | `catalog:setup:write` |
| Product data | View published products and custom entity records | `catalog:published-data:read` |
| Product data | Manage custom entity records | `catalog:published-data:write` |
| Product data | View products | `catalog:products:read` |
| Product data | Manage products | `catalog:products:write` |
| Channels and data sources | View channels and their runs | `xport:channels:read` |
| Channels and data sources | Manage channels | `xport:channels:write` |
| Channels and data sources | View data sources and their runs | `xport:data-sources:read` |
| Channels and data sources | Manage data sources | `xport:data-sources:write` |

## Edit the name or the scopes

Select the pencil icon on the API client's row (**Edit name and scopes**), change the
**Name** or the **Scopes**, and select **Save**. The client ID and the secret stay the
same. The system gets new scopes with its next access token.

## Regenerate the secret

Regenerating stops the old secret **at once**. There is no period in which the old and
the new secret both work, so a system that uses the API client can't get a new access
token until it has the new secret. Access tokens it already has stop working within the
hour.

1. On the API client's row, open the menu (**More actions**) and select
   **Regenerate secret**.
2. Check **Last used** in the confirmation, and select **Regenerate secret**.
3. Copy the new secret and put it into the system right away. It is shown only once.

Regenerate at a time when a failed run of that system does the least harm.

## Delete an API client

Systems that use a deleted API client can't connect anymore, and the access tokens they
already have stop working within the hour. Deleting can't be undone.

1. On the API client's row, open the menu (**More actions**) and select **Delete**.
2. Select **Delete API client**.
