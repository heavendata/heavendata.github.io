---
title: "User management"
description: "Invite or add users to your organization, decide what each may do as you invite them, directly or through user groups, see what permissions allow, choose your user interface language, verify an email domain, require two-factor authentication, and decide whether users may stay signed in."
sidebar:
  order: 2
---

You add users to your organization in [Organization settings](/en/organization-settings.html):
invite anyone by email, or add them at once when your organization has verified
their [email domain](#email-domains). As you invite or add them, you decide
[what they may do](#limited-permissions-or-organization-administrator). You can also
[require two-factor authentication](#require-two-factor-authentication) for every user, and
[decide whether users may stay signed in](#allow-users-to-stay-signed-in).
Each user chooses the [language heavendata is shown in](#user-interface-language) for themselves.

## Users

Each user is one person who signs in to heavendata, and can belong to more than one
organization. The list under **Team** > **Users** shows each user as **Administrator** or
**Limited** in its **Permissions** column. Select a user to see and
[change what they may do](#change-a-users-permissions).

The people of an agency, a reseller or another company don't have to be added one by one: [give
the company access as a partner](/en/organization-settings/give-a-partner-access.html) instead.

What else you can do with a user depends on how they joined:

| The user | You can |
| --- | --- |
| Joined by invitation, or already had a heavendata login | Change their permissions, and remove them from your organization with **Remove from organization**. You can't edit their profile or delete them, even after you verify their email domain. |
| Was added in one of your verified email domains | Change their permissions, edit their profile with **Edit user profile**, and delete them with **Delete user**. Their email address can't be changed. The **Managed** column of the users list marks them. |

## Adding users

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Team** > **Users**.
3. Select **New user** at the top right. **Team** > **Invitations** has the
   same button.
4. Enter the user's **Email**, **Given name** and **Family name**.
5. Choose what the user may do. Nothing is given yet: select the
   [user groups](#give-permissions-through-a-user-group) whose permissions they get, or tick single
   permissions for each account and for **Organization settings**. To work in an account, the user
   needs its permission **Open the account**. See
   [Limited permissions or organization administrator](#limited-permissions-or-organization-administrator).
6. Select the button at the bottom of the page. What it reads depends on the address:

| The address ends in | The button reads | What happens |
| --- | --- | --- |
| Any domain that isn't one of your verified email domains | **Invite user** | We email the user an invitation to join your organization. You can add a message of your own to it first, under **Invitation message (optional)**. You then see the **Invitations** page, which shows each invitation's status: **Waiting for response**, **Accepted** or **Declined**. Once the user accepts, they're on the users list, with the permissions you chose. |
| One of your verified email domains | **Add user** | You can also set the user's [**User interface language**](#user-interface-language) and **Preferred language**. The user is added at once, without an invitation, and we send them no email — so tell them yourself. They sign in for the first time through **Forgot your password?** on the sign-in page. If the address already has a heavendata login, that user is only added to your organization, as an accepted invitation would add them. |

**Cancel**, or the Back button at the top of the page, asks before it discards what
you typed.

If the address can't be invited or added, the page says why under **Email**:

| The page says | What to do |
| --- | --- |
| **‹email› is already a user of your organization. To change their permissions, open their page under Users.** | Select the user under **Team** > **Users** and [change their permissions](#change-a-users-permissions) there. |
| **‹email› already has an invitation to your organization. Delete it under Invitations first to send a new one.** | Under **Team** > **Invitations**, open the **⋯** menu of the invitation, select **Delete** and confirm. Then invite the user again. An invitation the user declined counts too. |

## Limited permissions or organization administrator

Every user either has limited permissions or is an organization administrator. If you are an
organization administrator, you choose which under **Permissions** when you
[add the user](#adding-users), and can change it later on the user's page. If you aren't, you don't
see this choice: every user you add is limited.

| Choice | What the user may do |
| --- | --- |
| **Limited permissions** | Only what you give them, directly or through user groups, in each account and in Organization settings. A new user starts here, with nothing given. |
| **Organization administrator** | Everything, on all accounts and in Organization settings, including deleting the organization. |

With **Limited permissions**, **New user** and the user's page have these sections:

- **User groups**: select the groups whose permissions the user gets.
- **One section for each account**, with the account's name. **Select all** ticks every permission
  of the account that you can give. See [What permissions allow](#what-permissions-allow).
- **Organization settings**: what the user may do outside the accounts, such as managing users.
  See [Permissions for Organization settings](#permissions-for-organization-settings).

A user has every permission given to them directly or through any of their user groups. A permission
that comes from a user group is ticked, can't be cleared, and names the group below it, such as
**Given through the user group "Editors".** To take it away, remove every group named there under
**User groups**, or [change what the groups give](#give-permissions-through-a-user-group). If the
line says **Given directly and through the user group**, the permission then stays ticked: clear it too.

### Change a user's permissions

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. Select **Team** > **Users**, then the user.
3. Change the user groups or the permissions, or choose between **Limited permissions** and
   **Organization administrator**.
4. Select **Save**.

A permission you take away stops working within 3 minutes, even while the user is signed in.

**Making a user an organization administrator clears their user groups and permissions.** If you
switch back to **Limited permissions** later, nothing is selected, so choose their permissions
before you save.

You can't limit or remove the last organization administrator: make another user one first.

### See or replace a sent invitation

Until the user accepts, select the invitation under **Team** > **Invitations** to see the
permissions it gives. You can't change them there. To give something else:

- **Before the user accepts**, delete the invitation in its **⋯** menu and send a new one.
- **After the user has accepted**, [change the user's permissions](#change-a-users-permissions).

If you delete a user group or an account before the user accepts, they get the rest of what the
invitation gives.

### Give permissions through a user group

A [user group](/en/organization-settings/overview.html#user-groups) gives the same permissions to
several users. When you change what it gives, that applies to all of them.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Team** > **User groups**, then **New user group**.
3. Enter the **User group name** and select **Create**. The group's permissions open.
4. Tick what the group gives in each account and in Organization settings, and select **Save**.
5. Select the group under **User groups** when you add a user, or on the page of a user you have.

To change what a group gives, select it under **Team** > **User groups**.

### You can give only what you have

An organization administrator can give any permission. Every other user who may manage users, user
groups or partners can give only the permissions they have themselves, on the same account or in
Organization settings:

- **The page lists only what you can give.** Other permissions, and user groups that give any of
  them, are left out, unless the user already has them. A note at the top of the page says so.
- **You can take away a permission you don't have**, but you can't give it back. The page warns you
  before you save.
- **Only an organization administrator** can make another user an organization administrator, or
  change, remove or delete one.

## What permissions allow

Permissions are given per account, and separately for
[Organization settings](#permissions-for-organization-settings), to a user or to a
[user group](#give-permissions-through-a-user-group).

- **To work in an account at all**, a user needs **Open the account**.
- **Each permission stands on its own.** Editing, publishing, deleting, importing or exporting
  doesn't include viewing. A user who should change channels needs both **View channels** and
  **Edit channels**, and one who should import products needs **View products** too, to reach the
  **Import** button.
- **A user sees only the actions their permissions allow.** An action they may not take is
  left out, not shown grayed out; the few exceptions are named below. heavendata also refuses
  the change itself, so leaving out the button isn't the only protection.
- **An organization administrator** may do everything below without any of these permissions.

### If a user can't open an account

A user without **Open the account** sees this when they try: **You can't open the account
"‹account›". To work in this account, you need the permission Open the account. Ask an
administrator of "‹organization›" to give you the permission.** Give them the permission on
[their page](#change-a-users-permissions), and ask them to reload.

### Permissions for products

All of these except **Publish products** also cover the records of your
[custom entities](/en/concepts/custom-entities.html): records aren't published.

| Permission | Lets the user |
| --- | --- |
| **View products** | See **Products** in the sidebar and the [product list](/en/products/product-list.html), and open the list of a custom entity's records. To open a single product or record, the user also needs **Edit products**. |
| **Edit products** | Open products and records, create them with **New product** or **New ‹name›**, change their values, files and prices, duplicate products, change their product type, add and remove tags, and use [**Bulk edit**](/en/products/bulk-edit.html) and [**Copy values between attributes**](/en/products/copy-values-between-attributes.html). |
| **Publish products** | [Publish and unpublish](/en/products/publish-product-variants.html) products and product variants, and [archive and unarchive](/en/products/archive-products.html) them. |
| **Delete products** | Delete products, product variants, archived products and records. A user with **Manage product types** can delete all records of a custom entity without it. |
| **Import products** | [Import products](/en/import/import-products.html) or records from a file with **Import**, and delete products with **Import** > **Products to delete**. |
| **Export products** | Export products or records to a file with **Export**. |

**What an import does to products needs no other permission.** A user with **Import
products** can create, change, publish and delete products with a file, even without **Edit products**, **Publish
products** or **Delete products**. The same is true of **Edit data sources**: a
[data source](/en/import/data-sources.html) changes products with the files it imports. Give either
permission only to people who may do all of that.

Without **Publish products**, the option **Apply changes to published products** in **Bulk edit**
and **Copy values between attributes** is shown but can't be selected.

### Permissions for channels and data sources

| Permission | Lets the user |
| --- | --- |
| **View channels** | See **Channels** in the sidebar, the list of channels, and each channel's page with its run history, and save a channel's settings as a file with [**Download**](/en/channels/manage-channels.html#copy-a-channel-to-another-account). |
| **Edit channels** | Create a channel with **New channel** or from a file with [**Import**](/en/channels/manage-channels.html#copy-a-channel-to-another-account), [duplicate](/en/channels/manage-channels.html#duplicate-a-channel) and edit one, turn it on or off with **Enabled**, run it with **Run now**, [restore a deleted channel](/en/channels/manage-channels.html#restore-a-deleted-channel), open its [**Versions**](/en/channels/manage-channels.html#versions), and choose who gets [failure notifications](/en/troubleshooting/failure-notifications.html). |
| **Delete channels** | Delete a channel, which [keeps it so that it can be restored](/en/channels/manage-channels.html#deleting-and-restoring-a-channel). |
| **View data sources** | See **Data sources** in the sidebar, the list of data sources and their run history. |
| **Edit data sources** | Create a data source with **New data source** or from a file with **Import**, edit one, including **Test connection** in its editor, turn it on or off with **Enabled**, run it with **Run now**, **Run selected datasets** or **Upload and import**, and choose who gets [failure notifications](/en/troubleshooting/failure-notifications.html). |
| **Delete data sources** | Delete a data source. |

Without the **Edit** permission, the **Enabled** toggle in the lists shows whether the channel or
data source is on, but can't be changed.

**Edit data sources** also lets the user create, change, publish and delete products through the
files a data source imports, without any of the [permissions for products](#permissions-for-products).

### Permissions for the cloud drive

The permissions for the files in the [cloud drive](/en/assets.html#folders-in-the-cloud-drive)
say **Assets** in their names. They don't cover the files on a product or a custom entity
record: adding and removing those takes **Edit products**.

| Permission | Lets the user |
| --- | --- |
| **View files in Assets** | See **Cloud drive** in the sidebar, open its folders, and see and download its files. |
| **Edit files in Assets** | Upload with **Add files**, **Add folders** or by dropping files on the page, create folders with **New folder**, rename folders, move and reorder files and folders, and choose **Make internal** or **Make public**. |
| **Delete files in Assets** | Delete files and folders. |

### Permissions for settings

Each permission below opens its pages under **Settings** in the app's sidebar. The **Manage**
permissions also let the user change what is there. A user without the permission doesn't see
the page but can still work with what is set up: for example, choose a product's categories
without **Manage category settings**.

| Permission | Pages under Settings |
| --- | --- |
| **Manage attribute settings** | **Attributes & sections** and the **Attributes list**. It also lets the user [assign attribute roles](/en/concepts/attribute-roles.html#assign-a-role-the-app-asks-for). |
| **Manage product types** | **Product types**, **Common attributes** and **Custom entities**. On **Custom entities**, the user can also [delete all records of a custom entity](/en/concepts/custom-entities.html#delete-one-record-or-every-record), even without **Delete products**. |
| **Manage category settings** | **Categories** |
| **Manage language settings** | **Languages** |
| **Manage price lists** | **Price lists**. Without it, a user with **Edit products** can still [create a price list while entering a price](/en/products/product-variant-prices.html). |
| **Manage tags** | **Tags**; see [Permissions for tags](#permissions-for-tags) |
| **Manage asset settings** | **Assets**, with [image variants](/en/assets/asset-variants.html), remote servers, assignment rulesets and inboxes. To see the files in an inbox, the user also needs **View files in Assets**. |
| **Manage brand portal settings** | **Brand portal** |
| **View background jobs** | [**Background jobs**](/en/troubleshooting/background-jobs.html), the list of everything the account has run. |

Two pages are for organization administrators only: **Settings** > **API clients**, and **Reset
account**, which you open from **Settings** > **Overview**.

### Permissions for tags

Adding [tags](/en/concepts/tags.html) to products and removing them takes **Edit products**.
**Manage tags** opens **Settings** > **Tags**, where the user creates, edits, merges and deletes
tags. A user with both permissions can also create a tag while adding tags to a product.

Merging or deleting a tag changes every product that has it, so give **Manage tags** only to the people who look after your tags.

### Permissions for Organization settings

These are in the **Organization settings** section, below the accounts. They apply to the whole
organization. Give **Open Organization settings** along with any of the others.

| Permission | Lets the user |
| --- | --- |
| **Open Organization settings** | Open [Organization settings](/en/organization-settings.html) and see its **Dashboard**. |
| **Edit organization details** | Change the organization's name and address with **Edit organization**. |
| **Manage email domains** | Add and verify [email domains](#email-domains). |
| **View users** | See the lists under **Team** > **Users** and **Team** > **Partners**. |
| **Manage users** | See the list of users, [add users](#adding-users), change their permissions, remove them, and see and delete invitations. With **View users** too, also invite, change and remove [partners](/en/organization-settings/give-a-partner-access.html); the users of a partner can't do that, whatever permissions it has. |
| **Manage user groups** | Create, rename and delete [user groups](#give-permissions-through-a-user-group), and change what they give. |
| **View invoices and transactions** | See the organization's invoices under **Transactions**. |
| **Manage billing and payment settings** | Change the payment method and tax ID under **Settings** > **Billing**. |

Only an organization administrator can
[delete the organization](/en/organization-settings/delete-account-or-organization.html#delete-an-organization),
even if another user has the permission **Delete organization**.

## User interface language

Each user sees heavendata in their own **User interface language**. It sets the language
of the app and Organization settings, and how dates, numbers and money are written there.
A link you share opens in the reader's language, not in yours.

It doesn't translate your product data: that is shown in each user's
[working language](/en/concepts/languages.html#working-language). The brand portal has
[its own language menu](/en/brand-portal/overview.html#language).

It doesn't change the sign-up and sign-in pages or your
[Security page](/en/organization-settings/sign-in-security.html) either: they are in
English or German, following the language menu at the bottom of the page or, if you chose
nothing there, your browser's language. The emails we send are in English, and only some
of them also in German.

### Change your language

1. In the app, open the user menu — the person icon at the top right of the header — and
   select **Edit profile**.
2. Under **Language settings**, choose your **User interface language**.
3. Select **Save**. Your profile opens in the new language.

Other tabs you have open change to the new language when you reload them.

### Languages offered

Each option names a language and, except for Bulgarian, a country. Dates, numbers and
money are written as in that country; for Bulgarian, as in Bulgaria.

- **Deutsch, Deutschland (German, Germany)**
- **Deutsch, Österreich (German, Austria)**
- **Deutsch, Schweiz (German, Switzerland)**
- **English, United Kingdom**
- **English, United States**
- **Français, Belgique (French, Belgium)**
- **Nederlands, België (Dutch, Belgium)**
- **Nederlands, Nederland (Dutch, Netherlands)**
- **Български (Bulgarian)**

Options that share a language show the same text; only the way dates, numbers and money
are written differs. The exception is **Deutsch, Schweiz (German, Switzerland)**: there
the German text also follows Swiss spelling, with *ss* instead of *ß* and quotation marks
written «…» instead of „…“.

### Change another user's language

You can do this for a user you added in one of your verified email domains.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. Select **Team** > **Users**, then the user.
3. Select **Edit user profile** and choose the **User interface language**.
4. Select **Save**.

The user sees the new language the next time they open or reload heavendata.

### The language a new user starts with

| How the user joins | The language they start with |
| --- | --- |
| [Signs up](/en/start/sign-up.html), or accepts an invitation as a new user | The one they chose in the [language menu](#the-language-menu-when-you-sign-up). If they chose none, the closest match to their browser's language, or **English, United States** when there is none. |
| Is added in one of your verified email domains | The one you choose when you [add them](#adding-users). The field is preset to **English, United States**. |
| Already had a heavendata login | The one they already have. |

#### The language menu when you sign up

The language menu is at the bottom of the page. On the sign-up page and the page where a
new user accepts an invitation, it lists all the [languages offered](#languages-offered).
On the sign-in page it lists only English and German, and a choice made there counts too
when you sign up later in the same browser.

When you sign up with your email address, choose the language before you select
**Sign up**. The menu on **Create your account**, after the confirmation email, doesn't
change it.

## Email domains

Verify an email domain — the part of an address after the *@*, such as
`example.com` — to add users whose addresses end in it without an invitation, and
to fully manage the users you add that way. Without one, you can still invite any
user and give them permissions on your accounts.

To verify the domain, you need access to its web server or to its DNS
configuration. If you're not familiar with either, ask your system administrator.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Settings** > **Email domains**.
3. Select **New email domain**.
4. Enter the **Email domain**, such as `example.com`, without `http://` or anything else.
5. Select **Add email domain**.
6. Prove that your organization owns the domain in one of the two ways the next page
   shows:
   - add the TXT record it shows to the domain's DNS, or
   - place the verification file it names, holding the code it shows, in the root
     folder of the domain's web server.
7. Select **Verify again**. Once the email domain is verified, the page says
   **This email domain is verified.**

## Require two-factor authentication

As your organization's administrator, you can require every user to sign in with two-factor authentication (2FA): after their password, Google or Microsoft,
they enter a six-digit code from an authenticator app.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Dashboard**, then **Edit organization**.
3. Tick **Require two-factor authentication**. A dialog shows how many of your
   users don't have two-factor authentication on yet.
4. In the dialog, select **Require two-factor authentication**.
5. Select **Save**.

What happens to your users:

- A user who doesn't have it on yet is signed out within the hour, unless they signed
  in with a [passkey](/en/organization-settings/sign-in-security.html#passkeys), which
  meets the requirement without a code. When they next sign in another way, they're asked
  to turn it on, and they can't skip that step.
- A new user is asked to turn it on at their first sign-in.
- While your organization requires it, a user can't turn it off.
- A user who belongs to several organizations is asked as soon as any one of them
  requires it.
- The users of your [partners](/en/organization-settings/give-a-partner-access.html) are asked
  too.

To check that the rule is met, select **Team** > **Users**: the
**Two-factor authentication** column shows **On**, **Off** or **Passkey only** for each
user. **Passkey only** means that the user has a passkey but two-factor authentication
isn't on.

To stop requiring it, clear **Require two-factor authentication** on the same page
and select **Save**.

## Allow users to stay signed in

When users sign in, they can choose to
[stay signed in](/en/start/sign-up.html#stay-signed-in) after they close the browser. Every
organization allows this at first. As your organization's administrator, you can turn it off,
for example when your policy requires every sign-in to end with the browser.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Dashboard**, then **Edit organization**.
3. Clear **Allow users to stay signed in**. Only an organization administrator sees it.
4. Select **Save**.

What happens to your users:

- From then on, they aren't asked whether to stay signed in, and each new sign-in ends when
  they close the browser. A browser set to reopen the previous session when it starts, such as
  with **Continue where you left off** in Chrome, can bring the sign-in back. To prevent
  that, turn the browser setting off on your users' computers.
- A browser that already stays signed in keeps that sign-in until it ends, for example after
  30 days without use. Users can end it earlier under
  [Signed-in browsers](/en/organization-settings/sign-in-security.html#signed-in-browsers) on
  their Security page.
- A user who belongs to several organizations can stay signed in only while all of them allow
  it.
- The same applies to the users of your
  [partners](/en/organization-settings/give-a-partner-access.html).

To allow it again, tick **Allow users to stay signed in** on the same page and select
**Save**.
