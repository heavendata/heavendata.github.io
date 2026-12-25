---
title: "API clients"
description: "Create, edit, regenerate and delete API clients under Settings, which scopes to give them, and what happens to a running system when you regenerate a secret."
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

**The client secret is shown only this once.** If you lose it, [regenerate the secret](#regenerate-the-secret).

If copying fails, the page says **Couldn't copy to the clipboard. The browser didn't
allow it. Select the text and copy it by hand.** Select the value and copy it yourself
before you select **Done**.

To use the values, see
[Connect a system with an API client](/en/api.html#connect-a-system-with-an-api-client).

## Scopes

A **Manage** scope allows every change to what it names, running and publishing
included, but not viewing. A system that reads and changes the same data needs both the **View** and the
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

Attributes, product types, attribute roles, custom entities themselves (as opposed to
their records) and published products can only be viewed through the API. **View
products** also covers product views and product exports. A program in which you sign in
as yourself asks for the same scopes by their name in the API. For such a program,
**Manage products** also covers creating product views, and changing and deleting the ones
you saved yourself. Once the user who saved a product view is no longer in the account,
others can change or delete it only in the app.

**An API client can read the
[product views](/en/products/product-list.html#product-views) that have Visible to other
users turned on, but can't create, change or delete any.** A product view is saved by a
user, and an API client acts for no user. Even with the scope **Manage products**, such a
call is refused with `403` and the
[error type](https://api.heavendata.app/#description/errors) `user-required`. To save
product views through the API,
[sign in as yourself](/en/api.html#sign-in-as-yourself) with the scope
`catalog:products:write`.

## Edit the name or the scopes

Select the pencil icon on the API client's row (**Edit name and scopes**), change the
**Name** or the **Scopes**, and select **Save**. The client ID and the secret stay the
same. The system gets new scopes with its next access token.

## Regenerate the secret

Regenerating stops the old secret **at once**: a system that uses the API client can't
get a new access token until it has the new one. Access tokens it already has stop
working within the hour. Regenerate at a time when a failed run of that system does the
least harm.

1. On the API client's row, select **⋯**, then
   **Regenerate secret**.
2. The confirmation says when the API client was last used, which shows whether a
   system still uses it. Select **Regenerate secret**.
3. Copy the new secret and put it into the system right away. It is shown only once.

## Delete an API client

Systems that use a deleted API client can't connect anymore, and the access tokens they
already have stop working within the hour. Deleting can't be undone.

1. On the API client's row, select **⋯**, then **Delete**.
2. Select **Delete API client**.
