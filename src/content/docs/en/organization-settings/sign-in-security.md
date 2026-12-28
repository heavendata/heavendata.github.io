---
title: "Security for your sign-in"
description: "Turn on two-factor authentication, sign in with a passkey, add or remove Google and Microsoft, set or reset your password, and see which browsers you're signed in on and sign out of them."
sidebar:
  order: 5
---

Your **Security** page at `https://www.heavendata.app/security` is where you manage how
you sign in to heavendata: your password, your Google and Microsoft sign-ins, your
passkeys, and two-factor authentication with an authenticator app. It also lists the
[browsers you're signed in on](#signed-in-browsers) and lets you sign out of them. Each user
manages their own.

## Open your Security page

In the app, open the user menu — the person icon at the top right of the header — and
select **Security**, below **Edit profile**. You can also go to
`https://www.heavendata.app/security`: if you aren't signed in, heavendata asks you to sign
in first and then opens the page.

The page is titled **Security**. It has a section for each way to sign in — **Password**,
**Google and Microsoft** and **Passkeys** — one for **Two-factor authentication**, and
one for **Signed-in browsers**. **Back to heavendata** at the top takes you back to the page
you came from, or to your profile if you entered the address.

## Two-factor authentication

Two-factor authentication asks for a six-digit code from an authenticator app when you sign
in with your password, Google or Microsoft. A [passkey](#passkeys) needs no code. An
authenticator app, such as Google Authenticator or Microsoft Authenticator, shows a new
code every 30 seconds on your phone.

### Turn it on

1. On your Security page, under **Two-factor authentication**, select **Turn on**.
2. Scan the QR code with your authenticator app. If you can't scan it, enter the key shown
   under **Can't scan it? Enter this key in your authenticator app instead:**.
3. Enter the code the app shows under **Code from the app** and select **Turn on**.
4. **Save your recovery codes** shows ten recovery codes. Select **Download** or **Copy**,
   keep them somewhere safe, away from your phone, and select **Done**. The codes are shown
   only this once.

The section then says **On · 10 recovery codes left**.

If your organization requires two-factor authentication, heavendata asks you to turn it on
when you sign in — see
[Require two-factor authentication](/en/organization-settings/user-management.html#require-two-factor-authentication).

### Sign in with the code

After your password, or after Google or Microsoft, enter the six-digit code your
authenticator app shows. Tick **Trust this browser for 30 days** to skip the code the next
times you sign in there.

If your phone is out of reach, select **Use a recovery code instead** and enter one of your
recovery codes. Each code works once.

**Lost your phone and your recovery codes?** Contact support to turn off two-factor
authentication.

### Trust a browser or stay signed in

**Trust this browser for 30 days** skips only the two-factor code: you still sign in with your
password, Google or Microsoft. [Staying signed in](/en/start/sign-up.html#stay-signed-in)
skips the whole sign-in, code included. You can choose either, or both, unless your
organization
[doesn't allow staying signed in](/en/organization-settings/user-management.html#allow-users-to-stay-signed-in).

| | Trust this browser for 30 days | Stay signed in |
| --- | --- | --- |
| You choose it | When you enter the code from your authenticator app | After you sign in, under **Stay signed in?** |
| It lasts | 30 days from when you enter the code, however often you use the browser | Until you haven't used heavendata in that browser for 30 days |
| When you sign out in the browser | It stays: your next sign-in there skips the code | It ends: you sign in again |
| To end it from another browser | [Sign out of all other browsers](#sign-out-of-all-other-browsers) | [Sign out of that browser](#sign-out-of-one-browser), or of all other browsers |

Some changes to how you sign in make every browser ask for the code again before the 30 days
are over: see
[What signs you out in your other browsers](#what-signs-you-out-in-your-other-browsers).

### Create new recovery codes

Do this when you're running out of codes, or think someone else has seen them.

1. On your Security page, select **Create new recovery codes**.
2. Enter the code from your authenticator app — a recovery code isn't accepted here — and
   select **Create new recovery codes**.
3. Save the ten new codes as when you turned two-factor authentication on, and select **Done**.

Your old recovery codes stop working.

### Turn it off

1. On your Security page, select **Turn off**.
2. Enter a code from your authenticator app, or one of your recovery codes, under **Code
   from the app or a recovery code**.
3. Select **Turn off two-factor authentication**.

Your recovery codes stop working. While an organization you belong to, or a customer you
[work for as a partner](/en/organization-settings/work-for-customers.html), requires two-factor
authentication, **Turn off** can't be selected, and the page names that organization.

## Passkeys

A passkey signs you in with the fingerprint, face or PIN that unlocks your device, instead
of a password. It's saved on your device or in your password manager. You can have several,
for example one on your laptop and one on your phone.

### Add a passkey

1. On your Security page, under **Passkeys**, select **Add passkey**.
2. Follow your browser's steps, and confirm with your fingerprint, face or device PIN.

The page then says **Passkey added** and lists the passkey as **Passkey**, or **Passkey 2**
and so on when you already have one. [Rename it](#rename-a-passkey) so that you can tell
which device it's for. For each passkey the list shows when it was added and, once you've
signed in with it, when it was last used.

**Couldn't add the passkey. The browser canceled it or doesn't support passkeys. Try again,
or use another browser.** appears when you close the browser's dialog, or the browser can't
create one.

### The offer after you sign in

When you have no passkey yet and your device can create one, heavendata offers you one
after you sign in with your password. **Sign in faster next time** gives you three
choices:

| Select | What happens |
| --- | --- |
| **Add passkey** | You add one there and then, and go on with signing in. |
| **Not now** | You're asked again when you sign in with your password after 30 days or more. |
| **Don't ask again** | You're never asked again. You can still add a passkey on your Security page. |

### Sign in with a passkey

On the sign-in page, do one of these, then confirm with your fingerprint, face or device
PIN:

- Select **Sign in with a passkey** and choose the passkey.
- Select the email field and choose a passkey from the browser's suggestions, if your
  browser shows them there.

A passkey is the only step: you aren't asked for a password or a two-factor code. It's also
enough when your organization
[requires two-factor authentication](/en/organization-settings/user-management.html#require-two-factor-authentication).
For the other ways to sign in, see [Sign in](/en/start/sign-up.html#sign-in).

If you signed in with a passkey the last time in this browser, the sign-in page can ask for
it as soon as it opens. To sign in another way, close the browser's dialog.

| The page says | What to do |
| --- | --- |
| **Couldn't sign in with this passkey. It may have been removed. Sign in another way, or try another passkey.** | Sign in another way, then check on your Security page whether the passkey is still listed. If it isn't, add a new one. |
| **Couldn't sign in with this passkey. The sign-in page was open for more than 5 minutes, or opened again in another browser tab. Sign in again.** | Select **Sign in with a passkey** again. |

**No Sign in with a passkey button?** Your browser doesn't support passkeys, or is too old.
Sign in another way, update your browser or use another one.

### Rename a passkey

1. On your Security page, select **Rename** beside the passkey.
2. Enter a **Name** of up to 100 characters, such as the device it's on, and select
   **Save**.

### Remove a passkey

Remove a passkey when you no longer use the device it's on, or have lost it.

1. On your Security page, select **Remove** beside the passkey.
2. Select **Remove passkey**.

You can no longer sign in with it, and you're
[signed out in your other browsers](#what-signs-you-out-in-your-other-browsers). heavendata
doesn't delete the passkey from your device or password manager; delete it there yourself.

If it's your only way to sign in, [set a password](#set-a-password) first. Until then the
page says **Couldn't remove this passkey. It's your only way to sign in. Set a password
first.**

## Google and Microsoft

You can sign in with a Google account or a Microsoft work, school or personal account
instead of a password, or as well as one.

**To add one,** select **Add** beside **Google** or **Microsoft** and sign in there. The
page then says **Google sign-in added** (or Microsoft). If that Google or Microsoft account
already belongs to another heavendata user, the page says **Couldn't add Google. Another
user already signs in with this Google account.**

Signing in with Google or Microsoft from the sign-in page adds it the same way, when its
email address is the one your heavendata user has and Google or Microsoft confirms it.

**To remove one,** select **Remove** beside it, then **Remove Google sign-in** (or
Microsoft). You can add it again at any time.

If it's your only way to sign in, [set a password](#set-a-password) or
[add a passkey](#add-a-passkey) first. Until then the page says **Couldn't remove Google.
It's your only way to sign in. Set a password or add a passkey first.**

## Passwords

### What a new password needs

**A new password needs at least 15 characters.** No uppercase letter, number or symbol is
required. Spaces are allowed, as long as the password has other characters too. The minimum is
the same wherever you choose a password: when you sign up, accept an invitation, or set, change
or reset your password. When you accept an invitation or reset your password, there is also a
maximum of 100 characters.

A password on a list of common passwords is refused, even when it's long enough. The message
says that it's **too common, so it's easy to guess**. Choose another password.

A password you already have keeps working, even if it's shorter than 15 characters, until you change it.

### Set a password

If you signed up with Google or Microsoft, you have no password. To sign in with your email
address too:

1. On your Security page, under **Password**, select **Set password**.
2. Enter a [password of at least 15 characters](#what-a-new-password-needs) and select **Set
   password**.

The page then says **Password set**. Once you have a password, you can change it, but not
remove it.

### Change your password

On your Security page, select **Change password**. Enter your **Current password**, then a
**New password** of [at least 15 characters](#what-a-new-password-needs), and the same again
under **Repeat new password**. Select **Change password**.

### Forgot your password?

1. On the sign-in page, select **Forgot your password?**.
2. Enter your email address and select **Send email**.
3. Open the email **Reset password** and follow its link.
4. Enter a **New password** of [at least 15 characters](#what-a-new-password-needs), and the
   same again under **Repeat new password**. Select **Reset password**.
5. The page says **Password changed**. Select **Sign in** to sign in with the new password.

If no email arrives within a few minutes, check the address and your spam folder.

**The link in the email no longer works?** Request a new one: start again at step 1.

**The page says Too many sign-in attempts?** Wait 1 minute, then try again — see
[Sign in](/en/start/sign-up.html#sign-in).

## Signed-in browsers

**Signed-in browsers** on your Security page lists each browser you're signed in on, such as
**Chrome on Windows**. A browser is listed once, however often you signed in there. Two
browsers on the same computer are two entries, and so is a private window or a browser whose
cookies you cleared. A browser you sign out in leaves the list at once. One you only closed
can stay listed for about a month after you last used it, even when you'd have to sign in
again there. An AI client you allowed in a browser, such as Claude or ChatGPT, uses that
browser's sign-in, so using it can keep a closed browser on the list.

| The list shows | What it means |
| --- | --- |
| **This browser** | The browser you're using now. It's always first. |
| **Last used ‹date›** | The last day heavendata was used in that browser, or by an AI client you allowed there. |
| **Stays signed in** | You chose to [stay signed in](/en/start/sign-up.html#stay-signed-in) there, so closing the browser doesn't sign you out. |
| **Unknown browser** | heavendata couldn't tell which browser or operating system it is. |

If you ticked **Don't ask again in this browser** when heavendata asked whether to
[stay signed in](/en/start/sign-up.html#stay-signed-in), **This browser** has the button **Ask
again whether to stay signed in**. Select it to be asked the next time you sign in here. Your
current sign-in stays as it is.

### Sign out of one browser

Select **Sign out** beside the browser. There's no confirmation. The next heavendata page
opened there asks for a sign-in. Pages still open there are signed out within the hour, and so
are AI clients you allowed there, such as Claude or ChatGPT. **This browser** has no **Sign
out** button here: sign out of it from the user menu in the app, which also signs out the AI
clients you allowed there within the hour. AI clients you allowed in another browser stay signed
in.

If you ticked **Trust this browser for 30 days** there, signing in again within those 30 days
still skips the two-factor code. To end that too,
[sign out of all other browsers](#sign-out-of-all-other-browsers).

### Sign out of all other browsers

Do this when you've lost a laptop or phone, or see a browser you don't recognize.

1. Below the list, select **Sign out of all other browsers**. The button is there only while
   another browser is listed: if there's none, sign in to heavendata in a second browser first.
2. On the next page, select **Sign out of ‹number› other browsers**.

This browser stays signed in, and so do AI clients you allowed in it since you last signed in
here. Everywhere else you're signed out within the hour. So are all your other AI clients, even
one you allowed in this browser before you last signed in here. If you
have two-factor authentication on, your next sign-in with your password, Google or Microsoft
asks for a code in every browser, this one too, even where you ticked **Trust this browser for
30 days**. Another browser where you ticked it less than 30 minutes ago can still skip the code
until those 30 minutes are over.

If someone else may know your password, [change it](#change-your-password) as well. If a lost
device holds a passkey, [remove the passkey](#remove-a-passkey) too.

### When your organization doesn't allow staying signed in

The list then says so and names the organization: **"‹organization›" doesn't allow staying
signed in, so every sign-in from now on ends when you close the browser.** If several of your
organizations don't allow it, it names them together. An organization administrator decides
this — see
[Allow users to stay signed in](/en/organization-settings/user-management.html#allow-users-to-stay-signed-in).

## What signs you out in your other browsers

Some changes sign you out everywhere else, so that someone who signed in with your old
details can't stay signed in. To sign out elsewhere without changing how you sign in, use
[Signed-in browsers](#signed-in-browsers).

| Change | Your other browsers | This browser |
| --- | --- | --- |
| Turn two-factor authentication on or off, remove Google, Microsoft or a passkey, change your password | Signed out within the hour | Not signed out |
| Reset your password with **Forgot your password?** | Signed out within the hour | Signed out too |
| Add Google, Microsoft or a passkey, rename a passkey, create new recovery codes | Not signed out | Not signed out |
| Set a first password | You may be asked to sign in again | Not signed out |

Setting, changing or resetting your password also ends **Trust this browser for 30 days** in
every browser, this one too. So does removing Google, Microsoft or a passkey. If you have
two-factor authentication on, your next sign-in with your password, Google or Microsoft then
asks for the code again. A browser where you ticked it less than 30 minutes ago can still skip
the code until those 30 minutes are over.

If a page open in another browser has unsaved changes, it keeps them and asks you to sign in
again: see
[Sign in again without losing your changes](/en/start/sign-up.html#sign-in-again-without-losing-your-changes).

## Emails about your sign-in

heavendata emails you after each of these changes, so that you notice one you didn't make.

| Email | Sent when |
| --- | --- |
| **Two-factor authentication turned on** | You turned it on. |
| **Two-factor authentication turned off** | You or support turned it off. |
| **Google added to your sign-in** · **Microsoft added to your sign-in** | Google or Microsoft was added, on the Security page or by signing in with it. |
| **Google removed from your sign-in** · **Microsoft removed from your sign-in** | You removed it. |
| **Passkey "‹name›" added** | You added a passkey. |
| **Passkey "‹name›" removed** | You removed a passkey. |
| **Password changed** | Your password was changed or reset. |
| **Recovery code used** | A recovery code was used to sign in. It says how many codes you have left. |

**If you didn't make the change,** reset your password with **Forgot your password?** on the
sign-in page and contact support. Resetting the password leaves your passkeys as they are:
[remove any passkey](#remove-a-passkey) you don't recognize. Each email has a **Reset
password** button when you have a password.
