---
title: "User management"
description: "Invite or add users to your organization, give them permissions for channels, data sources and tags, choose your user interface language, verify an email domain, require two-factor authentication, and decide whether users may stay signed in."
sidebar:
  order: 2
---

You add users to your organization in [Organization settings](/en/organization-settings.html):
invite anyone by email, or add them at once when your organization has verified
their [email domain](#email-domains), and decide what each user may do with
[channels and data sources](#permissions-for-channels-and-data-sources). You can also
[require two-factor authentication](#require-two-factor-authentication) for every user, and
[decide whether users may stay signed in](#allow-users-to-stay-signed-in).
Each user chooses the [language heavendata is shown in](#user-interface-language) for themselves.

## Users

Each user is one person who signs in to heavendata, and can belong to more than one
organization. Select a user under **Team** > **Users** to give them permissions on
your accounts, directly or through a user group, or to make them an
**Organization administrator**.

The people of an agency, a reseller or another company don't have to be added one by one: [give
the company access as a partner](/en/organization-settings/give-a-partner-access.html) instead.

What else you can do with a user depends on how they joined:

| The user | You can |
| --- | --- |
| Joined by invitation, or already had a heavendata login | Change their permissions, and remove them from your organization with **Remove from organization**. You can't edit their profile or delete them, even after you verify their email domain. |
| Was added in one of your verified email domains | Change their permissions, edit their profile with **Edit user profile**, and delete them with **Delete user**. Their email address can't be changed. The **Managed** column of the users list marks them. |

## Permissions for channels and data sources

Six permissions decide what a user may do with an account's [channels](/en/channels.html)
and data sources. You set them where you set any of a user's permissions: select the
user under **Team** > **Users**.

Each is a permission on its own: an **Edit** or **Delete** permission doesn't include the
**View** one, so a user who should change channels needs both **View channels** and
**Edit channels**. Like everything in the app, the user also needs **Start application**.

| Permission | Lets the user |
| --- | --- |
| **View channels** | See **Channels** in the sidebar, the list of channels, and each channel's page with its run history. |
| **Edit channels** | Create a channel with **New channel** or from a file with **Import**, duplicate and edit one, turn it on or off with **Enabled**, run it with **Run now**, [restore a deleted channel](/en/channels.html#restore-a-deleted-channel), open its [**Versions**](/en/channels.html#versions), and choose who gets [failure notifications](/en/troubleshooting/failure-notifications.html). |
| **Delete channels** | Delete a channel, which [keeps it so that it can be restored](/en/channels.html#deleting-and-restoring-a-channel). |
| **View data sources** | See **Data sources** in the sidebar, the list of data sources and their run history. |
| **Edit data sources** | Create a data source with **New data source** or from a file with **Import**, edit one, including **Test connection** in its editor, turn it on or off with **Enabled**, run it with **Run now**, **Run selected datasets** or **Upload and import**, and choose who gets [failure notifications](/en/troubleshooting/failure-notifications.html). |
| **Delete data sources** | Delete a data source. |

A user sees only the actions their permissions allow: an action they may not take is
left out, not shown grayed out. The one control that stays is **Enabled** in the lists:
without the **Edit** permission it shows whether the channel or data source is on, but
can't be switched.

An organization administrator may do all of this without any of the six permissions.

## Permissions for tags

Two permissions decide what a user may do with [tags](/en/concepts/tags.html). Set them where you set the ones above: select the user under **Team** > **Users**.

| Permission | Lets the user |
| --- | --- |
| **Manage tags** | Open **Settings → Tags**, create, edit, merge and delete tags, and create a tag while adding tags to a product. |
| **Edit products** | Add tags to products and remove them. |

An organization administrator may do all of this without either permission.

Merging or deleting a tag changes every product that has it, so give **Manage tags** only to the people who look after your tags.

## Adding users

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Team** > **Users**.
3. Select **New user** at the top right. **Team** > **Invitations** has the
   same button.
4. Enter the user's **Email**, **Given name** and **Family name**.
5. Select the button at the bottom of the page. What it reads depends on the address:

| The address ends in | The button reads | What happens |
| --- | --- | --- |
| Any domain that isn't one of your verified email domains | **Invite user** | We email the user an invitation to join your organization. You can add a message of your own to it first, under **Invitation message (optional)**. You then see the **Invitations** page, which shows each invitation's status: **Waiting for response**, **Accepted** or **Declined**. Once the user accepts, they're on the users list. |
| One of your verified email domains | **Add user** | You can also set the user's [**User interface language**](#user-interface-language) and **Preferred language**. The user is added at once, without an invitation, and we send them no email — so tell them yourself. They sign in for the first time through **Forgot your password?** on the sign-in page. If the address already has a heavendata login, that user is only added to your organization, as an accepted invitation would add them. |

**Cancel**, or the Back button at the top of the page, asks before it discards what
you typed.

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
