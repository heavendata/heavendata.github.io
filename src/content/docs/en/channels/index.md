---
title: "Channels & feeds"
description: "Get product data out, in the shape the receiving system demands."
sidebar:
  order: 0
  label: "Overview"
---

A **channel** takes records, such as a selection of your products, formats them, and delivers them
somewhere — a feed URL, a file server, or an inbox.

## What a feed can contain

A channel has one or more feeds, and each feed reads one kind of record. You choose it with
**New feed** under **Feeds**:

| New feed | One record for each |
|---|---|
| **Product data** | Product variant, or product without product variants — see [Custom product feeds](/en/channels/setup-custom-product-feed.html) |
| **Custom entity ‹name›** | [Record of the custom entity](/en/concepts/custom-entities.html) |
| **Attributes**, **Attribute sections**, **Languages**, **Image variants**, **Categories**, **Price lists** or **Product variant prices** | Attribute, attribute section, language, image variant, category, price list or published price. The fields are listed in [Export settings and prices](/en/channels/settings-and-prices.html) |

## Choosing the format

Formatting is one choice with two branches. Use a **standard format** (CSV,
Excel, JSON and others) when the receiving system will take a table, and shape
each field with the field processing pipeline. Use a
[**custom template**](/en/channels/templates.html) when the output has to match an exact
document structure the other side specified.

