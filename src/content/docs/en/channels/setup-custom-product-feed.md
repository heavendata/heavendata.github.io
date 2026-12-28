---
title: "Custom product feeds"
reviewed: false
sidebar:
  order: 1
---
A product feed is a file that contains your published products, or those of them that a filter selects. A channel
writes the file and delivers it to other systems. To duplicate, copy, delete or restore a channel, see [Manage channels](/en/channels/manage-channels.html).

## Create a channel

1. Open **Channels** and choose **New channel**.
2. On the **Feed** card, choose **Create**.
3. Under [**General**](#general), enter a **Name** and set when the channel runs.
4. Under [**Feeds**](#feeds), choose **New feed**, then **Product data**.
5. Open the feed with **Edit**, and choose its columns in the [mapping](#mapping). To leave products out, add a [filter](#filter).
6. Under [**Format**](#format), choose CSV, Excel or JSON.
7. Under [**Publishing**](#publishing-methods), choose how the other system gets the file.
8. Choose **Create**. When you open the channel again to change it, this button reads **Save**.

To write the first file right away, open the channel and choose **Run now** in the **More actions** menu (⋯).

## General

The **General** step names the channel, turns it on, and sets when it runs on its own.

| Field | What it sets |
| --- | --- |
| **Name** | The channel's name in the channels list and in its run history. |
| **Enabled** | Whether the channel runs on its schedule. You can still run a disabled channel by hand, once its [**Publishing** step is complete](#saving-a-channel-before-publishing-is-complete). heavendata disables the channel [when its runs keep failing](#when-its-runs-keep-failing). |
| **Frequency** | How often the channel runs: **Never (manual only)**, **Daily** or **Hourly**. |
| **Days** | The days it runs on, one checkbox for each day from **Mon** to **Sun**. |
| **Run at a set time** | Whether you choose the time yourself. |
| **Hour**, **Minute** | The time it runs at: **Hour** from 0 to 23, **Minute** from 0 to 59, both required. An hourly channel runs at that minute of every hour. |
| **Time zone** | The time zone that the days and the time are in. For a new channel it starts as your browser's. |

### When the channel runs

The step shows only the schedule fields that apply:

| Frequency | Fields shown | With **Run at a set time** checked, also |
| --- | --- | --- |
| **Never (manual only)** | None: the channel runs only when someone starts it | — |
| **Daily** | **Days**, **Run at a set time** | **Hour**, **Minute**, **Time zone** |
| **Hourly** | **Days**, **Run at a set time** | **Minute**, **Time zone** |

**To run only on some days, clear the others.** An hourly channel with **Mon** to **Fri**
checked runs every hour on those days and not at the weekend. With no day checked, the step
says *Choose at least one day.* and you cannot create or save the channel.

**With Run at a set time unchecked, heavendata picks the time.** A daily channel then runs at the
same time each day, an hourly one at the same minute of each hour. Both the time and the days
are in UTC, so a daily run moves by an hour on your clock when daylight saving time starts or
ends. Set a time when the schedule has to follow your own time zone.

**Set a time when the channel has to run after an import.** If a [data source](/en/import/data-sources.html#setting-the-schedule)
updates your prices daily at 08:00, a channel that runs daily at 08:30 in the same time zone exports the new prices,
as long as the import has finished by then and has published them. A product feed contains only published data, so in the
data source's [publish settings](/en/import/data-sources.html#publish-settings), turn on
**Apply changes to published products**.

The **Schedule** column of the channels list sums the schedule up:

| The channel runs | What the column shows |
| --- | --- |
| Daily at 06:00, every day | `Daily (06:00)` |
| Daily at 06:00, on some days | `Every Mon, Wed, Fri (06:00)` |
| Hourly at minute 15, every day | `Hourly (minute 15)` |
| Hourly at minute 15, Monday to Friday | `Hourly on Mon–Fri (minute 15)` |
| No set time | The same without the parentheses: `Daily`, `Every Mon, Wed, Fri`, `Hourly on Mon–Fri` |
| Never (manual only) | Nothing |

### When its runs keep failing

**heavendata disables a channel whose runs have all failed for 7 days.** It takes at least two failed runs, 7 days apart.
To start its schedule again, fix the cause and turn **Enabled** back on, which gives the channel a fresh 7 days. More is in
[When a channel or data source is disabled](/en/troubleshooting/failure-notifications.html#when-a-channel-or-data-source-is-disabled).

[Failure notifications](/en/troubleshooting/failure-notifications.html) tell the users you choose by email when the
channel starts failing and when it is disabled.

## Feeds

Under **Feeds**, choose **New feed**, then **Product data**. For a feed of your attributes, categories, price lists or other settings, with the steps to deliver it to an FTP server, see [Export settings and prices](/en/channels/settings-and-prices.html).

**Give a second product feed in the same channel its own file name.** Two product feeds in one channel with the format CSV are both called `products.csv` at first, and so share one URL. Open the new feed, choose **Edit file settings**, and enter a **File name** such as `changed-products.csv`.

## Filter

A feed contains every product unless you give it a filter. To set one, open the feed under **Feeds** and choose **Add filter** in its header, beside **Edit file settings** and **Transpose**; once the filter has conditions, the button reads **Filter (‹n›)**. A [template channel](/en/channels/templates.html) has its **Filter** under **Options** instead.

A filter is built the same way as the product list's: conditions on fields, combined into groups by AND or OR — see [Filter](/en/products/product-list.html#filter).

**A condition that excludes something also selects the products that have no value.** **Not equal**, **Does not contain** and **Includes none of** are such conditions. For the rule of every condition, and how to leave those products out, see [What a condition matches](/en/products/product-list.html#what-a-condition-matches).

**A condition on a translatable text attribute looks at all of your account's languages.** A feed has no working language, so it can select other products than the product list does with the same filter; see [Conditions on a translatable attribute](#conditions-on-a-translatable-attribute).

**A condition on an attribute that has since been deleted is ignored.** The feed then contains the products the rest of the filter matches, which can be more or fewer than before, and it keeps running. See [Filters and sorts that named the attribute](/en/concepts/attributes.html#filters-and-sorts-that-named-the-attribute).

### Choose products by tag

**To export exactly the products your team has tagged,** add a condition on the field **Tags**. The [conditions](/en/products/product-list.html#filter-by-tags) are those of the product list: **Includes any of**, **Includes all of**, **Includes none of** and **Is empty**.

A tag you add to a published product, or remove from it, counts from the channel's next run. You don't have to publish the product again. The change also [moves the product's Last updated](/en/channels/recent-changes.html#what-moves-a-products-last-updated), so it counts for [a condition on recent changes](/en/channels/recent-changes.html#only-what-changed-recently).

**Before you delete a tag, check the filters that use it:** the feed can end up with no products, or with all of them. See [Delete a tag](/en/concepts/tags.html#delete-a-tag).

### Conditions on a translatable attribute

On a translatable text attribute, a feed's filter selects a product or a custom entity record like this:

| Condition | Selected when |
| --- | --- |
| *equals*, *contains*, *starts with*, *ends with* | The condition is true for the value in at least one language. |
| *not equal*, *does not contain*, *does not start with*, *does not end with* | The condition is true for the value in every language. A missing value counts as true. |
| *is empty* | The attribute has no value in any language. |
| *is not empty* | The attribute has a value in at least one language. |

**A translatable number, number range, money, date, yes/no or asset attribute can't be used in a product feed's filter:** a condition on it makes the run fail. The one exception is [**Last updated**](/en/channels/recent-changes.html#only-the-images-that-changed) of an asset attribute, which counts a change in any language. A custom entity feed reads the condition in the account's default language only, and the run fails when the account has no default language.

### Only what changed recently

**To export only recent changes, use a condition with Within the last,** for example on **Last updated**. [Export only recent changes](/en/channels/recent-changes.html) explains how to export the records that are new or changed, or only the products whose images changed, and how long the period has to be.

## Mapping

**A feed's mapping sets which columns the feed writes, and which field fills each one.** To open it, select **Edit** on the feed under **Feeds**. In each row, **Fields to export** on the left shows the field, and **Output columns** on the right shows the name of the column it fills. A row can write several columns: in a CSV or Excel feed, for example, a translatable attribute gets one for each language.

You can add rows in two ways, and use both in one feed. Leave **Auto** above the rows turned on, as it is by default. It fills each new row with the field whose name or key matches the column's name. While it is off, new rows can stay without a field, even if you add them with **Add fields**.

**To start from your fields:**

1. Below the rows, select **Add fields**. The source list opens. Its search finds a field by its name or by its key.
2. Select each field the feed should write. Each one adds a row, and the list stays open until you click outside it.
3. Check that each new row shows the field you selected. If two fields have similar names or keys, **Auto** can fill in the other one. To change it, select it, then select the right field in the source list.
4. A new column is named after the field's key, such as `data.color`. An Excel feed leaves out `data.` and writes `color`. To change the name, select it, enter another one and choose **Rename**.

**To start from the column names,** for example because the system that reads the feed expects certain names:

1. Below the rows, type a name into the box beside **Add column**. Separate several names with a semicolon, such as `sku; name; color`. You can also paste cells from one row of a spreadsheet.
2. Select **Add column**, or press Enter. For several names, the button reads, for example, **Add 3 columns**.
3. Check the field that **Auto** filled in for each column. A row without a match shows **Select a field**: select it, then select the field in the source list.

To remove a row and everything it writes from the feed, select the trash icon (**Remove row**) at its start. If **Add attributes the mapping doesn't use** is on under **Edit file settings**, the feed still contains a removed attribute: turn the setting off and map the attributes you need. Your changes apply once you save the channel.

### Which fields you can map

A product feed can write your own attributes, listed under **Attributes** in the source list, and these fields:

| Group | Field | Key |
| --- | --- | --- |
| Identifiers | Variant ID | `id.entityid` |
| Identifiers | Product ID | `meta.rootid` |
| Identifiers | Parent variant ID | `meta.parentid` |
| Dates | Created | `meta.created` |
| Dates | Last updated | `meta.updated` |
| Classification | Product type name | `meta.producttype.name` |
| Classification | Product type key | `meta.producttype.key` |
| Product variants | Variant dimensions | `meta.variantdimensions` |
| Product variants | Variant path | `meta.dimensionpath` |
| Product variants | Has product variants | `meta.isvirtual` |
| Prices and availability | Prices | `prices` |
| Prices and availability | Delivery windows | `deliverywindows` |

What each key holds is in [record keys](/en/reference/record-keys.html#product-keys).

A custom entity feed offers **Record ID**, **Custom entity key**, **Created** and **Last updated** besides its attributes. What each key holds, including the keys a record carries that the source list does not offer, is in [record keys](/en/reference/record-keys.html).

**To write a product's categories or tags, use a [template channel](/en/channels/templates.html).** A product feed doesn't offer them; a template reads them as `_categories` and `_tags` — see [categories](/en/channels/templates/data.html#categories) and [tags](/en/channels/templates/data.html#tags) in a template. To send your category trees themselves, add a [**Categories** feed](/en/channels/settings-and-prices.html#categories).

**Variant configuration** and **Language code** are no longer offered. A feed that still maps one keeps the column, and its mapping row shows *This field is no longer available, so this column stays empty. Remove the row or map another field.*

### Option lists and Country lists in a feed

**A new feed writes the codes of an [Option list](/en/concepts/option-lists.html) or [Country list](/en/concepts/country-lists.html) attribute,** such as `navy` or `DE`. A feed created before December 15, 2026 writes what the attribute's **Export** tab sets, until you choose another setting. So does its copy when you **Duplicate** the channel. To write labels, names or yes/no columns instead:

1. Open the feed under **Feeds** and choose **Edit file settings** in its header.
2. Open the tab for the type of attribute, and choose a setting. To decide, see [When to use each attribute's own setting](#when-to-use-each-attributes-own-setting).

   | Tab | Setting | Choices |
   | --- | --- | --- |
   | **Option lists** | **Options in this feed** | **Each attribute's own setting**, **Code**, **Code and label**, **Label** or **One yes/no column per option**: see [examples](/en/concepts/option-lists.html#what-an-export-writes) |
   | **Country lists** | **Countries in this feed** | **Each attribute's own setting**, **Code**, **Code and name**, **Name** or **One yes/no column per country**: see [examples](/en/concepts/country-lists.html#what-an-export-writes) |

3. Choose **Done**, and save the channel.

A setting applies to every attribute of its type that you map as a whole, such as **Color** rather than **Color (code)**, or that **Add attributes the mapping doesn't use** adds. It doesn't change a column whose pipeline has a node after the **Source field**. Nor does it change an Option list or Country list of a referenced record, such as **Brand > Color**: the feed always writes its codes, in one column. A feed that uses **Transpose** ignores both settings, and writes the columns its transpose settings name.

To write only one column of an attribute, whatever the setting says, pick the column itself in the mapping:

| Attribute | Columns the source list offers |
| --- | --- |
| An Option list, *Color* | **Color (code)**, and **Color (label, en-US)** for each language, or **Color (label)** if the attribute isn't translatable |
| A Country list, *Markets* | **Markets (code)**, and **Markets (name, en-US)** for each language |

To write code and label together in one column, or to give one column a separator of its own, [add a node to the column](/en/channels/change-a-column.html#write-one-option-list-or-country-list-its-own-way).

### When to use each attribute's own setting

**If another system reads the file, choose a setting other than Each attribute's own setting,** preferably **Code**. A change on an attribute's **Export** tab then doesn't change the feed's columns. **Code** always writes one column. Label and name columns can change with your account's languages, and yes/no columns with the attribute's options or countries to choose from. An Option list's label columns also change if you turn its [**Translatable**](/en/concepts/option-lists.html#labels-in-several-languages) on or off.

**Choose Each attribute's own setting if the feed should change with its attributes,** or if its attributes need different settings. Each run then writes the columns that **Options in exports** or **Countries in exports** sets on each attribute's **Export** tab at that time.

### Change a value on its way to a column

A mapping row can change the value before it is written, with a field processing pipeline: write one date or one Option list in a format of its own, or choose between two fields by a condition. For the steps, see [Change a column with a pipeline](/en/channels/change-a-column.html).

## Format

Choose the format the receiving system expects in the channel's **Format** step: CSV, Excel or JSON. For a format of your own, such as XML or HTML, create a [template channel](/en/channels/templates.html) instead.

### Comma separated values (CSV)
A text file. Its first row holds the column names, unless you turn off **Column names as first row**, followed by one line for each product variant, and one for a product that has no product variants.

**Decimal separator**, on the channel's **Format** step, sets how the file writes the decimals of a number, whether a cell holds one number or several. It is `.` unless you change it:

| Decimal separator | 12.5 is written as |
| --- | --- |
| `.` | `12.5` |
| `,` | `12,5` |

These values keep a separator of their own:

- A [measurement set](/en/concepts/measurements.html#import-and-export) is written with a decimal point.
- A number in the [**Variant path**](/en/reference/record-keys.html#product-keys) is written with a decimal point.
- A number written by a [**Number to text**](/en/reference/pipeline-nodes.html) or [**Measurements to text**](/en/reference/measurement-nodes.html) node has the separator set in the node.
- A number inside the text of a [**Text template**](/en/reference/pipeline-nodes.html) or [**JavaScript**](/en/reference/javascript-node.html) node is written with a decimal point, unless your template or script writes it another way.

**Value separator** stands between the values of an attribute that holds several, such as an Option list with more than one option. It is `|` unless you change it: choose `.`, `,`, `|` or `;`, or type your own. Choose a character that appears in none of the values: a value that contains it looks like two values in the file.

**Date format** sets how the file writes its dates. December 14, 2026, 13:45 is written as:

| Date format | In the file |
| --- | --- |
| **Date and time with offset** (the default) | `2026-12-14T13:45:00+00:00` |
| **Date with offset** | `2026-12-14+00:00` |
| **RFC 1123 date and time** | `Mon, 14 Dec 2026 13:45:00 GMT` |
| **Custom format**, with the **Pattern** `dd.MM.yyyy` | `14.12.2026` |

The most common letters of a pattern are listed below the **Pattern** field. To write only one column's dates in another format, see [Write one date its own way](/en/channels/change-a-column.html#write-one-date-its-own-way).

### Excel
Choose Excel if people work with the file by hand, for example when the channel sends it to another department by **Email**.

### JSON
A JSON array with one JSON object for each product variant, and one for a product that has no product variants. If all items of an attribute such as **Assets** are removed, its column is `null`, not an empty list `[]`, unless a node in the column's pipeline writes something else.

## Publishing methods
A channel's publishing method, chosen in its **Publishing** step, sets how its feeds reach the other system.

| Publishing method | Description
| --- | ---
| HTTP pull | heavendata provides a URL. The other system reads this URL and imports the products. The channel's **Dashboard** shows it once you open the saved channel. Anyone who knows the URL can read the feed, unless you [protect it](#protect-an-http-pull-feed).
| FTP server | heavendata stores the generated feed on the heavendata FTP server. Other systems can sign in to this server using the username and password you provide to read the products. The username is required, and some are refused — see [choosing a username](/en/import/ftp-pull.html#choosing-a-username).
| File transfer | heavendata saves the generated file on your own or another external server, by FTP, FTPS or SFTP. If a delivery can't reach the server, the run's step says why, and what to do next — see [when a run can't reach a server](/en/troubleshooting/background-jobs.html#when-a-run-cant-reach-a-server).
| Email | heavendata sends the generated file by email.

### Protect an HTTP pull feed

**To let only systems with a username and password fetch the feeds of a channel:**

1. Under **Publishing**, with **HTTP pull** chosen, change **No authentication (everyone has access)** to **HTTP basic auth (username and password)**.
2. Enter a **Username** and a **Password** of your choice.
3. Save the channel, then choose **Run now** in its **More actions** menu (⋯). **A change of the protection, username or password applies to a feed's file from the next run on.** Until then, the last file stays as open as it was.
4. Enter the same username and password in the system that fetches the feed. A request without them, or with wrong ones, is answered with `401 Unauthorized`.

The username and password apply to every feed of the channel. To give two systems their own, create a channel for each.

**Don't choose API key (URL parameter).** A feed with an access key can't be fetched at the moment, not even with the key: every request is answered with `403 Forbidden`.

### Saving a channel before Publishing is complete

A channel that publishes by **File transfer** or **Email** can be saved before its **Publishing** step is complete. It is then saved disabled: it doesn't run on its schedule, and it can be neither enabled nor run by hand.

| Publishing method | To save the channel, enter | To enable it, also enter |
| --- | --- | --- |
| **File transfer** | Nothing | A host name, and for SFTP a username |
| **Email** | Nothing | A **Subject**, and at least one address under **Recipients**, one address per line. Addresses typed on one line, separated by commas, semicolons or spaces, keep the channel disabled. |
| **HTTP pull** without authentication | Nothing | Nothing |
| **HTTP pull** with a username and password | The username | The password. Until you do, turn **Enabled** off, or the save is refused. |
| **FTP server** | The username | Nothing, but other systems need the password to sign in |

### Changing the host name or password of a file transfer

When you edit a channel that publishes by **File transfer**, the **Password** field under
**Publishing** is empty, because a saved password is never shown.

- **To change the password,** type the new one and save.
- **After changing Host name,** type the password for the new host before you save. A saved password
  is only sent to the host it was entered for.

While a password is saved and the field is empty, the line under it says what saving does:

| The line under **Password** | When it shows | If you save with the field empty |
| --- | --- | --- |
| *Leave empty to keep the saved password.* | **Host name** is the saved one | The saved password is kept |
| *The saved password isn't used with a new host name, so enter the password for this host, or leave empty if it needs none.* | You changed **Host name** | The saved password is deleted. Changing the host name back later doesn't bring it back |

Changing **Protocol**, **Port**, **Path** or **Username** keeps the saved password.
