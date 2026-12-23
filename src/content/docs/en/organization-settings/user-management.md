---
title: "User management"
description: "Invite or add users to your organization, give them permissions for channels and data sources, choose the language heavendata is shown in, verify an email domain, and require two-factor authentication."
sidebar:
  order: 2
---

You add users to your organization in [Organization settings](/en/organization-settings.html):
invite anyone by email, or add them at once when your organization has verified
their [email domain](#email-domains), and decide what each user may do with
[channels and data sources](#permissions-for-channels-and-data-sources). You can also
[require two-factor authentication](#require-two-factor-authentication) for every user.

## Users

Each user is one person who signs in to heavendata, and can belong to more than one
organization. Select a user under **Team** > **Users** to give them permissions on
your accounts, directly or through a user group, or to make them an
**Organization administrator**.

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
| **Edit channels** | Create a channel with **New channel** or from a file with **Import**, duplicate and edit one, turn it on or off with **Enabled**, run it with **Run now**, restore a deleted channel, and open its [**Versions**](/en/channels.html#versions). |
| **Delete channels** | Delete a channel. |
| **View data sources** | See **Data sources** in the sidebar, the list of data sources and their run history. |
| **Edit data sources** | Create a data source with **New data source** or from a file with **Import**, edit one, including **Test connection** in its editor, turn it on or off with **Enabled**, and run it with **Run now**, **Run selected datasets** or **Upload and import**. |
| **Delete data sources** | Delete a data source. |

A user sees only the actions their permissions allow: an action they may not take is
left out, not shown greyed out. The one control that stays is **Enabled** in the lists:
without the **Edit** permission it shows whether the channel or data source is on, but
can't be switched.

An organization administrator may do all of this without any of the six permissions.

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
| One of your verified email domains | **Add user** | You can also set the user's **User interface language** and **Preferred language**. The user is added at once, without an invitation, and we send them no email — so tell them yourself. They sign in for the first time through **Forgot your password?** on the sign-in page. If the address already has a heavendata login, that user is only added to your organization, as an accepted invitation would add them. |

**Cancel**, or the Back button at the top of the page, asks before it discards what
you typed.

## User interface language

Each user sees heavendata in their own **User interface language**. It sets the language
of the app and Organization settings, and how dates, numbers and money are written there.
It doesn't translate your
product data. The brand portal has
[its own language menu](/en/brand-portal/overview.html#language).

These are the languages offered, listed as the field shows them:

| User interface language | Language | Dates, numbers and money as in |
| --- | --- | --- |
| **Deutsch, Deutschland (German, Germany)** | German | Germany |
| **Deutsch, Österreich (German, Austria)** | German | Austria |
| **Deutsch, Schweiz (German, Switzerland)** | German | Switzerland |
| **English, United Kingdom** | English | United Kingdom |
| **English, United States** | English | United States |
| **Français, Belgique (French, Belgium)** | French | Belgium |
| **Nederlands, België (Dutch, Belgium)** | Dutch | Belgium |
| **Nederlands, Nederland (Dutch, Netherlands)** | Dutch | Netherlands |
| **Български (Bulgarian)** | Bulgarian | Bulgaria |

### Change your language

1. In the app, open the user menu — the person icon at the top right of the header — and
   select **Edit profile**.
2. Under **Language settings**, choose your **User interface language**.
3. Select **Save**. Your profile opens in the new language.

Other tabs you have open change to the new language when you reload them.

To change it for a user you added in one of your verified email domains, select them under
**Team** > **Users**, then **Edit user profile**. They see the new language the next time
they open or reload heavendata.

### The language a new user starts with

| How the user joins | The language they start with |
| --- | --- |
| [Signs up](/en/start/sign-up.html), or accepts an invitation as a new user | The closest match to their browser's language, or **English, United States** when there is none — unless they chose another in the language menu at the bottom of the sign-in, sign-up or invitation page. |
| Is added in one of your verified email domains | The one you choose under **User interface language** when you [add them](#adding-users). It starts as **English, United States**. A user who already had a heavendata login keeps their own language. |

### Links you share

A link to a page in the app has no language in it: whoever opens it sees the page in their
own **User interface language**, not in yours.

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

To check that the rule is met, select **Team** > **Users**: the
**Two-factor authentication** column shows **On**, **Off** or **Passkey only** for each
user. **Passkey only** means that the user has a passkey but two-factor authentication
isn't on.

To stop requiring it, clear **Require two-factor authentication** on the same page
and select **Save**.
