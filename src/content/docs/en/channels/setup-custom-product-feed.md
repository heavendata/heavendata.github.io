---
title: "Custom product feeds"
reviewed: false
sidebar:
  order: 1
---
A product feed is a file that contains your published products, or those of them that a filter selects. Typically we'll provide a URL where other systems can find and read
this feed and import your products from. This article describes how to create your own custom feeds. To duplicate a channel, copy it to another account, delete it or go back to an earlier version, see [Manage channels](/en/channels/manage-channels.html).

## Create a new feed

* Click "Channels" in the sidebar
* Click "New channel" on the right
* Click "Create" on the "Feed" card
* Configure the channel as described below
* Click "Create". When you open the channel again to change it, this button reads "Save"

## General

The **General** step names the channel, turns it on, and sets when it runs on its own.

| Field | What it sets |
| --- | --- |
| **Name** | The channel's name in the channels list and in its run history. |
| **Enabled** | Whether the channel runs on its schedule. You can still run a disabled channel by hand, once its [**Publishing** step is complete](/en/channels.html#saving-a-channel-before-publishing-is-complete). heavendata disables the channel [when its runs keep failing](#when-its-runs-keep-failing). |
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

**A translatable number, number range, money, date, yes/no or asset attribute is different.** In a product feed, the only condition that works on it is [**Last updated**](/en/channels/recent-changes.html#only-the-images-that-changed) of a translatable asset attribute, which counts a change in any language. Any other condition makes the run fail. A custom entity feed reads the condition in the account's default language only, and the run fails when the account has no default language.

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

A feed can write a product's other **fields** as well as your own attributes. Every entry in the source list is a field, and two kinds of field have names of their own:

| Kind | What it is | Examples |
| --- | --- | --- |
| **Custom attribute** | A field you define yourself, under **Settings → Attributes & sections**. Listed under **Attributes**. | Name, SKU, color |
| **System field** | A field the platform records for its own bookkeeping. | Variant ID, Created, Last updated |

The rest — the product type, prices, delivery windows — are neither: they are part of what a product is, so they are simply fields.

Besides **Attributes**, the source list offers these fields for a product feed.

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

What each key holds is in [record keys](/en/reference/record-keys.html#product-keys). Which of the fields an import can fill is in [Fields an import can set](/en/import/import-fields.html).

A custom entity feed offers **Record ID**, **Custom entity key**, **Created** and **Last updated** besides its attributes. What each key holds, including the keys a record carries that the source list does not offer, is in [record keys](/en/reference/record-keys.html).

**A product feed doesn't offer the product's categories or tags as a source**; a template reads them as `_categories` and `_tags` — see [categories](/en/channels/templates/data.html#categories) and [tags](/en/channels/templates/data.html#tags) in a template. To send your category trees themselves, add a [**Categories** feed](/en/channels/settings-and-prices.html#categories).

**Variant configuration** and **Language code** are not offered as sources. No exported record contains them, so a column mapped from either was always empty. A feed that still maps one keeps the column, and its mapping row shows *This field is no longer available, so this column stays empty. Remove the row or map another field.*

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

### When to use each attribute's own setting

**If another system reads the file, choose a setting other than Each attribute's own setting,** preferably **Code**. A change on an attribute's **Export** tab then doesn't change the feed's columns. **Code** always writes one column. Label and name columns can change with your account's languages, and yes/no columns with the attribute's options or countries to choose from. An Option list's label columns also change if you turn its [**Translatable**](/en/concepts/option-lists.html#labels-in-several-languages) on or off.

**Choose Each attribute's own setting if the feed should change with its attributes,** or if its attributes need different settings. Each run then writes the columns that **Options in exports** or **Countries in exports** sets on each attribute's **Export** tab at that time.

**If a program saves the feed through the [heavendata API](/en/api.html),** it has to send `optionsInThisFeed` and `countriesInThisFeed` each time it sends the feed. A field it leaves out goes back to **Each attribute's own setting**, even if you chose another one in the app.

### Write one Option list or Country list its own way

**To give one column its own format, use the node [Option list to text](/en/reference/pipeline-nodes.html#option-list-to-text).** It writes the value of an Option list or Country list as one text: labels or names, codes, or both, such as `navy (Dark blue)`. Often a simpler setting is enough:

| To set the format for | Use |
| --- | --- |
| Every export and feed that uses the attribute's own setting | **Options in exports** or **Countries in exports**, on the attribute's **Export** tab |
| All Option lists or all Country lists in one feed | **Options in this feed** or **Countries in this feed**, under **Edit file settings** |
| One column of codes, or of labels or names in one language | That column in the mapping, such as **Color (code)** or **Color (label, en-US)** |
| One column with code and label together, or with a separator of its own | The node **Option list to text** |

Neither the feed's nor the attribute's setting changes a column that the node writes.

To add the node:

1. In the feed's mapping, map the attribute, for example *Color*, to the output column.
2. Click the arrow between the source and the output column (**Edit pipeline**).
3. Point at the **Source field**, click the **+** after it, and choose **Option list to text**.
4. Select the node, and set its **Format**, **Language** and **Value separator**.
5. Close the pipeline and save the channel.

### Write one date its own way

**To write one date column in a format of its own, use the node [Date to text](/en/reference/pipeline-nodes.html#date-to-text).** The **Date format** on a CSV channel's **Format** step applies to all dates of the file, and an Excel or JSON feed has no such setting. In this example, a *Release date* of December 14, 2026 is written as `14.12.2026`, and the other dates stay as they are:

1. In the feed's mapping, map *Release date* to the output column.
2. Click the arrow between the source and the output column (**Edit pipeline**).
3. Point at the **Source field**, click the **+** after it, and choose **Date to text**.
4. Select the node, choose **Custom pattern** as its **Date format**, and enter `dd.MM.yyyy` as the **Pattern**.
5. Close the pipeline and save the channel.

**To move the date as well,** add the node [**Shift date**](/en/reference/pipeline-nodes.html#shift-date) between the **Source field** and **Date to text**. With `3` under **Days**, the column gets `17.12.2026`.

**In an Excel feed, the column then holds text cells, not date cells.** If the date comes from a text attribute, see [What Date to text and Shift date read](/en/reference/pipeline-nodes.html#what-date-to-text-and-shift-date-read).

### Write the sale price while a product is on sale

**To write one field or another, depending on a condition, use the node [If/then/else](/en/reference/pipeline-nodes.html#ifthenelse).** In this example, one output column gets the sale price while a product is on sale, and otherwise the price. The products have three attributes: *Price*, *Sale price*, and *On sale*, a yes/no attribute.

1. In the feed's mapping, map *Price* to the output column.
2. Click the arrow between the source and the output column (**Edit pipeline**).
3. Point at the **Source field**, click the **+** after it, and choose **If/then/else**.
4. Click **Add source** beside the **Source field**, and choose **Source field**. In its settings, choose *Sale price*. Add *On sale* in the same way.
5. Select the **If/then/else** node. In its condition, choose *"On sale" (Source field)* and turn on **Value**.
6. Under **Then output**, keep **Input value**, and choose *"Sale price" (Source field)* as the **Input**.
7. Under **Otherwise output**, choose **Input value**, and *"Price" (Source field)* as the **Input**.
8. Close the pipeline and save the channel.

**A product that is on sale but has no sale price gets an empty column.** To write its price instead, click **Add condition** in the node and add *"Sale price" (Source field)* **Greater than** `0`. Both conditions then have to match:

| *Price* | *Sale price* | *On sale* | The column gets |
| --- | --- | --- | --- |
| 50 | 39.90 | Yes | 39.9 |
| 50 | 39.90 | No, or no value | 50 |
| 50 | None | Yes | 50 |

## Output

### File content

Choose the format the receiving system expects in the channel's **Format** step: CSV, Excel or JSON. For a format of your own, such as XML or HTML, create a [template channel](/en/channels/templates.html) instead.

#### Comma separated values (CSV)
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

#### Excel
Choose Excel if people work with the file by hand, for example when the channel sends it to another department by **Email**.

#### JSON
This will create a JSON array with one JSON object for each product variant, and one for a product that has no product variants. An attribute that holds several items, such as **Assets**, has no value once all of them are removed. A column mapped straight from it is then `null`, not an empty list.

## Publishing methods
A channel's publishing method, chosen in its **Publishing** step, sets how its feeds reach the other system.

| Publishing method | Description
| --- | ---
| HTTP pull | We will provide a URL. The other system simply reads this URL and imports the products.
| FTP server | We store the generated feed on the heavendata FTP server. Other systems can sign in to this server using the username and password you provide to read the products. The username is required, and some are refused — see [choosing a username](/en/import/ftp-pull.html#choosing-a-username).
| File transfer | We save the generated file on external file servers. If a delivery can't reach the server, the run's step says why, and what to do next — see [when a run can't reach a server](/en/troubleshooting/background-jobs.html#when-a-run-cant-reach-a-server).
| Email | We send the generated file by email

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
