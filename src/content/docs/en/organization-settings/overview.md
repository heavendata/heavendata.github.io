---
title: "Organizations and accounts"
description: "How organizations, accounts, users and user groups fit together in heavendata, and how to see, change or clear an account's company website."
sidebar:
  order: 1
  label: "Organizations & accounts"
---

An **organization** is a heavendata customer: the company or person that is billed. It has
**accounts**, which hold its product data, and **users**, who work in those accounts as far
as their [permissions](/en/organization-settings/user-management.html#what-permissions-allow) allow. You
manage all of them in [Organization settings](/en/organization-settings.html).

## Organizations

An organization receives the invoices for all its accounts, and its payment method and tax
ID apply to all of them.

An organization can let another one, such as its agency or reseller, work in its accounts: see
[Give a partner access](/en/organization-settings/give-a-partner-access.html), or
[Work for customers as a partner](/en/organization-settings/work-for-customers.html) if you are
the agency or reseller.

## Accounts

An account is one separate set of product data, with its own web address, such as
`https://your-company.heavendata.app`, where its users open it. Use another account to
keep product data apart, for example for a separate brand or for testing. An organization
administrator adds one in Organization settings, with **New account** under **Accounts**.

## Users

Each user is one person who signs in to heavendata. A user can belong
to more than one organization and work in several accounts with the same sign-in. To add
someone to your organization, see
[Adding users](/en/organization-settings/user-management.html#adding-users).

## User groups

A user group gives the same permissions to several users at once. You find an
organization's user groups in Organization settings under **Team** > **User groups**. To set one
up, see
[Give permissions through a user group](/en/organization-settings/user-management.html#give-permissions-through-a-user-group).

## See, change or clear an account's company website

An account's **company website** is the website of the company the account is for, such as
`example.com`. It is optional, and tells you which company an account belongs to when your
organization has accounts for several. It isn't the account's web address: changing it
doesn't change where users open the account.

The company website you enter when you sign up is kept with your first account. Every other
account has none until you enter it here.

You need to be an organization administrator.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings)
   and select **Accounts** in the menu bar.
2. Select the account. Under **Account details**, **Company website** shows the website as
   a link that opens in a new tab, or **Not set**.
3. To change it, select **Edit account** under **Administration**. An account that is
   [pending deletion](/en/organization-settings/delete-account-or-organization.html) can't be edited.
4. Enter the website in **Company website (optional)**, or empty the field to clear it. You
   can type it with or without `https://`; heavendata keeps it without.
5. Select **Save**. The page says **Account updated**.

If the page says **Enter a website, such as example.com.**, enter a domain name with a dot
in it and no spaces.
