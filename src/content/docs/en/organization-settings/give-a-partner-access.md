---
title: "Give a partner access"
description: "Let an agency, a reseller or another company work in your heavendata accounts: invite it as a partner, set what its users may do, see who controls the access, and remove it."
sidebar:
  order: 3
---

To let another company, such as your agency or reseller, work in your accounts, invite it as
a **partner**. A partner is an organization of its own on heavendata. Once it accepts, every
user of that organization can work in your accounts, with the permissions you set once for the
whole partner. When someone joins the partner's organization they get the same access, and when
someone leaves it they lose it; you have nothing to do. To give access to a single person instead,
[add them as a user](/en/organization-settings/user-management.html#adding-users).

If you are the partner, see
[Work for customers as a partner](/en/organization-settings/work-for-customers.html).

## What you need

To invite, change or remove a partner, you need to be an organization administrator, or have the
permissions **Use administration console**, **Browse users directory** and **Manage users**.

### If the partner's people are your users already

A person who is also a user of your organization has only the permissions of that user, not the
partner's. To have them work in your accounts through the partner instead, open each of them
under **Team** > **Users** and select **Remove from organization**:

- **The administrator you invite**: before you send the invitation, because one of your own users
  can't be invited. They can't open your accounts again until the partner has accepted and you
  have set its permissions.
- **Everyone else**: once the partner is active and has its permissions.

A user you added in one of your verified email domains has **Delete user** instead, which deletes
their heavendata login everywhere. Leave such a user as they are, and invite another administrator
of the partner.

## Invite a partner

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings).
2. In the menu bar, select **Team** > **Partners**, then **New partner**.
3. Enter the **Email address** of an organization administrator of the partner. Only this
   person can accept the invitation, and only for an organization they administer.
4. Add a **Message (optional)**. The invitation email quotes it.
5. Leave **Organization administrator** off to choose the partner's permissions after it
   accepts. Turn it on to give the partner's users all permissions on all your accounts and
   in Organization settings from the start.
6. Select **Invite partner**.

The partner is now on the **Partners** list under the invited email address, with the status
**Invited**. Once it accepts, the list shows the organization's name and the status
**Active**.

The invitation expires after 60 days and then leaves the list within a day. A declined one
leaves it at once.

To take back an invitation nobody has accepted yet, open the **⋯** menu of its row, select
**Withdraw invitation** and confirm. The link in the email stops working.

| The page says | What to do |
| --- | --- |
| **Couldn't invite the partner. You can't invite your own organization. Enter the email address of a user of another organization.** | The address belongs to one of your own users. Enter the address of an administrator of the partner who isn't a user of your organization. If they all are, [remove one as a user](#if-the-partners-people-are-your-users-already) first, then invite them. |
| **Couldn't invite the partner. ‹email› already has an invitation from you. Withdraw it first to send a new one.** | Withdraw the earlier invitation on the **Partners** list, then invite again. |

## Set what the partner may do

A partner you invited without **Organization administrator** can do nothing at first: the list
shows **No permissions yet** under its name. Set its permissions once it has accepted:

1. Select **Team** > **Partners**, then the partner.
2. Under **Account**, set each permission the partner's users need to **Allow**. Each of your
   accounts has its own section. To open an account at all, they need **Start application** on
   it.
3. To let them into your Organization settings too, set **Use administration console** to
   **Allow** under **Organization**, and the other permissions they need there.
4. Select **Save**.

A permission left at **Not set**, or set to **Deny**, isn't given. What the channel and data
source permissions allow is listed in
[Permissions for channels and data sources](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources).

To give the partner all permissions instead, turn on **Organization administrator** on the same
page and select **Save**. That deletes the permissions you set one
by one, so if you turn it off again later, set them anew.

A permission you take away stops working for the partner's users within 3 minutes, even while
they are signed in.

## What the partner's people can and can't do

- **They aren't users of your organization.** They aren't listed under **Team** > **Users**,
  and you can't put them in a user group. In Organization settings you see the partner, not a
  list of its people. You do find by name those who may view your channels or data sources when
  you choose who gets [failure notifications](/en/troubleshooting/failure-notifications.html).
- **They can't manage your partners.** Only your own users can invite, change or remove one,
  whatever permissions the partner has.
- **They can't pass the access on.** The partner's own partners get no access to your
  accounts.
- **Your sign-in rules apply to them.** If you
  [require two-factor authentication](/en/organization-settings/user-management.html#require-two-factor-authentication)
  or [don't allow users to stay signed in](/en/organization-settings/user-management.html#allow-users-to-stay-signed-in),
  that holds for the partner's users as for your own.

## Who controls the access

**Control** on the **Partners** list says who sets the partner's permissions:

| Control | What it means for you |
| --- | --- |
| **Customer-controlled** | You set the partner's permissions and can remove it. Every partner you invite is customer-controlled. |
| **Partner-controlled** | The partner always has all permissions, including deleting your organization. You can't change them or remove the partner. This can be the case when the partner created your organization for you. |

To set the permissions of a partner-controlled partner yourself, ask it to
[hand over control](/en/organization-settings/work-for-customers.html#hand-over-control). It
then keeps all permissions until you change them.

## Remove a partner

Remove a partner when you no longer work with it. You can do this for a customer-controlled
partner.

1. Select **Team** > **Partners**, then the partner.
2. Open the **⋯** menu at the top right and select **Remove partner**.
3. Select **Remove partner** again to confirm.

Within 3 minutes the partner's users can no longer open your accounts. The permissions you
set are deleted. To work with the partner again, invite it again.

**API clients keep working.** A partner that was an organization administrator, or was
partner-controlled before, could create [API clients](/en/api/api-clients.html) and copy their
secrets. As an organization administrator, open **Settings** > **API clients** in each
account, delete the ones you no longer need, and
[regenerate the secret](/en/api/api-clients.html#regenerate-the-secret) of the others.
