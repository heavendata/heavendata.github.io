---
title: "Failure notifications"
description: "Choose who gets an email when a run of a channel or data source fails, and see when heavendata disables one whose runs have failed for 7 days."
sidebar:
  order: 2
---
**Settings → Failure notifications** is where you choose who gets an email when a
[run](/en/troubleshooting/background-jobs.html) of a channel or data source fails. The users you choose are the
**recipients**. There is one list for each account, and it covers all of the account's channels and data
sources. Until someone adds a recipient, no failure notification is sent about a failed run.

The recipients also get an email when heavendata
[disables a channel or data source](#when-a-channel-or-data-source-is-disabled) because its runs failed for 7 days.
For a channel, so do the users who saved changes to it, if they can still view channels.

This is separate from **Notify me**, which emails one address about one run you are watching.

## Choose who gets the emails

You need the **Edit channels** or the **Edit data sources**
[permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources), or to be an
organization administrator. Otherwise **Failure notifications** isn't in the sidebar.

1. Open **Settings → Failure notifications**.
2. Under **Users to notify**, choose one or more users. Type a name or an email address to search.
3. Under **Runs to notify about**, choose **Failed runs only** or
   **Failed runs and runs that completed with warnings**.
4. Select **Save**.

You choose users, not email addresses. Each email goes to the address the user has at that moment, so a changed
address needs no change here.

### Who can be chosen

The list offers the users who can view channels or data sources in the account: those with **Start application** and
the **View channels** or **View data sources** permission, and organization administrators. An email about a channel
goes only to recipients who can view channels, and one about a data source only to those who can view data sources.

**A recipient who loses access stops getting the emails.** That is a user who can no longer view channels or data
sources, or who was removed from your organization. They stay in **Users to notify**, marked **No access**, until
someone removes them. If they get access again before that, the emails start again too. A user who was deleted is no
longer shown there.

## When an email is sent

**You get one email when a channel or data source starts failing, not one for every failed run.** The next one comes
only after a run has ended without failing, or after a save, and a later run fails again.

| Email | Sent when |
| --- | --- |
| *Run of channel "‹name›" failed* | A run fails, and the run before it didn't, or there was none |
| *Run of channel "‹name›" completed with warnings* — only if you chose it | A run is **Completed** with a warning or an error in its steps, and the last run before it that wasn't skipped had none, or failed, or there was none |
| *Channel "‹name›" disabled* | heavendata [disables the channel](#when-a-channel-or-data-source-is-disabled) |

For a data source, the emails say *data source* instead of *channel*. All emails are in English, with times in UTC.

- **Saving starts again from zero.** If you save a channel or data source while its runs are failing, or completing
  with warnings, and the next run does the same, you get another email. For a channel, only a save that changes
  something counts.
- **Only enabled channels and data sources count.** A disabled one that you run by hand sends no email.
- **Skipped runs:** a run skipped because its files were unchanged or missing counts as a run that didn't fail, so
  the next failed run sends an email again. A run that a newer one replaced is usually ignored. Emails about warnings
  ignore every **Skipped** run.

### What the emails say

| Email | What it tells you | Its button |
| --- | --- | --- |
| **Failed** | When the run failed, why — in the words of the step that failed, if a step gives the reason — and the date and time from which another failed run disables the channel or data source | **View run details** opens the run |
| **Completed with warnings** | When the run completed. The warnings themselves are in the run's steps | **View run details** opens the run |
| **Disabled** | When it was disabled, and that you can still run it by hand | **Edit** opens the channel or data source, where you can enable it again |

If the reason is that a server couldn't be reached, see
[When a run can't reach a server](/en/troubleshooting/background-jobs.html#when-a-run-cant-reach-a-server). For any
other, start with [Reading a run](/en/troubleshooting/background-jobs.html#reading-a-run).

## When a channel or data source is disabled

**heavendata disables a channel or data source when its runs have all failed for 7 days.** This happens in every
account, also in one without recipients, and also to a channel or data source that has never worked.

The 7 days are counted from the start of the first failed run. The first run that starts 7 days or more after it and
fails too disables the channel or data source. One that fails once and then doesn't run stays enabled.

| What | While it is disabled |
| --- | --- |
| **Its schedule** | Doesn't run it |
| **Files uploaded to an FTP push data source** | Are kept, but [not imported](/en/import/ftp-pull.html#when-the-data-source-is-disabled) |
| **Running it by hand** | Still works |

**To let it run on its own again:**

1. Open its [run history](/en/troubleshooting/background-jobs.html#finding-a-run) and read why the last run failed.
2. Fix the cause, and run it by hand to check.
3. Turn **Enabled** back on in the list of channels or data sources, or in the editor and select **Save** there.

Any such save, or one that enters a new password for example, starts the 7 days again: they are then counted from the
first run that fails after it.
