---
title: "Sign up and sign in"
description: "Sign up for heavendata with your work email address, a Google account or a Microsoft account, and sign in afterwards."
sidebar:
  order: 0.5
---

Sign up at `https://www.heavendata.app/sign-up` with your work email address, a Google
account or a Microsoft account. Signing up creates three things: your **user**,
which is how you sign in; an **organization** for your company, which is billed; and the
organization's first **account**, which holds your product data at its own web address,
such as `https://your-company.heavendata.app`.

**If a colleague invited you, don't sign up.** Accept the invitation from its email
instead. Signing up creates a second, separate organization that your colleagues can't see.

## Use your work email address

An address at a large personal email provider can be refused, for example one ending in
`@gmail.com`, `@outlook.com`, `@hotmail.com`, `@yahoo.com`, `@aol.com`, `@icloud.com` or
`@live.com`. The rule is the same when you sign up with Google or Microsoft: a Google account
with a `@gmail.com` address can be refused too.

## Sign up with your email address

1. Open `https://www.heavendata.app/sign-up`, or select **Sign up** below the sign-in
   form.
2. Enter your **Email address** and select **Sign up**. The page shows **Check your inbox**.
3. Open the email **Confirm your email address** and select **Confirm email address**. The
   button works for one day. heavendata confirms your address, signs you in and opens
   **Create your account**.
