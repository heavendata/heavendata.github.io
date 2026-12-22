---
title: "Security for your sign-in"
description: "Turn on two-factor authentication, sign in with a passkey, add or remove Google and Microsoft, set or reset your password, and what signs you out elsewhere."
sidebar:
  order: 3
---

Your **Security** page at `https://www.heavendata.app/security` is where you manage how
you sign in to heavendata: your password, your Google and Microsoft sign-ins, your
passkeys, and two-factor authentication with an authenticator app. Each user manages their
own.

## Open your Security page

In the app, open the user menu — the person icon at the top right of the header — and
select **Security**, below **Edit profile**. You can also go to
`https://www.heavendata.app/security`: if you aren't signed in, heavendata asks you to sign
in first and then opens the page.

The page is titled **Security**. It has a section for each way to sign in — **Password**,
**Google and Microsoft** and **Passkeys** — one for **Two-factor authentication**, and
**Signed-in browsers**, which lists where you're signed in. **Back to heavendata** at the
top takes you back to the page you came from, or to your profile if you entered the
address.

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
authenticator app shows. Tick **Trust this browser for 30 days** to skip the code in this
browser for 30 days.

If your phone is out of reach, select **Use a recovery code instead** and enter one of your
recovery codes. Each code works once.

**Lost your phone and your recovery codes?** Contact support to turn off two-factor
authentication.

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

Your recovery codes stop working. While an organization you belong to requires two-factor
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

### Set a password

If you signed up with Google or Microsoft, you have no password. To sign in with your email
address too:

1. On your Security page, under **Password**, select **Set password**.
2. Enter a password of at least 6 characters and select **Set password**.

The page then says **Password set**. Once you have a password, you can change it, but not
remove it.

### Change your password

On your Security page, select **Change password**. Enter your **Current password**, then a
**New password** of at least 6 characters with at least one uppercase letter, and the same
again under **Repeat new password**. Select **Change password**.

### Forgot your password?

1. On the sign-in page, select **Forgot your password?**.
2. Enter your email address and select **Send email**.
3. Open the email **Reset password** and follow its link.
4. Enter your new password under **New password** and again under **Confirm password**,
   and select **Save new password**.
5. The page says **Password changed**. Select **Sign in** to sign in with the new password.

If no email arrives within a few minutes, check the address and your spam folder.

## What signs you out in your other browsers

Some changes sign you out everywhere else, so that someone who signed in with your old
details can't stay signed in. The browser you made the change in stays signed in, except
after a password reset.

| Change | Your other browsers | This browser |
| --- | --- | --- |
| Turn two-factor authentication on or off, remove Google, Microsoft or a passkey, change your password | Signed out within the hour | Not signed out |
| Reset your password with **Forgot your password?** | Signed out within the hour | Signed out too |
| Add Google, Microsoft or a passkey, rename a passkey, create new recovery codes | Not signed out | Not signed out |
| Set a first password | You may be asked to sign in again | Not signed out |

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
