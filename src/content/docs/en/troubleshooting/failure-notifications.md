---
title: "Failure notifications"
description: "Choose who gets an email when a run of a channel or data source fails, and see when heavendata disables one whose runs have failed for 7 days."
sidebar:
  order: 2
---
**Settings → Failure notifications** is where you choose who gets an email when a
[run](/en/troubleshooting/background-jobs.html) of a channel or data source fails. The people you choose are the
**recipients**. There is one list for each account, and it covers all of the account's channels and data
sources. Until someone adds a recipient, nobody gets a failure notification about a failed run.

You also get an email if heavendata
[disables a channel or data source](#when-a-channel-or-data-source-is-disabled) because its runs failed for 7 days.

## Choose who gets the emails

You need the **Edit channels** or the **Edit data sources**
[permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources). Without
either, **Failure notifications** isn't in the sidebar.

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

**You get one email when a channel or data source starts failing, not one for every failed run.** All emails are in
English, with times in UTC.

| Email | Sent when | Sent again |
| --- | --- | --- |
| *Run of channel "‹name›" failed* | A run fails, and the run before it didn't, or there was none | After a run has ended without failing, at the next failed run |
| *Run of channel "‹name›" completed with warnings* — only if you chose it | A run ends as **Completed** with a warning or an error in its steps, and the last run before it that wasn't **Skipped** had none or failed, or there was none | After a run has completed without any, or has failed, at the next run with warnings |
| *Channel "‹name›" disabled* | heavendata [disables the channel](#when-a-channel-or-data-source-is-disabled) | Each time heavendata disables it |

For a data source, the emails say *data source* instead of *channel*.

- **Saving starts again from zero.** If you save a channel or data source while it is failing and its next run fails
  too, you get another email. The same goes for one whose runs complete with warnings.
- **Only enabled channels and data sources count.** A disabled one that you run by hand sends no email.
- **A Skipped run counts as not failing** when its files were unchanged or missing. A run that was skipped because a
  newer one replaced it usually doesn't count at all. For emails about warnings, no Skipped run counts.

### What the emails say

| Email | What it tells you | Its button |
| --- | --- | --- |
| **Failed** | When the run failed, why — in the words of the step that failed, if a step gives the reason — and the date and time from which another failed run disables the channel or data source | **View run details** opens the run |
| **Completed with warnings** | When the run completed. The warnings themselves are in the run's steps | **View run details** opens the run |
| **Disabled** | When it was disabled, and that you can still run it by hand | **Edit** opens the channel or data source, where you can enable it again |

What to do about the reason a run gives is in
[Reading a run](/en/troubleshooting/background-jobs.html#reading-a-run).

This is separate from **Notify me**, which emails one address about one run you are watching.

## When a channel or data source is disabled

**heavendata disables a channel or data source when its runs have all failed for 7 days.** This happens in every
account, also in one without recipients, and also to a channel or data source that has never worked.

The 7 days are counted from the start of the first failed run. The first run that starts 7 days or more after it and
fails too disables the channel or data source. So it takes at least two failed runs, 7 days apart: one that fails once and then
doesn't run stays enabled.

| Disabled means | |
| --- | --- |
| **Its schedule** | Doesn't run it any more |
| **Files uploaded to an FTP push data source** | Are kept, but [not imported](/en/import/ftp-pull.html#when-the-data-source-is-disabled) |
| **Running it by hand** | Still works |

The recipients get an email, and for a channel so do the users who saved changes to it, if they can still view
channels.

**To run it on its own again:**

1. Open its [run history](/en/troubleshooting/background-jobs.html#finding-a-run) and read why the last run failed.
2. Fix the cause, and run it by hand to check.
3. Turn **Enabled** back on. The 7 days are then counted from the first run that fails after that save.

**Saving a failing channel or data source also starts the 7 days again**, for example when you enter a new password.
For a channel, only a save that changes something counts.
