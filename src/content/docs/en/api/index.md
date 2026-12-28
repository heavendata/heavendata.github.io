---
title: "Get started with the heavendata API"
description: "Connect an ERP, a shop or a script to the heavendata API with an API client, or sign in as yourself from Postman: addresses, access tokens, a first call and the rate limit."
sidebar:
  order: 0
  label: "Get started"
---

The heavendata API is a REST API that reads and changes one account's data from your
own systems and from programs you run. Every call sends an access token, and acts on
the account the token was issued for.

It covers languages, attributes, attribute roles, product types, custom entities,
categories, price lists, tags, products, published products, product views, product
exports, data sources and channels. The
[API reference](https://api.heavendata.app/) lists every call. A channel's feed URL
and the heavendata FTP server are separate and don't use these access tokens.

## Choose how to get an access token

A **scope** says which calls an access token may make. Each call needs one scope,
named on its entry in the API reference; see
[the list of scopes](/en/api/api-clients.html#scopes). An access token works for one
hour.

| | An API client | Sign in as yourself |
| --- | --- | --- |
| For | A system that runs on its own, such as an ERP, a shop or a scheduled script | A program you run, such as Postman, a script or an AI agent |
| Set up by | An organization administrator, who creates the API client | Nobody: you use the published client ID `heavendata-tools` |
| You need | A client ID and a client secret | Your heavendata sign-in |
| Account | The account the API client was created in | The account you choose when you sign in |
| May do | What its scopes allow | What its scopes allow, within your own permissions |

## Addresses

| What | Address |
| --- | --- |
| API | `https://api.heavendata.app` |
| API reference | [`https://api.heavendata.app/`](https://api.heavendata.app/) |
| OpenAPI document | `https://api.heavendata.app/openapi/v1.json` |
| Token URL | `https://www.heavendata.app/connect/token` |
| Authorize URL, for signing in as yourself | `https://www.heavendata.app/connect/authorize` |

You can send calls from the API reference itself. They use the real data of the account
you sign in to, so a call that changes data changes it for real.

## Connect a system with an API client

The example lists the account's languages. It needs the scope
`catalog:setup:read`. The commands are written for a Unix shell, such as Bash; on
Windows, run them in Git Bash or WSL.

1. In the app, open **Settings** > **API clients** and select **New API client**. Only
   an organization administrator has this page; see
   [API clients](/en/api/api-clients.html).
2. Enter a **Name**, select **View languages, attributes, product types, custom
   entities, categories, price lists, and tags** under **Scopes**, and select
   **Create**.
3. Copy the **Client ID** and the **Client secret**. The secret is shown only once.
4. Get an access token:

   ```sh
   CLIENT_ID='paste the client ID'
   CLIENT_SECRET='paste the client secret'

   curl https://www.heavendata.app/connect/token \
     -d grant_type=client_credentials \
     -d client_id="$CLIENT_ID" \
     -d client_secret="$CLIENT_SECRET"
   ```

   The answer holds the access token:

   ```json
   {
     "access_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6…",
     "token_type": "Bearer",
     "expires_in": 3600,
     "scope": "catalog:setup:read"
   }
   ```

5. Send the token with a call:

   ```sh
   ACCESS_TOKEN='paste the access_token'

   curl https://api.heavendata.app/catalog/v1/languages \
     -H "Authorization: Bearer $ACCESS_TOKEN"
   ```

The call answers with the first page of the list: `items`, and `nextCursor` for the
next page. To get only some of the products, published products or records of a custom
entity, see [Filter lists in the heavendata API](/en/api/filter-lists.html).

If the token URL answers `invalid_client` or `invalid_scope`, its `error_description`
says what to do:

| `error` | `error_description` |
| --- | --- |
| `invalid_client` | *The client ID or the client secret is wrong, or the API client was deleted. Check both values, or ask an administrator of your organization for a new client secret or API client.* |
| `invalid_scope` | *This API client doesn't have the scope 'catalog:setup:read'. Ask an administrator of your organization to add it to the API client.* The message names the scope that was refused. |

You get `invalid_scope` only when the request names scopes itself, in a `scope`
parameter. Without one, as in the example, the access token gets all of the API client's
scopes. An organization administrator can
[add a scope](/en/api/api-clients.html#edit-the-name-or-the-scopes) or
[regenerate the secret](/en/api/api-clients.html#regenerate-the-secret).

An API client gets no refresh token. When the access token expires, calls are refused
with `401`: request a new token the same way.

## Sign in as yourself

You need no API client and no client secret.

### With Postman

1. In the Postman desktop app, import `https://api.heavendata.app/openapi/v1.json`.
2. On the imported collection, open **Authorization**, choose **OAuth 2.0** and fill
   in the settings for a new token:

   | Postman setting | Value |
   | --- | --- |
   | **Grant type** | **Authorization Code (With PKCE)** |
   | **Auth URL** | `https://www.heavendata.app/connect/authorize` |
   | **Access Token URL** | `https://www.heavendata.app/connect/token` |
   | **Client ID** | `heavendata-tools` |
   | **Client Secret** | leave empty |
   | **Code Challenge Method** | **SHA-256** |
   | **Scope** | the scopes your calls need, separated by spaces, for example `catalog:setup:read` ([all scopes](/en/api/api-clients.html#scopes)) |
   | **Authorize using browser** | selected |

   Type **Auth URL** and **Access Token URL** yourself: Postman doesn't take them from
   the imported document.
3. Select **Get New Access Token**. Your browser opens; sign in to heavendata if you
   are asked to.
4. The page asks **Allow Postman to use heavendata as you?** Choose the **Account** if
   you can open more than one, and select **Allow**.
5. Your browser hands the result back to Postman. If nothing happens, look at the
   address bar: the browser may have blocked opening Postman; it says so only in a
   very small note there. Allow it, then try again.
6. In Postman, select **Proceed**, then **Use Token**.
7. Open a request in the collection, check that its **Authorization** tab uses the
   collection's OAuth 2.0, and send it.

### With another program

A script or another program signs in the same way: authorization code flow with PKCE
(`S256`) and the published client ID `heavendata-tools`. It can receive
the result on `http://127.0.0.1`, `http://localhost` or `http://[::1]` with a port.
It gets the scopes it asks for. The API reference's
[Authentication](https://api.heavendata.app/#description/authentication) section also
says how a program stays signed in for longer than an hour.

## Save a channel's feeds

**Send `optionsInThisFeed` and `countriesInThisFeed` each time you send a feed of products or custom entity records.** This applies
to every call of the [API reference](https://api.heavendata.app/) that creates or changes a channel. The two fields set how the feed writes [Option lists and Country lists](/en/channels/setup-custom-product-feed.html#option-lists-and-country-lists-in-a-feed).
A field you leave out goes back to **Each attribute's own setting**, even if someone chose another one in the app.

## Limits and further reading

Each API client, and each person, can make **600 calls a minute** in an account. Calls
over that are refused with `429` and a `Retry-After` header.

| Question | Section of the API reference |
| --- | --- |
| Which account does a call act on? | [The account a call acts on](https://api.heavendata.app/#description/the-account-a-call-acts-on) |
| Which scope does a call need? | [Scopes](https://api.heavendata.app/#description/scopes) |
| What does a refused call answer? | [Errors](https://api.heavendata.app/#description/errors) |
| How do I read a long list? | [Pagination](https://api.heavendata.app/#description/pagination) |
| What are the other limits? | [Limits](https://api.heavendata.app/#description/limits) |
| How does the API change? | [How the API changes](https://api.heavendata.app/#description/how-the-api-changes) |