For an [Option list](/en/concepts/option-lists.html) attribute, a feed in a standard format writes codes, labels, both, or one yes/no column per option: you choose it [for the feed](/en/channels/setup-custom-product-feed.html#option-lists-in-a-feed). A custom template reads the [codes](/en/channels/templates/data.html#option-lists).

A [Country list](/en/concepts/country-lists.html) attribute works the same way, with countries' names in place of labels: see [Country lists in a feed](/en/channels/setup-custom-product-feed.html#country-lists-in-a-feed), and [Country lists](/en/channels/templates/data.html#country-lists) for templates.

## Saving a channel before Publishing is complete

A channel that publishes by **File transfer** or **Email** can be saved before its
**Publishing** step is complete. Until the step has what the channel needs to deliver,
the channel is saved disabled: it does not run on its schedule, and it can be neither
enabled nor run by hand.

| Publishing | The channel can be enabled once it has |
|---|---|
| **File transfer** | a host name, and for SFTP a username |
| **Email** | a **Subject**, and at least one address under **Recipients**, one address per line. Addresses typed on one line, separated by commas, semicolons or spaces, keep the channel disabled. |

## When a feed was last fetched

**A channel's Dashboard shows when another system last fetched each feed**, so you can check
that the receiving system still reads it. It is a line under the feed's URL, shown only on a
channel that publishes by **HTTP pull**.

| The line says | What it means |
|---|---|
| *Last fetched 9 hours ago* | The last fetch of the feed's file. Point at the line for the date and time. |
| *No fetch recorded since ‹date›* | No fetch is recorded since that date; an earlier one isn't known. Recording began on November 19, 2026, and a fetch is kept for 90 days. |

| Request to the feed's URL | Counts as a fetch? |
|---|---|
| A complete download of the file, or of a part of it | Yes |
| A request answered with `304 Not Modified`, because the system already has the current file | Yes |
| A download that was broken off | No |
| A `HEAD` request, which asks only for the file's headers | No |
| A refused request, for example with a wrong password | No |

**Every reader counts, you included.** Opening the feed's URL yourself moves the time, and so does
a second system that reads the same feed. The dashboard doesn't show who fetched it.

Fetches are recorded per file name. If you rename a feed's file, the line starts again without a
fetch. A feed with a date placeholder in its file name, such as `products_{yyyyMMdd}.csv`, shows the last fetch
of the file that its latest run wrote.

## Duplicate a channel

**Duplicate opens a copy of the channel in the channel editor. The copy is created when you choose
Create,** and the original doesn't change. You need the
[**Edit channels** permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources).

| Setting | In the copy |
|---|---|
| **Name** | The original's name followed by *copy*, for example *Winter catalog copy* |
| **Enabled** | Off |
| **Password** or **Access key** under **Publishing** | Empty. Enter it before you enable the copy. Only an **HTTP pull** copy that signs in with a username and password can't be enabled without it. With an access key, **File transfer** or **FTP server**, the copy can be enabled, and nothing warns you that the key or password is missing. |
| **Username** of a channel that publishes by **FTP server** | Empty. The copy can't be created without one, and it can't be a username that is already in use. |
| **Feed URL** of a channel that publishes by **HTTP pull** | New. Systems that fetch the original's feed keep fetching the original. |
| Everything else, such as feeds, filters, templates, the schedule and recipients | The same as the original's |

**A copy that publishes by File transfer or Email delivers to the same place as the original,** under the
same file names. If it should deliver somewhere else, change the **Host name**, **Path** or
**Recipients** under **Publishing** before you run or enable it.

1. In the **Channels** list, open the channel's menu and choose **Duplicate**.
2. Under **Publishing**, enter what the copy leaves empty, and change anything else that should
   differ.
3. Choose **Create**. You return to the **Channels** list, with the copy in it.
4. To run the copy on its schedule, turn on **Enabled** in its row.

## Copy a channel to another account

**Download saves a channel's settings as a file, and Import creates a new channel from that file,**
in the same account or in another one. To copy a channel within one account,
[**Duplicate**](#duplicate-a-channel) is quicker, because it needs no file.

**A channel that publishes by File transfer or Email delivers to the same place as the original,**
under the same file names. If it should deliver somewhere else, change that in step 5, before you run
or enable the channel.

1. In the **Channels** list, open the channel's menu and choose **Download**. Your browser saves the
   file `channels.json`.
2. Open the other account, and go to **Channels**.
3. Choose **Import** in the **More actions** menu (⋯) at the top.
4. Choose **Upload files**, select the file, and choose **Import**. You can add several files and
   import them together.
5. Open the new channel with **Edit** in its menu. Under **Publishing**, enter the password or access
   key, and change the **Host name**, **Path** or **Recipients** if the channel should deliver
   somewhere else. Then check [what the channel refers to](#what-the-other-account-needs).
6. Choose **Save**, then turn on **Enabled** in the channel's row.

To download a channel, you need the
[**View channels** permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources).
To import one, you need **View channels** and **Edit channels** in the account you import into.

**The file contains no password and no access key.** It does contain everything else in the
channel, such as host names, usernames, email recipients and templates, so share it only with people
who may see those.

**Export** in the same **More actions** menu does something else: it saves the list of channels as a
CSV file, which can't be imported.

### What the imported channel has

**An imported channel is set up like a [duplicate](#duplicate-a-channel):** its name ends in *copy*, it is
disabled, its password or access key is empty, and an **HTTP pull** channel has a new feed URL.
Feeds, filters, templates, the schedule and the email recipients are the same as the original's.

The one difference is the username of a channel that publishes by **FTP server**. It stays the same, so
the import is refused while the original uses it: see
[Import a channel that publishes by FTP server](#import-a-channel-that-publishes-by-ftp-server).

### What the other account needs

**An import can succeed although the other account lacks something the channel refers to.** No message
says so, and the channel's runs can complete with missing or wrong data. Check these before you enable
the channel:

| The channel uses | In an account that doesn't have it | What to do |
|---|---|---|
| An attribute in **Mapping** | The column is empty. | Create the attribute with the same code, or map another one. |
| One language of a translatable attribute in **Mapping**, such as *Description (de-DE)* | The column is empty if the account doesn't have that language. | Add the [language](/en/concepts/languages.html) with the same code, or map the attribute in another language. |
| An attribute in a filter | The condition is ignored, so a feed with no other condition contains every product. | Create the attribute with the same code, or change the filter. |
| A category, product type or tag in a filter | The condition finds no products, even if the other account has a category, product type or tag with the same name. A condition that excludes a product type or tag, such as **Includes none of**, excludes nothing. | Choose the value again in the filter. |
| A custom entity as a feed | The file has no records. | Create the custom entity with the same key. |
| An image variant in **Mapping** | The column holds image URLs that answer `404 Not Found`. | Create the [image variant](/en/assets/asset-variants.html) with the same key, or choose another one. |

A channel with an **If/then/else** node that uses an attribute the other account doesn't have, or has with
another type, may not be imported at all: see [If an import fails](#if-an-import-fails).

### Import a channel that publishes by FTP server

**A username for the heavendata FTP server can be used only once across all heavendata accounts.** While
the original channel exists, importing its file is refused, in the same account and in any other:
*Its username for the heavendata FTP server is already in use.*

To import the channel under another username:

1. In the original's account, [duplicate the channel](#duplicate-a-channel): enter the new username under
   **Publishing**, and choose **Create**.
2. Choose **Download** in the duplicate's menu.
3. [Delete the duplicate](#deleting-and-restoring-a-channel), which frees the new username. This needs the
   **Delete channels** permission.
4. Import the file, and continue with step 5 of [Copy a channel to another account](#copy-a-channel-to-another-account).

### If an import fails

The dialog stays open and names each channel it couldn't import, with the reason. The channels that
could be imported are created, and choosing **Import** again sends only the ones that failed.

| Message | What to do |
|---|---|
| *Its username for the heavendata FTP server is already in use. …* | See [Import a channel that publishes by FTP server](#import-a-channel-that-publishes-by-ftp-server). |
| *A condition in "If/then/else" has no operator that can compare text. Choose an operator.* The message can also name another type, such as *numbers* or *lists*, or say that the condition has no value to compare with. | This account doesn't have the attribute that the condition compares, or has it with another type. The import needs an attribute with the same code and type: once the account has it, import the file again. |
| *Couldn't import the file. It has no channels. Choose another file.* | Choose a file that was saved with **Download** in a channel's menu. |
| *Couldn't import the file. It can't be read as JSON. Choose another file.* | The file is damaged or isn't a `.json` file. Download the channel again. |

## Deleting and restoring a channel

**Deleting a channel stops it but keeps it**, with its settings, passwords and versions, so
you can restore it. There is no time limit, and a deleted channel is never removed on its own.
Channels deleted before November 13, 2026, were not kept and can't be restored.

To delete a channel, open its menu in the **Channels** list, choose **Delete**, then
**Delete channel**. This needs the
[**Delete channels** permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources).

### What stops when you delete a channel

| Part of the channel | While the channel is deleted |
|---|---|
| **Runs** | It does not run on its schedule and can't be run by hand. A run still waiting in the queue exports nothing and ends as **Skipped**. A run already in progress is not stopped: it can still deliver its file by **File transfer** or **Email**. |
| **Feed URL** | It answers `404 Not Found`, so the systems that fetch the feed no longer get the file. A feed protected with a username and password still answers `401 Unauthorized` to a request without them. |
| **Signing in to the heavendata FTP server** | The channel's username is refused. It is free, so another channel or data source can take it. |
| **The channel's pages** | They don't open. A link or bookmark to one says that the channel was deleted. |

### Restore a deleted channel

**A restored channel is always disabled**, so nothing runs on its schedule until you enable
it. Other systems can fetch its files again at once, though: the feed URL is the same as
before and serves the last exported file, if there is one, and the username for the heavendata
FTP server works again.

You need the **Edit channels** permission.

1. Open **Channels**, and choose **Show deleted channels** in the **More actions** menu (⋯)
   at the top. Deleted channels appear among the others, marked **Deleted**, until you leave
   or reload the page.
2. Choose **Restore** in the channel's row.
3. If the channel runs on a schedule, turn on **Enabled** to start the schedule again.

**A restore is refused if the channel's FTP username has been taken** since you deleted it.
The message above the list says *Its username for the heavendata FTP server is already in
use.* If one of your own channels or data sources uses that username, give that one another
username and restore the channel again. When you change a data source's username, save it
while it is enabled: saved disabled, it keeps the old one. If none of yours uses it, contact support: usernames are
unique across all heavendata accounts.

## Versions

**Every time you save a channel, the version it replaces is kept.** The **Versions** page
lists them, shows what each save changed, and restores an earlier version when a change
needs undoing — a template edit, a mapping, a schedule.

To open it, open the channel from **Channels** and choose **Versions** in the list on the
left, after **Dashboard** and **Run history**. Only users with the
[**Edit channels** permission](/en/organization-settings/user-management.html#permissions-for-channels-and-data-sources) see it, because a version holds the channel's whole configuration.

### What is kept

| Event | What is kept |
|---|---|
| **A save** | Keeps the channel as it was before the save. Only a save that changes a setting keeps a version, so choosing **Save** without an edit adds none. |
| **Creating a channel** | Keeps nothing: there is no earlier version yet. Versions are kept from October 2026 on, so a channel last saved before then has only its current version until its next save. |
| **How many** | Up to 500 earlier versions per channel, besides the current one. The save that would keep a 501st deletes the oldest. |
| **Passwords** | Never kept: a version holds no password, and the page never shows one. So a save that changes only a password keeps no version. |
| **Deleting the channel** | Keeps every version, for when you [restore the channel](#restore-a-deleted-channel). |

### The list

The list starts with the channel as it is now, marked **Current**, followed by the earlier
versions, newest first. Each page holds 50 earlier versions.

| Column | What it shows |
|---|---|
| **Saved on** | When the save that made this version happened, in your time zone, written as month/day/year and time — `10/20/26, 6:24 PM`. |
| **Saved by** | The name of the user who made that save. **Unknown** where none was recorded — always so on the oldest version kept. |
| *(actions)* | **Current** on the first row; **Restore** on every other row. |

### See what a save changed

Select a row, and **Changes** below the list shows what that row's save changed, compared
with the version before it. The channel's settings are shown as they are stored — as JSON,
with the keys the channel keeps rather than the editor's labels. A removed line is marked
`−`, an added line `+`, and a long run of unchanged lines is folded behind
**Show ‹n› unchanged lines**.

Restoring a [deleted channel](#restore-a-deleted-channel) that was enabled disables it without
keeping a version, so that change shows among the changes of the last save.

To see what restoring a version would replace, select its row and choose **Current version**
under **Compare with**; **Previous version** goes back to what the save changed. The first
row has no **Compare with**, because it is the current version.

Instead of a comparison, the page says:

- *No earlier versions yet. A version is kept each time you save the channel.* — the channel
  has only its current version.
- *This is the oldest version kept, so there is nothing to compare it with.* — the version
  before it is no longer kept.

### Restore a version

1. Select the version's row, and compare it with the **Current version** to check what
   restoring it replaces.
2. Choose **Restore** on the row.
3. Choose **Restore version** in the dialog.

The channel's settings are replaced with the version's, and the restored version becomes the
current one. **Restoring is a save**, so the version it replaces is kept like any other: to
undo a restore, restore that version. The restore goes through the same checks as **Save**
in the channel editor, and the channel runs on the restored version's schedule.

| What happens to… | When you restore |
|---|---|
| **Passwords** | The channel keeps the password it has now, except in the cases below. A restore can't bring an old password back. |
| **A version with a different publishing method** | If the version delivers by another publishing method than the channel does now — **File transfer** where the channel now uses **FTP server**, say — that method has no password after the restore. The dialog says so; if the method uses a password, enter it under **Publishing** before the channel runs. |
| **A File transfer version with a different host name** | It has no password after the restore. The dialog says so; enter the password under **Publishing** before the channel runs. Why: [a saved password is only sent to the host it was entered for](/en/channels/setup-custom-product-feed.html#changing-the-host-name-or-password-of-a-file-transfer). |
| **An HTTP pull version with a different authentication method** | If the version and the channel both use **HTTP pull** but with different authentication methods — a username and password in one, an access key in the other, or none now — the version comes back without its password or access key — an enabled version with a username and password is refused instead (next row). The dialog does not warn about this case. Enter it again under **Publishing**. |
| **An enabled HTTP pull version that signs in with a username and password** | If the channel has no password for it now — because it uses another publishing method or another authentication method — the restore is refused: an enabled channel is never saved without that password. The channel stays as it is; edit it by hand, and enter the password under **Publishing**. |
| **A version that cannot run** | It is restored as disabled — see [Saving a channel before Publishing is complete](#saving-a-channel-before-publishing-is-complete). A message says what to fill in, for example *Version restored as disabled. Enter a host name under Publishing to enable this channel.* |

If a restore fails, the channel is unchanged, and the message says why:

| Message | What to do |
|---|---|
| *Couldn't restore the version. Some of its settings are no longer valid, so the channel is unchanged. Edit the channel to set them by hand.* | The version no longer passes today's checks — for example, a filter condition in it is incomplete. You can still compare it; copy the settings you need into the channel by hand. |
| *Couldn't restore the version. Its username for the heavendata FTP server is already in use. …* | The version publishes by **FTP server** with a username another channel uses now. Edit the channel by hand, with another username. |
| *Couldn't restore the version. It no longer exists. Reload the page.* | The version is no longer kept, or the channel was deleted in the meantime. Reload the page. If it then says that the channel was deleted, [restore the channel](#restore-a-deleted-channel) first. |
| *Couldn't restore the version. The channel was deleted. …* | The channel was deleted while the dialog was open. [Restore the channel](#restore-a-deleted-channel) first, then the version. The channel comes back disabled, but restoring a version that was enabled enables it again, so its schedule starts. |
| Any other message starting *Couldn't restore the version.* | For example, the version is enabled and signs in to **HTTP pull** with a username and password the channel has no password for (above). Edit the channel by hand. |

If two people save the same channel at once, the last save wins, a restore included. Both
earlier states are kept as versions.
