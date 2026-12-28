---
title: "Custom product feeds"
reviewed: false
sidebar:
  order: 1
---
A product feed is a file that contains all or a filtered set of your products. Typically we'll provide a URL where other systems can find and read
this feed and import your products from. This article describes how to create your own custom feeds. To duplicate a channel, copy it to another account, delete it or go back to an earlier version, see [Manage channels](/en/channels/manage-channels.html).

## Preconditions

We'll read all product data from our product database. If you can see the products under "Products" in the sidebar, it's alright. If not, please import your products first.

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

A tag you add to a published product, or remove from it, counts from the channel's next run. You don't have to publish the product again. The change also [moves the product's Last updated](#what-moves-a-products-last-updated), so it counts for [a condition on recent changes](#only-what-changed-recently).

**Before you delete a tag, check the filters that use it:** the feed can end up with no products, or with all of them. See [Delete a tag](/en/concepts/tags.html#delete-a-tag).

### Conditions on a translatable attribute

On a translatable text attribute, a feed's filter selects a product or a custom entity record like this:

| Condition | Selected when |
| --- | --- |
| *equals*, *contains*, *starts with*, *ends with* | The condition is true for the value in at least one language. |
| *not equal*, *does not contain*, *does not start with*, *does not end with* | The condition is true for the value in every language. A missing value counts as true. |
| *is empty* | The attribute has no value in any language. |
| *is not empty* | The attribute has a value in at least one language. |

**A translatable number, number range, money, date, yes/no or asset attribute is different.** In a product feed, the only condition that works on it is [**Last updated**](#only-the-images-that-changed) of a translatable asset attribute, which counts a change in any language. Any other condition makes the run fail. A custom entity feed reads the condition in the account's default language only, and the run fails when the account has no default language.

### Only what changed recently

**To export only the records that are new or changed, filter on a date with Within the last.** The condition keeps a record whose date lies in the last hours or days, counted back from the moment the channel runs. The feed stays current without anyone editing the date, so a receiving system can import a few changed products every hour instead of the whole catalog.

The condition is offered in the filter of every product feed and custom entity feed, and of a template channel, on these fields:

| Field | What the condition keeps |
| --- | --- |
| **Last updated** | Records changed within the period. What counts as a change is below, for [a product](#what-moves-a-products-last-updated) and for [a custom entity record](#what-moves-a-records-last-updated). |
| **Created** | Records created within the period. In a product feed, that is when the product was published for the first time, or for the first time since it was last unpublished. |
| A **Date** attribute of your own, such as a release date | Records whose date lies within the period, **or in the future**. In a product feed, a [translatable](#conditions-on-a-translatable-attribute) **Date** attribute makes the run fail. |

**Last updated** and **Created** belong to the whole product: the condition keeps every row of the product, even if only one product variant changed. A **Date** attribute that is set per product variant is checked for each product variant, so only the rows with a matching date are kept.

1. In the filter, choose **Add condition** and pick the field.
2. Choose the operator **Within the last**.
3. Enter a whole number and choose **hours** or **days**.

**A day is 24 hours, not a calendar day.** `7 days` in a channel that runs at 15:00 starts at 15:00 a week earlier. A **Date** attribute that holds a day without a time counts from 00:00 UTC on that day, so `30 days` keeps today and the 29 days before it, with today being the day in UTC. Use days for such an attribute: `6 hours` leaves out today's date in a run after 06:00 UTC.

**The condition works only in AND groups.** If its group, or any group around it, is set to OR, the row says so. Until you fix it, **Done** doesn't close the filter of a feed, and a template channel can't be saved. A group you add with **Add group** starts as OR.

To export only the products whose images changed, use the asset attribute's own **Last updated** instead: see [Only the images that changed](#only-the-images-that-changed).

#### What moves a product's Last updated

A product feed contains published products, so the date is the published product's.

| What happened | Does it count? |
| --- | --- |
| The product, or one of its product variants, was published | Yes, unless there was nothing new to publish. |
| One of its product variants was unpublished | Yes. |
| The product was edited, and the change isn't published yet | No, not until it is published. |
| An import with any of the [publish settings](/en/import/data-sources.html#publish-settings) on read a row for the product | Only if the import changed the published product. |
| The file of an image was replaced, or its name or file name was changed | Yes, at once, without publishing the product again. |
| A custom entity record the product links to was deleted | Yes, at once, without publishing the product again. |
| A custom entity record the product links to got a new name or identifier | Yes, at once, without publishing the product again. The next publish of the product, by you or by an import, counts once more, even if nothing else changed. |
| Another product that the product links to got a new name or identifier | The same, from the moment that other product is published again. If it wasn't published before, the new name counts only from the next publish of the product itself, by you or by an import. |
| Another product that the product links to was unpublished | Yes, at once, without publishing the product again. |
| An attribute the product had a value for was deleted | Yes, without publishing the product again. |
| A tag was added to the product or removed from it, also by merging or deleting the tag | Yes, at once, without publishing the product again. |
| A category, price list or tag was renamed | No. |

**An import of your whole catalog puts only the products it changes into the feed,** and, if it publishes them, once more those that link to a record or product with a new name or identifier. You can import all products every night with a publish setting on, and the feed stays small.

#### What moves a record's Last updated

A custom entity record has no published version. Its **Last updated** moves when:

- a save or an import changes the record
- the file of an asset in it is replaced, or the asset's name or file name is changed
- a record it links to is deleted, or gets a new name or identifier
- a product it links to is unpublished, or is published again with a new name or identifier

#### Use the feed for updates

**A product that is deleted or unpublished is missing from the feed, and nothing in the feed says so.** Check that the receiving system keeps products that a file doesn't contain. To have it remove products you no longer publish, also give it a feed of all products, for example once a day, and have it remove the products missing from that feed only.

**Give a second product feed in the same channel its own file name.** Two product feeds in one channel with the format CSV are both called `products.csv` at first, and so share one URL. To add a feed, choose **New feed** under **Feeds**, then **Product data**. Open the new feed, choose **Edit file settings**, and enter a **File name** such as `changed-products.csv`. If the two feeds need different schedules, put them in separate channels.

#### Choose the period

**The period has to cover the longest time between two runs of the channel plus the longest time between two fetches by the receiving system.** A channel that runs only from **Mon** to **Fri** has its longest gap over the weekend, even if it runs every hour on those days. To cover a failed run as well, add the longest time between two runs once more. If the channel publishes by **HTTP pull**, its **Dashboard** shows [when the feed was last fetched](/en/channels.html#when-a-feed-was-last-fetched).

| The channel runs | The feed is fetched | Shortest period | With one failed run covered |
| --- | --- | --- | --- |
| Every hour, every day of the week | Every hour | 2 hours | 3 hours |
| Every day | Every day | 2 days | 3 days |

A change is listed again in every run within the period, so a longer period is safe, but the receiving system gets the same changes more often.

**If the channel didn't run, or the feed wasn't fetched, for longer than the period,** set a longer period that covers the gap, save the channel and choose **Run now**. Set the period back once the receiving system has imported the feed.

### Only the images that changed

**To export only the products whose images changed recently, filter on the asset attribute's Last updated.** Some receiving systems download every image a feed lists, each time they import it, whether or not the file changed. With this condition, such a system downloads only the images of those products. A system that sends `If-None-Match` or `If-Modified-Since` when it requests an image already skips unchanged files, and doesn't need this.

The condition is offered in the filter of a product feed and of a template channel for products, not for custom entities.

1. In the filter, choose **Add condition** and pick your asset attribute, for example **Images**.
2. In the **Property** box next to it, or below it in a narrow window, choose **Last updated**. Until you do, the row says *This field can't be filtered. Choose another field.*
3. **Within the last** is already chosen. Beside it, enter a whole number and choose **hours** or **days**.

As with every **Within the last** condition, a day is 24 hours, and the condition [works only in AND groups](#only-what-changed-recently).

If you delete the asset attribute, its condition is ignored. A feed with no other condition then lists every product, so edit or remove the feed.

#### What counts as a change

| What happened | Does it count? |
| --- | --- |
| An image was added to the product, taken off it or moved to another position | Yes, from the moment the product is published. How old the image file is makes no difference. |
| An image was deleted from the account | In the cloud drive, you can't delete an image that a product uses. Taking it off the product and publishing the product counts. If an inbox with **Delete files** on deletes it during a sync, that counts at once on a published product, without publishing it again. |
| A product was published for the first time | Yes, for every asset attribute that holds images. |
| The file of an image was replaced | Yes, at once on a published product, without publishing it again. |
| The name or file name of an image was changed | Yes, at once on a published product, without publishing it again. |
| The settings of an [image variant](/en/assets/asset-variants.html) were changed | No. To send all images again, remove the **Last updated** condition until the receiving system has imported the feed once, then add it back. Don't do it right after the change: the stored images are cleared in the background, and until then a request can still [return the old image](/en/assets/asset-variants.html#change-an-image-variant). |
| Something else about the product changed, such as a price or a text | No. |

If the images of one product variant changed, the condition keeps every row of that product. The other conditions of your filter can still leave rows out.

#### Set up two feeds

Use one feed for the product data of all products, and one for the changed images:

| Feed | Filter | Columns |
| --- | --- | --- |
| All products | None, or your usual filter | Everything except the images |
| Changed images | Your usual filter, and the asset attribute's **Last updated** within the period | The column that identifies the product, and the images |

[Choose the period](#choose-the-period) says how long it has to be.

**A product that starts to match your usual filter later isn't in the changed-images feed,** unless its images changed within the period too. With a filter on a season attribute, for example, a product joins the all-products feed when its season changes, but its images aren't sent until they change. To send them right away, remove the **Last updated** condition until the receiving system has imported the changed-images feed once, then add it back.

**If your images are in more than one asset attribute, create a changed-images feed for each.** Two **Last updated** conditions in one feed keep only the products whose images changed in both attributes, because the condition doesn't work in an OR group.

**Give each changed-images feed its own file name,** such as `changed-images.csv`: see [Use the feed for updates](#use-the-feed-for-updates).

To move a receiving system over from one feed with everything, keep that feed as the all-products feed:

1. Check that the receiving system keeps its images when a feed has no image column, and when a product is missing from the changed-images feed.
2. Create the changed-images feed, run the channel, and have the receiving system import the feed on a schedule.
3. Let the receiving system import the all-products feed, still with all images, once more. An import from before November 18, 2026, isn't enough: heavendata records image changes only since November 17, 2026.
4. Remove the image column from the all-products feed. If **Add attributes the mapping doesn't use** is on under **Edit file settings**, turn it off and map the attributes you need, or the feed still contains the images.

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

What each key holds is in [record keys](/en/reference/record-keys.html#product-keys).

A custom entity feed offers **Record ID**, **Custom entity key**, **Created** and **Last updated** besides its attributes. What each key holds, including the keys a record carries that the source list does not offer, is in [record keys](/en/reference/record-keys.html).

**A product feed doesn't offer the product's categories or tags as a source**; a template reads them as `_categories` and `_tags` — see [categories](/en/channels/templates/data.html#categories) and [tags](/en/channels/templates/data.html#tags) in a template. To send your category trees themselves, add a [**Categories** feed](/en/channels/settings-and-prices.html#categories).

**Variant configuration** and **Language code** are not offered as sources. No exported record contains them, so a column mapped from either was always empty. A feed that still maps one keeps the column, and its mapping row shows *This field is no longer available, so this column stays empty. Remove the row or map another field.*

### Option lists in a feed

**A new feed writes the codes of an [Option list](/en/concepts/option-lists.html) attribute.** A feed created before December 15, 2026 writes what the attribute's **Export** tab sets, until you choose another setting. So does its copy when you **Duplicate** the channel. To write labels or yes/no columns instead:

1. Open the feed under **Feeds** and choose **Edit file settings** in its header.
2. On the **Option lists** tab, choose a setting under **Options in this feed**: **Each attribute's own setting**, **Code**, **Code and label**, **Label** or **One yes/no column per option**. [What an export writes](/en/concepts/option-lists.html#what-an-export-writes) shows an example of each. To decide, see [When to use each attribute's own setting](#when-to-use-each-attributes-own-setting).
3. Choose **Done**, and save the channel.

The setting applies to every Option list attribute that you map as a whole, such as **Color** rather than **Color (code)**, or that **Add attributes the mapping doesn't use** adds. It doesn't change a column whose pipeline has a node after the **Source field**. Nor does it change an Option list of a referenced record, such as **Brand > Color**: the feed always writes its codes, in one column. A feed that uses **Transpose** ignores it, and writes the columns its transpose settings name.

To write only one column of an attribute, whatever the setting says, pick the column itself in the mapping. For an attribute *Color*, the source list offers **Color (code)** and **Color (label, en-US)** for each language, or **Color (label)** if the attribute isn't translatable.

### Country lists in a feed

**A new feed writes the ISO codes of a [Country list](/en/concepts/country-lists.html) attribute,** such as `DE`. A feed created before December 15, 2026 writes what the attribute's **Export** tab sets, until you choose another setting. So does its copy when you **Duplicate** the channel. To write names or yes/no columns instead:

1. Open the feed under **Feeds** and choose **Edit file settings** in its header.
2. On the **Country lists** tab, choose a setting under **Countries in this feed**: **Each attribute's own setting**, **Code**, **Code and name**, **Name** or **One yes/no column per country**. [What an export writes](/en/concepts/country-lists.html#what-an-export-writes) shows an example of each. To decide, see [When to use each attribute's own setting](#when-to-use-each-attributes-own-setting).
3. Choose **Done**, and save the channel.

The setting applies to every Country list attribute that you map as a whole, such as **Markets** rather than **Markets (code)**, or that **Add attributes the mapping doesn't use** adds. It doesn't change a column whose pipeline has a node after the **Source field**. Nor does it change a Country list of a referenced record, such as **Brand > Markets**: the feed always writes its codes, in one column. A feed that uses **Transpose** ignores it, and writes the columns its transpose settings name.

To write only one column of an attribute, whatever the setting says, pick the column itself in the mapping: **Markets (code)**, or **Markets (name, en-US)** for the names in a language.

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

### Which fields an import can set

When you import through a [data source](/en/import/data-sources.html), the mapping works the other way round: the fields are targets rather than sources. **An import can set your custom attributes and the fields below; everything else is read-only.**

| Field | Key | What the import does with it |
| --- | --- | --- |
| Categories | `categories` | Sets the categories the product is in, given as [category keys](/en/concepts/categories.html). |
| Tags | `tags` | Replaces the product's [tags](/en/concepts/tags.html), given as [tag names](/en/import/import-products.html#columns-that-hold-tag-names). |
| Prices | `prices` | Sets the product variant's prices, and finds or creates their [price lists](/en/concepts/price-lists.html#how-an-import-finds-a-price-list). |
| Delivery windows | `deliverywindows` | Sets the product variant's delivery windows. |
| Variant configuration | `variantspaceid` | Chooses the [variant configuration](/en/concepts/product-variants.html) of a **new** product, and with it the product type. The value is a product type's [key](/en/concepts/product-types.html#a-product-types-key) or ID, or a variant configuration's ID; [how the import chooses](#how-an-import-chooses-the-variant-configuration) is below. |
| Language code | `meta.languagecode` | Names the language of the row's values in columns mapped to a translatable attribute without a language. If no column is mapped to it, or the file lacks the column, they are in [your account's default language](/en/concepts/languages.html#values-without-a-language-in-an-import), or in its only language. |

**Product ID**, **Variant ID**, **Parent variant ID**, **Created**, **Last updated**, **Product type key** and **Product type name** are read-only, so they are never offered as import targets. To choose the product type of new products, set the dataset's **Default product type**, or map **Variant configuration** to choose it row by row. A custom entity import can set its custom attributes only.

#### How an import chooses the variant configuration

**Only a row that creates a product uses the value in Variant configuration.** A row that updates a product, or adds a product variant to one, ignores it. If several rows of a file make up one new product, the row that creates it decides.

A variant configuration fits a row if the row has a valid value for every attribute it splits by.

| The value | The new product gets |
| --- | --- |
| A product type's key or ID | The variant configuration of that product type that fits the row. If several fit, the one that splits by the most attributes. |
| A variant configuration's ID | That variant configuration if it fits the row. Otherwise, another one of the same product type, chosen as above. |

A row that would create a product is skipped if no variant configuration of the product type fits, or if the value is empty or is none of these.

**If the dataset doesn't map Variant configuration,** new products get the variant configuration chosen in its **Default product type** or, where that one doesn't fit the row, another one of the same product type, chosen as above. Without a default, a row that would create a product is skipped. If the dataset does map the field, the default applies only where the file has no such column, or an XML or JSON record leaves the field out. An empty cell doesn't get it.

**To look up the IDs,** use the [heavendata API](/en/api.html): it returns each product type with its ID and the IDs of the variant configurations that split its products. It returns no ID for **No product variants**.

## Output

### File content
Machines need a fixed format to be able to read a feed. When creating a feed, you need to specify which format the other system expects.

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

#### Custom template
A format of your own, such as XML or HTML, is not chosen here. Create a [template channel](/en/channels/templates.html) from the **Template product feed** card instead. Its own templates write the output.

## Publishing methods
A channel's publishing method, chosen in its **Publishing** step, sets how its feeds reach the other system.

| Publishing method | Description
| --- | ---
| HTTP pull | We will provide a URL. The other system simply reads this URL and imports the products. This is the most common option. 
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
