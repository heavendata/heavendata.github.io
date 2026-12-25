---
title: "Delete an account or an organization"
description: "Delete an account or a whole organization in Organization settings, what happens during the 30 days it is pending deletion, how to cancel the deletion, and the emails everyone with access receives."
sidebar:
  order: 6
---

You delete an account, or a whole organization with all its accounts, in
[Organization settings](/en/organization-settings.html). Nothing is deleted at once: for
30 days the account or organization is **pending deletion**, and the deletion can be
canceled. After those 30 days its data is permanently deleted, and the deletion can no
longer be canceled, by you or by support.

## Before you delete: export your data

Once you delete, nobody can open the account, so export the data you want to keep first.
There is no single export of a whole account. Export your products from the product list —
see [Exporting products](/en/products/product-list.html#exporting-products) — and select
**Include asset files** on the **Assets** tab to get your asset files with them.

## Account or organization — what differs

A user of the organization who may delete an account or the organization may also cancel its
deletion. A partner's users can delete them too, as far as the
[partner's permissions](/en/organization-settings/give-a-partner-access.html) allow, but only the
administrators of a partner that controls the organization
[can cancel](/en/organization-settings/work-for-customers.html#cancel-a-customers-deletion).

| | Delete an account | Delete an organization |
| --- | --- | --- |
| Covers | One account and its product data | The organization and every one of its accounts, with its users' access, user groups and billing details |
| Who may | A user who may manage accounts and that account's settings | An administrator of the organization |
| Where | **Accounts**, then the account | **Dashboard** |
| You confirm by | Selecting **Delete account** again | Typing the organization's name |
| Who can still open it in Organization settings while pending | Everyone who can open **Accounts** | The organization's administrators, and those of a partner that controls it |

## Delete an account

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings)
   and select **Accounts** in the menu bar.
2. Select the account.
3. Under **Administration**, in **Delete account**, select **Delete account**.
4. The confirmation **Delete this account?** says that nobody can use the account from now
   on and gives the date and time, in UTC, its data is permanently deleted. Select
   **Delete account**.

The page says **Account pending deletion**. The account's status is now **Pending
deletion**, in the **Accounts** list and on its page.

## Delete an organization

You can't delete your organization while it is the only partner of a customer that has no
organization administrator of its own: see
[If your organization is a customer's only partner](#if-your-organization-is-a-customers-only-partner).

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings)
   for the organization and select **Dashboard** in the menu bar.
2. Under **Administration**, select **Delete organization**.
3. The page **Delete organization "‹name›"?** lists what is deleted and gives the date and
   time, in UTC. Under **Organization name**, type the organization's name exactly as shown.
4. Select **Delete organization**.

The page says **Organization pending deletion** and takes you to your profile.

### If your organization is a customer's only partner

If your organization works for customers
[as their partner](/en/organization-settings/work-for-customers.html), you can't delete it while
it is the only partner of a customer that has no organization administrator of its own. A customer
that is pending deletion doesn't stop you. Another partner that is pending deletion doesn't count,
so you are still the customer's only partner.

If you try, nothing is deleted, and the message names the customer: **Couldn't delete the
organization. This organization is the only partner of "‹customer›", which has no organization
administrator of its own. Invite one as a user of "‹customer›" first, so someone can manage it.**
If this applies to several customers, the message names up to three of them and says how many more
there are.

1. For each of these customers, [bring in one of its own
   people](/en/organization-settings/work-for-customers.html#bring-in-the-customers-own-people)
   as an organization administrator. An invited user counts only once they have accepted the
   invitation and **Organization administrator** is on for them.
2. Delete your organization again.

## While it is pending deletion

From the moment you delete, until the deletion is canceled, this applies to the account, or
to every account of a deleted organization:

- Nobody can open or use the account in heavendata, in the apps or through the API.
- No import or export runs, and nothing is delivered to your channels.
- Feeds, links to your files, FTP credentials, the asset inbox and the brand portal stop
  working, as for an account that doesn't exist.
- All data is kept, and the account keeps its web address, so nobody else can take it.
- The account can't be edited and its plan can't be changed.

A user of the organization who opens the account's address sees **"‹name›" is pending
deletion**, with the date and time, in UTC, its data is permanently deleted and who can
cancel the deletion. For whoever may cancel it, **Open Organization settings** on that page
leads straight to where they do. Anyone else sees **Access denied**.

## Cancel the deletion

You can cancel a deletion until the date and time shown, which is in UTC.

The app doesn't open an account pending deletion, so its user menu can't take you to
Organization settings from there. Open the account's address instead and select **Open
Organization settings**, or select **Cancel deletion** in one of the first two
[emails](#emails-about-the-deletion). For a deleted organization, the address of any of its
accounts works.

**An account:** in Organization settings, select **Accounts**, then the account, and select
**Cancel deletion**. The page says **Deletion canceled**, and the account works again as
before.

**An organization:** an administrator
[opens Organization settings](/en/organization-settings.html#open-organization-settings)
for the organization, selects **Dashboard** and, under **Administration**, **Cancel
deletion**. This brings back every account that was deleted with the organization. An account that was deleted on its
own before stays pending deletion, with its own date.

An administrator of a partner that controls the organization finds it on their profile instead: see
[Cancel a customer's deletion](/en/organization-settings/work-for-customers.html#cancel-a-customers-deletion).

If an account was deleted together with its organization, you can't cancel its deletion on
its own: the page says **The organization is pending deletion too.** Cancel the organization's
deletion first.

## Emails about the deletion

Everyone who had access when it was deleted receives these emails: the organization's
administrators, and every user with a permission on a deleted account, directly or
through a user group. The emails are in English. For an organization, each email names its
accounts: up to three, then how many more there are.

| Email | When, and what is in it |
| --- | --- |
| **Account "‹name›" pending deletion** · **Organization "‹name›" pending deletion** | Right after the deletion. It names who deleted it and when its data is permanently deleted, and has a **Cancel deletion** button for those who can cancel. |
| **Account "‹name›" is permanently deleted on ‹date and time›** · **Organization "‹name›" is permanently deleted on ‹date and time›** | On the last working day (Monday to Friday) before that date, so you have at least that day to cancel. For a Saturday, Sunday or Monday, that is the Friday before. Public holidays count as working days. It has the same button. |
| **Account "‹name›" permanently deleted** · **Organization "‹name›" permanently deleted** | Once the data is permanently deleted. It gives the date. |

The first two emails give the time in UTC, for example `28 November 2026 at 23:00 UTC`.

Canceling the deletion stops the emails still to come.
