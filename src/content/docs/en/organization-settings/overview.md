---
title: "Organizations and accounts"
description: "How organizations, accounts, users and user groups fit together in heavendata, and how to see, change or clear an account's company website."
sidebar:
  order: 1
  label: "Organizations & accounts"
---

An **organization** is a heavendata customer. It has **accounts**, each
holding its own product data, and **users**, who work in those accounts as far as their
permissions allow. You manage all of them in
[Organization settings](/en/organization-settings.html).

## Organizations

An organization is the company or person that is billed. It receives the invoices for all
its accounts, and its payment method and tax ID apply to all of them.

## Accounts

An account is one separate set of product data, with its own web address, such as
`https://your-company.heavendata.app`, where its users open it. Add another account to
keep product data apart, for example for a separate brand or for testing.

### See, change or clear an account's company website

An account's **company website** is the website of the company the account is for, such as
`example.com`. It is optional, and tells you which company an account belongs to when your
organization has accounts for several. It isn't the account's web address: changing it
doesn't change where users open the account.

Each account has its own company website. The one you enter when you sign up is kept with
your first account. Every other account has none until you enter it here.

You need to be an organization administrator.

1. [Open Organization settings](/en/organization-settings.html#open-organization-settings)
   and select **Accounts** in the menu bar.
2. Select the account. Under **Account details**, **Company website** shows the website as
   a link that opens in a new tab, or **Not set**.
3. To change it, select **Edit account** under **Administration**. An account that is
   [pending deletion](/en/organization-settings/delete-account-or-organization.html) can't be edited.
4. Enter the website in **Company website (optional)**, or empty the field to clear it.
5. Select **Save**. The page says **Account updated**.

You can type the website with or without `https://`; heavendata keeps it without. If the
page says **Enter a website, such as example.com.**, the text isn't a website address:
enter a domain name with a dot in it, such as `example.com`, without spaces.

## Users

Each user is one person who signs in to heavendata. A user can belong
to more than one organization and work in several accounts with the same sign-in. To add
someone to your organization, see
[Adding users](/en/organization-settings/user-management.html#adding-users).

## User groups

A user group gives the same permissions to several users at once, so that you don't have to
set them for each user separately. You find an organization's user groups in Organization
settings under **Team** > **User groups**.