4. Check your **Given name** and **Family name**, or enter them, and choose a **Password** of
   [at least 15 characters](/en/organization-settings/sign-in-security.html#what-a-new-password-needs)
   that isn't a common one.
5. Check the [company name, web address and company website](#company-name-web-address-and-company-website).
6. Tick **I agree to the terms and conditions and have read the privacy policy.** and select
   **Create account**.

**You started to sign up with this address before, but never finished?** Don't reset your
password: that doesn't continue the sign-up. Select **Confirm email address** in the first
email again. If it no longer works, see **Something went wrong...** under
[When a sign-up is refused](#when-a-sign-up-is-refused).

**No confirmation email, or one called Your Sign-Up?** If the address already has a heavendata
user, the page still says **Check your inbox**, but the email you get is **Your
Sign-Up**, telling you that a user with your address already exists. Sign in instead, or
use [Forgot your password?](/en/organization-settings/sign-in-security.html#forgot-your-password).
Otherwise check your spam folder, or select **Sign up with another address** if you mistyped
yours.

## Sign up with Google or Microsoft

1. Open `https://www.heavendata.app/sign-up` and select **Sign up with Google** or **Sign up
   with Microsoft**. You can use a Microsoft work, school or personal account.
2. Sign in at Google or Microsoft and agree to share your name and email address with
   heavendata. heavendata asks for nothing else, such as your files, mail or contacts.
3. **Create your account** opens and says which Google or Microsoft account you're signing up
   with. If Google or Microsoft didn't share your given or family name, enter it.
4. Check the [company name, web address and company website](#company-name-web-address-and-company-website).
5. Tick **I agree to the terms and conditions and have read the privacy policy.** and select
   **Create account** within 60 minutes of signing in at Google or Microsoft.

When Google or Microsoft confirms your address, nothing is created until you select **Create
account**. You don't choose a password: you sign in with Google or Microsoft, and can
[set a password](/en/organization-settings/sign-in-security.html#set-a-password) later.

**The sign-up page opens again and shows your address?** Google or Microsoft didn't confirm
that the address is yours. Select **Sign up** and continue from **Check your inbox**, as
when you [sign up with your email address](#sign-up-with-your-email-address).

**Your address already has a heavendata user?** When Google or Microsoft confirms your
address, you're signed in instead, and no second user or organization is created. If you
hadn't signed in that way before, heavendata adds Google or Microsoft as a way to sign in to
your user and sends you the email **Google added to your sign-in** or **Microsoft added to
your sign-in**.

## Company name, web address and company website

heavendata fills in what it can from your email address, and you can change all of it before
you select **Create account**. For `anja.berger@example.com`, the page opens with:

| Field | Filled in | What it is for |
| --- | --- | --- |
| **Given name** and **Family name** | *Anja* and *Berger*, when the part before the *@* has the form `givenname.familyname`. Anything from a `+` up to the *@* is ignored, so `anja.berger+pim@example.com` gives the same names. | Your user. When you sign up with Google or Microsoft, your name comes from there instead. |
| **Company name (optional)** | *Example* | The name of your organization and its first account. When you leave it empty, both get your own name. |
| **Web address** | `example` | Where you and your team open the account: `https://example.heavendata.app`. |
| **Company website (optional)** | `example.com` | Kept with your account. You can [change it later](/en/organization-settings/overview.html#see-change-or-clear-an-accounts-company-website). |

With a Gmail address, the company name, web address and company website start empty.

**Replace the company name and the company website when they aren't right**, for example when
you sign up for a customer, or when your address ends in a two-part ending such as `.co.uk`:
`example.co.uk` fills in *Co*.

The **Web address** is required and needs at least 6 characters. Use only the letters a–z,
numbers and hyphens. heavendata works it out from the company name as you type, until you change the web
address yourself. When a short name gives fewer than 6 characters, `-pim` is added: *Acme*
becomes `acme-pim`. After a refused **Create account**, changing the company name no longer
updates the web address.

## After you sign up

Your new account opens with two short questions about how you'll use heavendata, which you
can skip, and then asks how to set it up — see
[Setup options](/en/start/setup-options.html).

## When a sign-up is refused

| The page says | What to do |
| --- | --- |
| **This address can't be used to sign up. Enter your work email address.**, or **Couldn't sign up with ‹your address›. Sign up with your work email address instead.** | [Use your work email address](#use-your-work-email-address). |
| **Couldn't verify the sign-up. Try again, and contact support if it fails again.** | The bot check couldn't confirm you. Try again; if a puzzle appears, solve it. The page loads the bot check from Google: behind a firewall, allow the addresses in [Data center → Web addresses](/en/reference/data-center.html#web-addresses). |
| **Couldn't create the account. Fix the fields marked in red and try again.** | Each marked field says what to change, for example **Enter a given name.**, **Enter a family name.**, **Enter a password.** or, under **Password**, **Enter at least 15 characters.** Everything you entered is kept. |
| **This web address isn't available. Choose another web address.** | That web address is taken or reserved. Enter another under **Web address**. |
| **This password is too common, so it's easy to guess. Choose another password.** | Choose a password that is [harder to guess](/en/organization-settings/sign-in-security.html#what-a-new-password-needs). |
| **Enter a website, such as example.com.** | Enter a domain name with a dot in it and no spaces under **Company website**, or leave the field empty. |
| **Couldn't use your Google account. Google didn't share your email address. Sign in or sign up with your email address.** (or Microsoft) | Sign up with your email address instead. |
| **Couldn't sign in with Google. You canceled the sign-in. Choose another way to sign in.** (or Microsoft), on the **Sign in** page | Select **Sign up** below the sign-in form and start again. |
| **Couldn't finish the sign-up. The page was open for more than 60 minutes. Sign up again.** | Start again from **Sign up with Google** or **Sign up with Microsoft**. |
| **Couldn't create the account. Another user already signs in with this Google account. Sign in with Google instead, or sign up with another email address.** (or Microsoft) | Your Google account was added to another heavendata user while the page was open. Sign in with Google, or sign up with another email address. |
| **Couldn't create the account. Your sign-up is already finished. Open Organization settings to change the account.** | You're signed in as a user who already belongs to an organization. To work in one of its accounts, open the account's address. To sign up with another email address, sign out first. |
| **Something went wrong...** after selecting **Confirm email address** in the email | The link is more than one day old, or you've already finished signing up. If you finished, sign in. If you never confirmed your address, [sign up with Google or Microsoft](#sign-up-with-google-or-microsoft) with the same address: once Google or Microsoft confirms it, your sign-up continues at **Create your account**. Otherwise contact support. Signing up again with your email address sends a new link only when you never confirmed the address and started the sign-up more than 30 days ago. |

## Sign in

Open your account's address, such as `https://‹account›.heavendata.app`. When you aren't
signed in, it takes you to the **Sign in** page.

- **With your password:** enter your **Email address** and **Password** and select **Sign in**.
- **With Google or Microsoft:** select **Sign in with Google** or **Sign in with Microsoft**.
- **With a passkey:** select **Sign in with a passkey**, once you've added one — see
  [Sign in with a passkey](/en/organization-settings/sign-in-security.html#sign-in-with-a-passkey).

**Last used** marks the way you signed in last time in this browser: beside **Email address**
for your password, or on the button for Google, Microsoft or a passkey. If you don't remember
which you chose, use the marked one. The mark stays after you sign out.

If you have two-factor authentication on, didn't use a passkey and haven't
[trusted this browser](/en/organization-settings/sign-in-security.html#trust-a-browser-or-stay-signed-in),
heavendata then asks for the code from your authenticator app, or a recovery code — see
[Two-factor authentication](/en/organization-settings/sign-in-security.html#two-factor-authentication).

| The page says | What to do |
| --- | --- |
| **Couldn't sign in. Check your email address and password, or sign in the way you usually do, such as with Google, Microsoft or a passkey.** | Check both, look for the **Last used** mark, or use [Forgot your password?](/en/organization-settings/sign-in-security.html#forgot-your-password). |
| **Too many failed sign-in attempts**, or **Couldn't verify the code. Too many wrong codes were entered. Try again in 5 minutes.** | Ten wrong passwords or codes in a row stop you from signing in for 5 minutes, even with the right password or code. Wait, then try again. |
| **Too many sign-in attempts** | Your network, such as your office, sent too many sign-in attempts or password resets within a minute. Everyone on it counts together. Wait 1 minute, then try again. |
| **Couldn't sign in with Google. Your email address isn't confirmed. Reset your password to confirm it.** (or Microsoft) | Use [Forgot your password?](/en/organization-settings/sign-in-security.html#forgot-your-password): resetting the password confirms your address. |
| **Couldn't verify the code. Check that your device's time is correct, and enter the newest code.** | Enter the code your authenticator app shows now. |

### Stay signed in

After you sign in, heavendata asks **Stay signed in?**.

- **Yes, stay signed in** keeps you signed in in this browser after you close it, until you
  haven't used heavendata there for 30 days.
- **No** ends your sign-in when you close the browser. If your browser is set to reopen the
  previous session when it starts, it can bring the sign-in back: on a shared computer, sign
  out from the user menu instead.

Tick **Don't ask again in this browser** to keep your answer, yes or no, for every later time
you sign in in this browser. To be asked again, select **Ask again whether to stay signed in**
under [Signed-in browsers](/en/organization-settings/sign-in-security.html#signed-in-browsers)
on your Security page.

heavendata also doesn't ask when an organization you belong to
[doesn't allow staying signed in](/en/organization-settings/user-management.html#allow-users-to-stay-signed-in).
To see where you're signed in, open
[Signed-in browsers](/en/organization-settings/sign-in-security.html#signed-in-browsers).

Staying signed in also skips the two-factor code. To skip only the code, see
[Trust a browser or stay signed in](/en/organization-settings/sign-in-security.html#trust-a-browser-or-stay-signed-in).

### Sign in again without losing your changes

If your sign-in ends while a page has unsaved changes, for example because you signed out of
this browser from another one, heavendata asks **Sign in again?**. Your changes stay on the
page. Keep its browser tab open and don't reload it.

1. Select **Sign in**. The sign-in opens in a new browser tab.
2. Sign in there as the same user; signing in as someone else can lose your changes. Once
   you've signed in, the new tab says **Sign-in complete**.
3. Close the new tab and go back to the one with your changes. **Sign in again?** closes by
   itself.
4. If heavendata was already saving, for example because you had selected **Save** or
   **Create**, it now finishes on its own. Otherwise go on editing and save as usual.

**Cancel** closes the question and leaves your changes on the page, for example so that you can
copy them. They aren't saved yet: sign in again when heavendata next asks.

When a page has no unsaved changes, heavendata takes you to the **Sign in** page instead and,
once you've signed in, back to the page you were on. Text typed in some dialogs, such as
**New tag**, doesn't count as an unsaved change and is lost.
