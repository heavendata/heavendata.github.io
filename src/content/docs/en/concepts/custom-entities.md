---
title: "Custom entities"
reviewed: false
sidebar:
  order: 7
---
Custom entities allow you to create your own data tables and link objects in these tables to your products. This way, you've reusable pieces of information and can save a lot of time and typos.

## Example use case

Let's assume you're a retailer for technical products and want to include the manufacturer's support resources in your products. We want to provide:

* Manufacturer name
* Manufacturer support website URL
* Manufacturer support phone number
* Manufacturer contact for repairs

We could create product attributes for those data, but then we'd have to type it for each product. With custom entities, we separate that information:

1. Create custom entity "Manufacturers"
2. Add the "name", "url", "phone number", "repair contact" attributes in custom entity settings
3. Go to **Settings > Attributes & sections** and, in a section, add an attribute "manufacturer" with **New attribute → Object reference (custom entity records)**, which creates an **Object reference** attribute. Select "Manufacturers" as its **Target**. Its **Editor** sets [how people pick the records](#how-people-pick-records).
4. Enable the "manufacturer" attribute in relevant [product types](./product-types.html#attribute-sections).

## Start from a ready-made custom entity

A ready-made custom entity comes with its attributes, and some come with records, so you don't build them by hand. heavendata offers two:

| Ready-made custom entity | What it holds | Comes with records |
| --- | --- | --- |
| **Care instructions** | Textile care texts and codes for several markets, one record per care instruction. See [Care instructions](./care-instructions.html). | Yes, 46 |
| **Collections** | The season, description, main image and lookbook of each collection, one record per collection. See [Collections](#collections). | No |

1. Go to **Settings → Custom entities** and choose **New custom entity**.
2. Choose the ready-made custom entity. Its settings page opens filled in, and nothing is saved yet.
3. Change what you like. [Some attributes are locked](#locked-attributes) if it comes with records.
4. Choose **Create**. A custom entity without records is now finished.
5. If it comes with records, the **Records** page opens with every record ticked. Clear the ones you don't need, or choose ⋯ **More actions → Clear all** and tick the ones you do.
6. Choose **Create ‹n› records**. The list of the new custom entity's records opens.

**The records are offered only once,** right after **Create**. If you choose **Skip** or leave the page, the custom entity stays without them, and you add records by hand or [from a file](#import-records).

**If some records can't be created,** the page stays open, names them and says why. The records that were created leave the list, so you can choose **Create ‹n› records** again for the rest without creating any twice.

What you create is your own: change or delete it like any other custom entity. heavendata doesn't update it later. The names of the custom entity, its attributes and its records are created in German when your account's languages include German and not English, and in English in every other case.

### Collections

**Collections** holds one record per collection, such as *Riviera* for the season SS27, for fashion and similar brands. You write a collection's text and add its images once, on the record, and every product in the collection points to it.

It comes with these attributes:

| Attribute | Code | What it holds |
| --- | --- | --- |
| Name | `name` | The collection's name. It is the **Label attribute**. |
| Code | `code` | Your own code for the collection, such as `riviera-ss27`. It is the **Identifier attribute**, which an import matches records on. |
| Season | `season` | The season as text, such as `SS27`. It is the **Subtitle attribute**, so it tells *Essentials* for SS27 from *Essentials* for FW27 where people pick records. |
| Description | `description` | The text that presents the collection to customers. **Translatable**. |
| Main image | `main_image` | One file. It is the **Picture attribute**. |
| Lookbook | `lookbook` | Any number of files, such as the collection's looks and campaign images. |

No records come with it, so no attribute is locked: change or delete any of them before you choose **Create**. The one requirement is that one of the attributes is the **Label attribute**. A template reads the attributes by their codes, so keep the codes if you want to use the same template in several accounts.

To put products in collections:

1. [Create the **Collections** custom entity](#start-from-a-ready-made-custom-entity).
2. Select **Collections** in the sidebar and choose **New Collections**. Enter the collection's name, code, season and description, [drop its images](#add-files-to-a-record) onto **Main image** and **Lookbook**, and choose **Create**. Repeat this for each collection.
3. Go to **Settings → Attributes & sections**, open a section and choose **New attribute → Object reference (custom entity records)**. Name it, for example, *Product collections* with the code `product_collections`.
4. On the **Settings** tab, select *Collections* as its **Target** and choose **Checkbox list** under **Editor**. Choose **Done**, then **Save** the section.
5. Include the attribute in the [product types](./product-types.html#attribute-sections) that need it.
6. On each product, tick the collections it belongs to. A product can be in several, such as a shirt in both *Riviera* and *Essentials*.

A channel can then write each product's collection text and images: see [the template example](/en/channels/templates/custom-entities.html#example-a-products-collections).

**A brand portal collection is something else.** It is a [named product filter](/en/brand-portal/overview.html#product-data-downloads) that visitors can choose when they download product data. The two aren't linked.

### Locked attributes

Until you choose **Create**, every attribute that the ready-made records hold a value for is locked, and a line under it says so:

- You can rename a locked attribute, change its help text and move it.
- You can't delete it or change its code, its roles, **Required**, **Translatable**, or anything on its **Settings** and **Values** tabs.
- **Label attribute**, **Identifier attribute**, **Picture attribute** and **Subtitle attribute** can't be changed while a locked attribute holds that role.
- The other attributes aren't locked, and you can add your own. They can't be **Required** yet, because the ready-made records have no value for them.

This lock ends when the custom entity is created. The code of a saved attribute can't be changed in any custom entity, so if you want another code for an attribute that isn't locked, change it before you choose **Create**.

## Custom entity settings

Open **Settings → Custom entities** and select a custom entity. To create one, select **New custom entity**, then **Blank custom entity** or a [ready-made one](#start-from-a-ready-made-custom-entity).

### General

|Form field |Description |
--- | ---
|Name | The custom entity's name in the app.
|Key  | The key used in URLs and technical export formats.
|Label attribute | The attribute whose value is shown as the record's name in lists, links and references. Every record needs a value for it, so its **Required** setting is always on.
|Identifier attribute | The attribute an import matches existing records on, unless a data source's [**Match by**](/en/import/data-sources.html#matching-custom-entity-records) names another. Optional for the custom entity: without one, **Import** on the list creates a new record from every row. When it has one, every record needs a value for it, so its **Required** setting is always on.
|Picture attribute | Optional. The **Assets** attribute whose first file is shown as the record's picture [where people pick records](#how-people-pick-records).
|Subtitle attribute | Optional. The **Text** attribute whose value is shown under the record's name where people pick records. It can be **Translatable**: each person sees the value in their [working language](./languages.html#working-language), or in its [fallback language](./languages.html#fallback-languages).

While an attribute is the label attribute or the identifier attribute, its **Required** toggle can't be turned off, and a hint under it says why. Choose a different attribute for the role and the toggle returns to the setting you gave it.

### Attributes

Here you define which data a record of the custom entity holds. **New attribute** adds an attribute, with the same choices as in an attribute section. A **Text** attribute can have a [value format](./attributes.html#value-formats), such as **Email address** or **Country code**, which refuses every value that isn't one. For images and other files, add an **Assets** attribute: you [add its files on a record's page](#add-files-to-a-record) or [import them from file URLs](#asset-attribute-columns-in-an-import-file). Its **Minimum count** and **Maximum count**, on the **Settings** tab of the attribute's window, limit how many files a record holds. The minimum counts only once the record has a file there: turn on **Required** too if every record needs one. If the attribute is **Translatable**, the two counts apply to each language on its own. To change an attribute, select its name or ✎ **Edit attribute** on its row.

The attributes are listed in their order, and each row has the same parts as in an attribute section — see [A section's attributes](./attributes.html#a-sections-attributes). Two things differ here:

| | On a custom entity |
| --- | --- |
| The properties | **Translatable** and **Required** only. **Required** shows while the attribute's **Required** toggle is on, and so always on the label attribute and the identifier attribute. Here **Required** means a record can't be saved without a value for the attribute; for an **Assets** attribute, that is at least one file. |
| ⋯ **More actions** | **Delete**, **Move up** and **Move down**. |

Move an attribute by dragging its row by the handle, or with **Move up** and **Move down**. Every change to the attributes, a move included, is saved only when you choose **Save**, and lost if you leave the page without saving.

## How people pick records

A product, or a record of a custom entity, points to a custom entity's records through an **Object reference** attribute. **Editor**, on the **Settings** tab of that attribute's window, sets how people pick the records:

|Editor |What people see |Suits |
--- | --- | ---
|**Search box** | The names of the chosen records. Clicking the field lists the records to pick from, and typing the start of a name or an identifier narrows the list. | Many records, such as manufacturers. A new attribute has this editor.
|**Checkbox list** | A list of every record on the page itself, each with a checkbox to tick. | A short list that people know by sight, such as care instructions or collections.

The checkbox list, and the list that opens under the search box, show each record's picture and subtitle if the custom entity has a **Picture attribute** and a **Subtitle attribute**, set under [General](#general). A record without a file there shows a placeholder, and one without a text only its name.

You can change the editor at any time: products and records keep the records they refer to, and imports and exports work the same.

### Show the records as a checkbox list

Only an attribute that refers to custom entity records offers the checkbox list.

1. Open the attribute's window from [any place that lists the attribute](./attributes.html#create-and-change-attributes), or, for a custom entity's own attribute, from that custom entity's settings, and go to its **Settings** tab.
2. Under **Editor**, choose **Checkbox list**.
3. In **Rows before scrolling**, enter how many records the list shows before it scrolls, from 3 to 20. It starts at 7 and doesn't limit how many records can be ticked.
4. Choose **Done** and save the page, or choose **Save** in the window if you opened it from the **Attributes list**.

The checkbox list shows in the product editor and on a custom entity record's page. Bulk edit keeps the search box.

- **The records are sorted by name,** and ticked ones keep their place.
- **With more than 20 records, a search box stands above the list.** It finds the records whose name or identifier starts with what you type. Records it hides stay ticked.
- **With a Maximum count of 1, the list has radio buttons instead of checkboxes.** The first button is **No record**, except when the **Minimum count** is 1.
- **While more records are ticked than a higher Maximum count allows, your change to the list isn't saved,** and a message under the list says so. Clear checkboxes until no more than the maximum are ticked. The product editor then saves the list by itself; on a custom entity record's page, choose **Save** again.

## Work with records

In the sidebar, every custom entity is listed by its name under **Catalog**, below **Products**. Select one to open its records, and select **New ‹name›** in the header — for example **New Manufacturers** — to add a record by hand. **Import** and **Export** are in the **More actions** menu (⋯) beside it: see [Import records](#import-records) and [Export records](#export-records). To change or delete several records, [tick them in the list](#change-many-records-at-once).

### Change many records at once

Tick records in the list, and buttons for them appear above it, beside the number of records ticked. To change or delete the records, use:

| Button | What it does | Permission |
| --- | --- | --- |
| **Bulk edit** | Sets, clears or transforms attribute values on all the ticked records | **Edit products** |
| **Copy values between attributes** | [Copies the values of one attribute into another](/en/products/copy-values-between-attributes.html#copy-values-on-custom-entity-records) in each ticked record, for example into a new translatable attribute | **Edit products** |
| **Delete** | [Deletes the ticked records](#delete-the-records-you-tick) | **Delete products** |

- **To tick every record,** select the checkbox in the list's header row. It ticks all the records the filter matches, also those further down that the list hasn't loaded yet. You can then clear the ones to leave out.
- **Changing the filter clears all ticks,** so set the filter first.

**Records have no draft, so channels get the changes at once.** None of the three can be undone.

**Before you change records,** [export the ticked records](#export-records) if you may need the old values back. If the custom entity has an [identifier attribute](#general), importing that file with **Import** on the list puts the old values back. It also overwrites other changes made to the records since the export. Four kinds of attributes need care:

- **Translatable attributes:** export to **Excel**. A CSV file [fills a missing language with its fallback language's value](#what-the-file-contains), and importing it would save that value. An import can't empty a language: if the change gave a text to a language that was empty, delete the text on the record's page.
- **Yes/no attributes:** export to **Excel**. Importing a CSV file sets an attribute that was empty to No.
- **Option lists and Country lists:** choose **Code** in the [export window](#what-the-file-contains). With yes/no columns instead, an import can't empty an attribute that held nothing before the change.
- **Object reference (products):** the import suggests a mapping for this column. Clear it. A row with a product in it isn't imported, so the import can't put these references back.

To set, clear or transform values on the ticked records:

1. Click **Bulk edit**. The window says how many records it applies to.
2. Click **Add attribute**, choose the attribute, then [what happens to its value](/en/products/bulk-edit.html#choose-what-happens-to-the-value), for example **Set value** to give all the records the same country.
3. To change more attributes in the same run, click **Add attribute** again.
4. Click the button that counts the records, for example **Change values in 12 records**.

It works like the bulk edit of products. [Bulk edit custom entity records](/en/products/bulk-edit.html#bulk-edit-custom-entity-records) says what differs, such as what happens to required attributes.

**To give each record a value of its own, use a spreadsheet instead:** [export the records](#export-records), edit the file and import it with **Import** on the list. This needs an [identifier attribute](#general) too, because without one **Import** creates a new record from every row.

### Add files to a record

To add files to a record, put them into the field of an **Assets** attribute on the record's page. The custom entity needs such an [attribute](#attributes), for example one named **Logo** on Manufacturers. A file uploads as soon as you add it, but adding, reordering and removing files take effect only when you choose **Save**, or **Create** on a new record. The files are kept with the record and aren't listed in the cloud drive.

| To | Do this |
| --- | --- |
| Add files | Drop one or more files onto the field. Or choose **Upload files**, the first icon at the top right of the field, and pick one or more files. They are added after the files already there. |
| Change their order | Drag a file to its new place. |
| Remove one file | Choose ⋯ on the file, then **Remove**. |
| Remove several files | Tick them, open **Actions**, the last icon at the top right of the field, and choose **Remove selected (‹n›)**. |

- **You can save while a file is still uploading.** The page waits for the upload, then saves the record. If the upload fails, the record is saved without that file, or not saved if the field then holds too few files.
- **A file that couldn't be uploaded disappears from the field.** **Show uploads**, the cloud icon in the header, then shows an error mark. Select the icon to [see what to do](/en/assets.html#check-your-uploads), and add the file again.
- **If the attribute is Translatable, each language has its own files.** The field shows those of your [working language](/en/concepts/languages.html#working-language). A file in any one language is enough for **Required**. If the record isn't saved because of too few or too many files and no line shows under the field, check the other languages.
- **To discard your changes,** choose **Cancel**, then **Discard and leave**. On a new record, choose **Discard record** instead, and no record is created.

A record isn't saved while the field holds too few or too many files. For the language you see, a line under the field says what to do. The line for too many files shows as soon as you add them. The line for too few may show only when you choose **Save** or **Create**.

| The line under the field, for example | Why it shows |
| --- | --- |
| `Required.` | The attribute is **Required** and holds no file, in any language. |
| `Add assets until there are at least 2.` | The field holds files, but fewer than the attribute's **Minimum count**. |
| `Remove assets until there are no more than 5.` | The field holds more files than the attribute's **Maximum count**. |

### Export records

**Export**, in the **More actions** menu (⋯) in the header of the custom entity's list, writes its records to an Excel or a CSV file. Use it to [give each record a value of its own](#change-many-records-at-once) in a spreadsheet, to hand the data to someone outside heavendata, or to copy a custom entity's records to another account.

Choose which records to export:

|Option |Exports |
--- | ---
|All | Every record of the custom entity.
|‹n› filtered | The records the list filter currently matches. Available once a filter is set and matches at least one record; until then it reads `Filtered` with no count.
|‹n› selected | The records you ticked in the list. Available once at least one record is ticked; until then it reads `Selected` with no count.

The window starts on the narrowest option that applies — your selection if you have one, otherwise your filter, otherwise all records — and follows the list while it is open, so you can change the filter or the selection behind the window without reopening it. Changing the filter [clears the ticks](#change-many-records-at-once). An option that does not apply is shown grayed out with a note saying what to do to enable it, rather than hidden.

Choose **Excel** or **CSV** as the format, then select **Export**. The file is produced as a background job, so it is safe to close the window or leave the page — the job keeps running. The window shows the job's progress in place and offers **Download** when it finishes. You can also find the job later under **Settings > Background jobs**, named `Export ‹entity name›` — see [Background jobs](/en/troubleshooting/background-jobs.html). That list needs its own permission, so you may be able to export without being able to open it; download from the window if you are not sure.

The file is named `‹account key›_‹entity key›`. The entity key is lower-cased and any character that is not a letter or a digit becomes `-`, so the key `sales_channel` gives `…_sales-channel`. The account key is used as it is.

#### What the file contains

Every attribute of the entity, one column each, whether or not the list shows it — there is no column choice.

|Attribute type |Columns |
--- | ---
|Plain | One column, named after the attribute's code.
|Translatable, other than an Option list | One column per language, named `code.culture` — for example `description.de-DE`.
|Assets | One column holding each file's public URL, several joined into one cell. An import reads them back — see [Asset attribute columns in an import file](#asset-attribute-columns-in-an-import-file).
|Option list | The columns that **Options in exports** on the attribute's **Export** tab sets: codes, labels, both, or one yes/no column per option. See [What an export writes](./option-lists.html#what-an-export-writes).
|Country list | The columns that **Countries in exports** on the attribute's **Export** tab sets: codes, names, both, or one yes/no column per country. See [What an export writes](./country-lists.html#what-an-export-writes).
|Object reference | One column holding the **identifier** of the referenced record — its internal id when the referenced entity has no identifier attribute. Several references are joined into one cell.

**To write every Option list attribute the same way in one export,** open the **Option lists** tab of the export window and choose a setting under **Options in this export**. The tab is shown if the custom entity has an Option list attribute. For Country list attributes, use **Countries in this export** on the **Country lists** tab in the same way.

Column headers are the attribute **codes**, not the attribute names, so a file exports and imports again without renaming anything.

The two formats differ on a translatable attribute, other than an Option list, that has no value in one language. **CSV** writes the value of that language's fallback language, so the cell is filled — unless the language has no fallback configured, in which case CSV leaves it empty too. **Excel** always leaves the cell empty. If you need to see which languages are genuinely untranslated, export to Excel.

Reference attribute columns hold the same identifiers the import reads, so an exported file can be corrected and imported again as it is, except for columns of [**Object reference (products)**](#change-many-records-at-once) attributes — see [Reference attribute columns in an import file](#reference-attribute-columns-in-an-import-file) for how those values are matched, and what happens when one of them matches nothing.

Exporting needs the same permission as exporting products. If you don't see **Export**, ask an administrator for it.

### Import records

If the **Upload** step of the import can't read the file, or a row among about the first 200, it says so instead of showing the preview, and **Next** stays disabled — see [what to do about it](/en/import/import-products.html#1--upload). If the preview is empty although the file has rows, the file format settings usually don't fit the file: check them before you go on.

#### Columns an import file needs

Which columns the file must have, and which rows are refused for a missing value, depends on the custom entity's [General](#general) settings. The table applies to **Import** on the list and to a data source without **Match by**. For a data source that matches records by another attribute, see [Matching custom entity records](/en/import/data-sources.html#matching-custom-entity-records).

|The custom entity has… |The file needs a column for… |These rows are not imported |
--- | --- | ---
|An identifier attribute | The identifier attribute. The label attribute, for rows that create a record. | A row whose identifier is empty — it is never matched to an existing record. A row that creates a record and has no value for the label attribute.
|No identifier attribute | The label attribute. Every row creates a new record. | A row that has no value for the label attribute.

A row that updates an existing record keeps the record's name when the file has no column for the label attribute.

The **Map columns** step of the import warns while a column the file needs is not mapped. If no row could be imported — the identifier attribute is not mapped, or the label attribute is not mapped and the custom entity has no identifier attribute — **Next** stays on **Map columns** and says which attribute to map a column to. The import starts only from the **Review** step that follows, which says what the import will do; its button is named after the custom entity, for example **Import Manufacturers**. Each row that is refused for a missing value is listed in the import log with the attribute and what to add.

#### Translatable columns in an import file

A **Translatable** attribute, other than an Option list, can be filled from one column per language, as an export writes them, or from a single column without a language, such as `description`. The values of a single column go into your account's default language, or its only one. If your account has no languages, or has several and no default language, a row with such a value is **not imported**. See [Values without a language in an import](./languages.html#values-without-a-language-in-an-import).

#### Reference attribute columns in an import file

A reference attribute is imported by the **identifier** of the record it points to — the value of that entity's identifier attribute, which is also what an export writes into the column. A multi-reference column holds several identifiers in one cell, separated by `|` (or by the **Value separator** set in the import's data format). An empty cell removes the references from the record.

A row may reference records of the same entity that appear **earlier in the same file**, so an export of an entity that references itself — categories with a parent, for example — imports again as it is, as long as each referenced row comes before the rows that point to it.

If an identifier matches no record of the referenced entity, the row is **not imported** and the import log names the attribute and the value. Fix the value, or create the missing record first, and import the row again.

#### Asset attribute columns in an import file

An **Assets** attribute is imported from file URLs: the import downloads each file and puts it on the record. Several URLs in one cell are separated by `|` (or by the **Value separator** set in the import's data format). The files the cell lists replace the files the record had in the attribute, and an empty cell removes them all.

If a URL can't be downloaded, the record is imported, that attribute keeps the files it had, and the import log says why. [Columns that hold file URLs](/en/import/import-products.html#columns-that-hold-file-urls) covers which URLs work and what each warning means.

If the attribute is **Required**, a record can't be left without a file: the row is **not imported** when its cell is empty, or when a download fails and the record has no files in the attribute yet, as a new record never has. The import log names the attribute. A record that already has files there is still updated when a download fails, and keeps them.

#### Option list columns in an import file

An [Option list](./option-lists.html) attribute is imported from option codes, from labels, or from one yes/no column per option, so an exported file can be imported again. A row with a code that isn't in the list is **not imported**. A problem with a label leaves only this attribute out, so a new record is **not imported** either if the attribute is **Required**. See [Import values into an Option list](./option-lists.html#import-values-into-an-option-list).

#### Country list columns in an import file

A [Country list](./country-lists.html) attribute is imported from ISO codes, from names in a language, or from one yes/no column per country. Some values, such as `Germany` in the codes column, stop the **whole row** from being imported. See [Countries an import refuses](./country-lists.html#countries-an-import-refuses).

#### Value formats in an import file

A row with a value that its attribute's [value format](./attributes.html#value-formats) refuses is **not imported**. The run's log file names the row and the attribute, and says what to change. For the country code `UK`, it says:

> Couldn't import the record. This value isn't a two-letter ISO country code. Change the value in the file to a code, such as DE or GB, and import again.

**A value the record already holds can stop its row too**, even if the file has no column for that attribute: a value stored before the attribute got its format is checked whenever the record is imported. The log file then says that the *stored* value is the problem. Correct it on the record's page, or add a column with the right value to the file.

#### Records a data source deletes

A dataset of a [data source](/en/import/data-sources.html) can delete the records that no row of its file matches, each time it is imported — the dataset's **Records not in the file** tab. With **Default operation** set to **Delete records in the file**, a dataset deletes the records its file lists. A record that a published product or another record uses in a required field is **not deleted** by an import: the log file lists it as skipped and, where it can, says whether products or records use it, and the import goes on to delete the other records. A record that is used only by records the same setting deletes in that run is deleted with them. If a dataset has both settings, it deletes the records in its file first, so a record in the file that is used only by a record *not* in the file is kept until you import the file again. To delete a record the import kept, replace it where it is used and import again, or delete it from its row on the list, which can also unpublish products or empty fields — see [Delete one record or every record](#delete-one-record-or-every-record).

## Delete records

A deleted record is removed from every product and record that uses it, and a delete can't be undone. What happens to a record that a published product or another record uses in a **required** field depends on how you delete it:

| You delete | A record in use in a required field |
| --- | --- |
| [The records you tick](#delete-the-records-you-tick) | Is kept, and the others are deleted. A record used there only by records deleted at the same time is deleted with them |
| [One record from its row, or every record](#delete-one-record-or-every-record) | Is deleted if you confirm a second question, which [isn't always asked](#delete-one-record-or-every-record) |
| [Records through a data source](#records-a-data-source-deletes) | Is kept, and the others are deleted |

### Delete the records you tick

1. In the custom entity's list, [tick the records](#change-many-records-at-once) and click **Delete** above the list.
2. Confirm with the button that counts them, for example **Delete 3 records**.

The records are deleted in the background, so you can close the window once the job has started. If you leave it open, it shows the result at the end, for example:

> Deleted 58 records. Couldn't delete 2 records. Open the job's log file to see which and why.

To open the log file, click **View details** and choose `custom-entity-delete-log.txt` under **Log files**. It names each record that was kept and what uses it. Replace the record there and delete it again, or [delete it from its row](#delete-one-record-or-every-record), which can ask whether to delete it anyway.

If you closed the window, click **Active jobs** in the header and select the job, named `Delete records`. If it is no longer listed there, find it under **Settings → Background jobs**, which needs the permission **View background jobs**.

### Delete one record or every record

| To delete | Go to | First question | Second question, if there is one |
| --- | --- | --- | --- |
| One record | The custom entity's list, ⋯ on the record's row → **Delete** | `Delete "‹name›"?` — **Delete record** | Asks again, with the same button |
| Every record of a custom entity | **Settings → Custom entities**, ⋯ on the custom entity's row → **Delete all records** | `Delete all records in "‹name›"?` — **Delete all records** | Asks again, with *them* in place of *it* and the same button |

Deleting one record needs the permission **Delete products**. **Delete all records** needs **Manage product types**.

A record that nothing uses in a required field is deleted after one confirmation. When only published products or other records use it in a required field, the app asks a second time, naming up to three of them — for example `"Shirt 42" and "Berlin store" use it in a required field.` — and saying what confirming also does:

| What uses the record in a required field | Confirming also… | The second question ends |
| --- | --- | --- |
| Published products | unpublishes those products | `Deleting it also unpublishes those products. This can't be undone.` |
| Other records | empties that field on those records | `Deleting it also empties that field on those records. This can't be undone.` |
| Both | does both | `Deleting it also unpublishes those products and empties that field on those records. This can't be undone.` |

With **Delete all records**, records of the custom entity that use each other don't count, because all of them are deleted. When something other than a published product or a record uses it in a required field, or the app cannot say what does, there is no second question: the app says it couldn't delete the record and what to replace first, and nothing is deleted.

**Cancel** at either question leaves everything as it was. If deleting one record unpublishes products, the message says how many, for example `"Acme" deleted and 2 products unpublished`. The unpublished products stay in the product list; publish them again once their required field has a value.

**Delete all records runs in the background.** Once you have confirmed, the window shows the job, and you can close it and keep working. If you leave it open, it shows the result at the end, for example `Deleted 1,240 records.` or `Deleted 1,240 records and unpublished 2 products.` If you closed the window, click **Active jobs** in the header and select the job, named `Delete all records in ‹name›`. If it is no longer listed there, find it under **Settings → Background jobs**, which needs the permission **View background jobs**.

### Reset the catalog and keep your records

**Reset catalog**, on **Settings → Overview → Reset account**, deletes your products and the structure they use, so you can start over. It can't be undone. Only an organization administrator can open **Reset account**.

| Deleted | Kept |
| --- | --- |
| Every product with its product variants and prices, archived products included | Custom entities and their records |
| Every product type | Categories and price lists |
| Every section with its attributes | All assets, including those of the deleted products |
| | Channels and data sources |

Channels stop getting the deleted products.

1. Select **Reset catalog**, type your account key and select **Reset catalog permanently**.
2. If a record uses products in a required field, the app asks once more, `Reset the catalog?`. Choose **Reset catalog** to reset it, which also removes the published products from that field on those records.

The reset runs in the background. The page shows the job, and you can leave the page and keep working. If you left it, click **Active jobs** in the header and select the job, named `Reset catalog`. If it is no longer listed there, find it under **Settings → Background jobs**.
