---
title: "Work for customers as a partner"
description: "Accept a customer's partner invitation, open your customers' accounts, create an organization for a customer, hand over control of it, cancel its deletion, and end your access."
sidebar:
  order: 4
---

As an agency, a reseller or a freelancer, you can work in your customers' heavendata accounts
as their **partner**. A **customer** is another organization that has given yours access. Every
user of your organization can then work in the customer's accounts, with the permissions your
organization has there, and signs in as usual.

You become a partner in one of two ways: you
[accept a customer's invitation](#accept-a-partner-invitation), or you
[create the customer's organization](#create-an-organization-for-a-customer) yourself.

If you are the customer, see
[Give a partner access](/en/organization-settings/give-a-partner-access.html).

## Accept a partner invitation

You need to be an organization administrator of your organization, and the invitation must have
been sent to the email address you sign in with. No colleague can accept it for you.

- **New to heavendata?** [Sign up](/en/start/sign-up.html) first, with the email address the
  invitation was sent to. That creates your organization, with you as its administrator.
- **You have a heavendata login but no organization of your own?** Open your profile, with the
  logo at the top left of Organization settings, and create one with **New organization**.

1. In the email **‹name› invites your organization to work in ‹customer›**, select **View
   invitation** and sign in.
2. If you administer several organizations, choose the one that becomes the partner under
   **Organization**. All its users get access.
3. Select **Accept**, or **Decline** if you don't want the access.

The **Customers** page of your organization opens and lists the new customer. Your users have the
permissions the customer chose in the invitation. If an account doesn't open, ask the customer for
the permission **Open the account** on it.

If you can't accept, the page says why:

| The page says | What to do |
| --- | --- |
| **This invitation was sent to another email address, so you can't accept it.** … | Select **Sign out**, select **View invitation** in the email again and sign in with the address the email was sent to. Or ask the customer to invite the address you use. |
| **Only an organization administrator can accept a partner invitation for their organization.** … | The customer has to invite an administrator of your organization: tell them whom. If you are an administrator and still see this, your organization is this customer's partner already: look for the customer on the [**Customers** page](#see-your-organizations-customers). |
| **This invitation has expired.** … | An invitation can be accepted for 60 days. Ask the customer for a new one. |
| **This invitation can no longer be used.** … | It was accepted, declined or withdrawn already, it expired, or the link is incomplete. If you accepted it, you find the customer in the [user menu](#open-a-customers-account). Otherwise ask the customer for a new one. |

## Open a customer's account

Every user of your organization finds the customers in the user menu, the person icon at the top
right of the header. Under **Customers**, after your own organizations:

- with up to five customers, the menu lists each of them; select the customer, or one of its
  accounts, to open it
- with more than five, it has one link, such as **All 12 customers**, which opens the list on
  your profile. With more than 20 customers, the list has a search.

**Through ‹organization›** under a customer names the organization of yours that is its partner.
A customer whose organization you are also a user of is listed with your own organizations
instead, and there you have the permissions of that user.

Which accounts you can open, and what you can do in them, depends on the permissions the customer
set. If they let you into its Organization settings, the menu has **Organization settings**
beside the customer, and the list on your profile has **Manage**.

An AI client or another program that you sign in to with your heavendata user can work in
your customers' accounts too, as far as the same permissions allow.

**You may be asked for two-factor authentication.** A customer's sign-in rules apply to you as
well. If one of your customers
[requires two-factor authentication](/en/organization-settings/user-management.html#require-two-factor-authentication),
and you don't have it on, you're signed out within the hour and asked to turn it on when you
next sign in. This doesn't apply while you sign in with a
[passkey](/en/organization-settings/sign-in-security.html#passkeys).

## See your organization's customers

The **Customers** page lists every customer of your organization, and is where you create one,
hand over control and end access. Only organization administrators see it.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings) for
   your own organization.
2. In the menu bar, select **Customers**.

Each row shows the customer's accounts, which open when you select them, and its **Control**:

| Control | What it means for you |
| --- | --- |
| **Customer-controlled** | The customer sets your permissions and can remove you. |
| **Partner-controlled** | You have all permissions. The customer can't restrict or remove your access until you [hand over control](#hand-over-control). |

If your permissions let you, **Open Organization settings** in the **⋯** menu of a row takes you
to the customer's.

## Create an organization for a customer

If a customer isn't on heavendata yet, set it up yourself. You need to be an organization
administrator.

1. On the **Customers** page, select **New customer**.
2. Enter the **Organization name**, usually the customer's company name.
3. Enter the **Account name** of its first account, or keep **Production**, and the
   **Web address** its users will open it at.
4. Under **Control**, choose who controls your access:
   - **Customer-controlled**: you start with all permissions, but the customer's own
     administrators, once it has some, can change them or remove you.
   - **Partner-controlled**: you keep all permissions until you hand control over.
5. Select **Create**.

Your users can work in the new account at once. The customer has no users of its own yet, and
you aren't one either: you work there as its partner.

### Bring in the customer's own people

1. On the **Customers** page, open the **⋯** menu of the customer and select **Open Organization
   settings**.
2. [Add a user](/en/organization-settings/user-management.html#adding-users) as you would in
   your own organization. Choose **Organization administrator** under **Permissions** for at least one
   of them. A user with **Limited permissions** starts with only what you tick.
3. Wait until that person has accepted the invitation. Only then does the customer have an
   organization administrator of its own.

## Hand over control

Handing over control makes a partner-controlled customer customer-controlled. You keep all
permissions at first, but from then on the customer can change them and remove you. **You can't
take control back.**

The customer needs an
[organization administrator of its own](#bring-in-the-customers-own-people) first.

1. On the **Customers** page, open the **⋯** menu of the customer and select **Hand over
   control**.
2. Select **Hand over control** again to confirm.

## End your access

The customer needs an
[organization administrator of its own](#bring-in-the-customers-own-people) first.

1. On the **Customers** page, open the **⋯** menu of the customer and select **End access**.
2. Select **End access** again to confirm.

Within 3 minutes your users can no longer open the customer's accounts. The customer keeps its
organization and all its data. To work for it again, you need a new invitation from it.

## Cancel a customer's deletion

While a customer is
[pending deletion](/en/organization-settings/delete-account-or-organization.html#while-it-is-pending-deletion),
nobody can open its accounts, and the user menu leaves the customer out. If the customer is
**Partner-controlled**, the organization administrators of your organization can cancel the
deletion [until its date and time](/en/organization-settings/delete-account-or-organization.html#cancel-the-deletion),
and find the customer on their profile:

1. Open your profile, with the logo at the top left of Organization settings.
2. Under **Customers**, find the customer. It has the label **Pending deletion** where its accounts
   would be. Select **Manage**.
3. The customer's **Dashboard** opens and says when its data is permanently deleted. **Cancel
   deletion** in one of the
   [emails about the deletion](/en/organization-settings/delete-account-or-organization.html#emails-about-the-deletion)
   leads there too. Under
   **Administration**, select **Cancel deletion**.

The page says **Deletion canceled**, and within 3 minutes your users can work again in the accounts
that were deleted with the organization.

If only an account of a **Partner-controlled** customer was deleted, not its organization, the
customer stays on your profile as before. To cancel the deletion, an organization administrator of
your organization opens the customer's Organization settings, selects **Accounts**, then the
account, and selects **Cancel deletion**.

If the customer is **Customer-controlled**, your organization can't cancel a deletion, even when one
of your users deleted the account or organization. Ask the customer to
[cancel it](/en/organization-settings/delete-account-or-organization.html#cancel-the-deletion).

## "… has no organization administrator of its own"

heavendata says this instead of asking you to confirm **Hand over control** or **End access** when
nobody could manage the customer without you. [Bring in one of the customer's own people](#bring-in-the-customers-own-people) as an
organization administrator, then try again.

Deleting your own organization is refused too, while it is such a customer's only partner: see
[If your organization is a customer's only partner](/en/organization-settings/delete-account-or-organization.html#if-your-organization-is-a-customers-only-partner).
