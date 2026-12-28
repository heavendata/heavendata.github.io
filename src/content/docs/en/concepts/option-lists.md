---
title: "Option lists"
description: "Use an Option list attribute when a product takes its value from a fixed set of options, such as colors or materials. Set up options, codes and labels, and choose what exports write."
sidebar:
  order: 1.8
---
An **Option list** is an attribute type whose value is chosen from a fixed set of options, such as colors, materials or care symbols. Each option has a **code**, which products store and files use, and a **label**, which people read. A product can hold one option or several.

Example: the attribute *Color*, with the code `color`, has these options in an account with English and German:

| Code | English label | German label |
| --- | --- | --- |
| `red` | Red | Rot |
| `navy` | Dark blue | Dunkelblau |
| `sand` | Sand | |

A product that holds *Red* and *Dark blue* stores `red` and `navy`. Someone working in German reads *Rot* and *Dunkelblau*.

## Create an Option list

1. Open the page where you create attributes: a product type, **Common attributes**, a section or a custom entity ([Create and change attributes](./attributes.html#create-and-change-attributes)).
2. Choose **New attribute → Option list**. Enter a **Name** and a **Code** on the **General** tab.
3. On the **General** tab, turn on **Translatable** if the options need a label in each language.
4. On the **Options** tab, choose **New option** for each option. Enter its code and its labels.
5. On the **Settings** tab, set how many options a product can hold ([Settings](#settings)).
6. On the **Export** tab, choose what exports write ([What an export writes](#what-an-export-writes)).
7. Choose **Done** and save the page.

## Codes and labels

| | Code | Label |
| --- | --- | --- |
| What it is for | Products store it. Import files, exports, templates and the [heavendata API](/en/api.html) use it. | People read it in the app. |
| Required | Yes | No. An option without a label is shown and exported as its code. |
| What it can contain | The letters `a`–`z` and `A`–`Z`, digits, `-` and `_`. It can't start with `_`, and has at most 100 characters. | Any text |
| Unique in the list | Yes. `Red` and `red` count as the same code. | Not checked. An import can't tell two options with the same label apart. |
| Can be changed | Until a product or a custom entity record holds the option | At any time |

**A changed label shows everywhere at once.** Products store the code, so you don't have to save or publish them again. The next export writes the new label.

An Option list holds up to 1,000 options. They are offered in the order of the **Options** tab: drag an option by its handle, or use **Move up** and **Move down** in its ⋯ menu. In a list of more than 20 options, **Search options** finds an option; clear the search to change the order.

### Labels in several languages

**Translatable** gives each option one label per language. The chosen options are the same in every language, so a product's color is chosen once.

You can turn **Translatable** on or off after the attribute is saved, unlike on other attribute types:

| Change | What happens to the labels when you save |
| --- | --- |
| Turn it on | Each option's label becomes its label in your account's default language. |
| Turn it off | Each option keeps its label in the default language. **Its labels in the other languages are deleted.** |

## Settings

| Setting | Tab | What it does |
| --- | --- | --- |
| **Minimum count (optional)** | **Settings** | How many options a product holds at least, once it holds any. A product variant with fewer can't be published, and a custom entity record with fewer can't be saved. To demand a value at all, make the attribute [required](./attributes.html#required-attributes). |
| **Maximum count (optional)** | **Settings** | How many options a product holds at most. Enter 1 for a single choice. Leave it empty for no limit. |
| **Show codes beside labels** | **Settings** | Shows each option as *Red (red)* wherever it is picked. |
| **Options in exports** | **Export** | Which columns an export writes. See [What an export writes](#what-an-export-writes). |

With a **Maximum count** of 1, the product editor shows a drop-down list. Otherwise it shows a field that takes several options.

## Delete an option or change its code

**An option can be deleted only when no current product or custom entity record holds it.** The same applies to changing its code. If the option is still held, the attribute isn't saved, and the app says how many products or records hold it, for example *2 products hold this option, so it wasn't deleted*.

| Where you change the attribute | What happens to your change |
| --- | --- |
| The **Attributes list** | The option is put back as it was. Your other changes stay in the window. |
| A page with its own **Save**, such as a product type's | Nothing on the page is saved. Put the option back as it was, then choose **Save** again. |

**[Archived products](/en/products/archive-products.html) aren't counted.** They don't prevent the change, and they keep the old code. If you unarchive such a product later, replace the code with one of the options before you publish the product.

Take the option off everything that holds it, then delete it or change its code. For an option that products hold:

1. In the [product list](/en/products/product-list.html#filter-by-an-option-list), turn on **List product variants**, so that you change only the product variants that hold the option. Then filter the attribute with **Includes any of** and the option, and select all product variants found.
2. Optional: to give them another option instead, open [**Bulk edit**](/en/products/bulk-edit.html) and use **Add options** with the new option first. **Replace options** would also remove every other option a product variant holds.
3. Open **Bulk edit** and use **Remove options** with the option. Select **Apply changes to published products**, because a published product that holds the option also prevents the deletion.
4. Open the attribute, delete the option or change its code, and save.

If **Maximum count** is 1, use **Replace options** in place of steps 2 and 3, also with **Apply changes to published products**. Keep **List product variants** on: with product rows selected, **Replace options** gives every product variant of a product the new option, also those that held another one.

**If the attribute splits products into [product variants](./product-variants.html),** don't use **Remove options**: the product variants would lose the option that tells them apart. Use **Replace options** with an option that no other product variant of the same product has, or delete these product variants.

**If the list finds nothing, but the app still says that products hold the option,** only their published version holds it. Filter **Status** by **Modified** and publish the products whose saved changes no longer have the option.

For an attribute of a custom entity, do the same in the list of its records. Records have no product variants and aren't published, so there is nothing to turn on or apply.

## What an export writes

**Options in exports**, on the attribute's **Export** tab, sets which columns an export writes. The examples below show the same product as a CSV file. It holds *Red* and *Dark blue*, the attribute's code is `color`, and the attribute is translatable into English (`en-US`) and German (`de-DE`).

### Code

One column with the codes, named after the attribute's code. Choose it for a system that reads codes.

```csv
sku;color
"SHIRT-1";"red|navy"
```

### Code and label

The codes, and one column of labels per language. A new attribute starts on this setting.

```csv
sku;color;color._label.en-US;color._label.de-DE
"SHIRT-1";"red|navy";"Red|Dark blue";"Rot|Dunkelblau"
```

### Label

Only the labels, one column per language. Choose it for a file that people read.

```csv
sku;color._label.en-US;color._label.de-DE
"SHIRT-1";"Red|Dark blue";"Rot|Dunkelblau"
```

### One yes/no column per option

One column for each option, named after the attribute's code and the option's code, in the order of the options. Choose it for a file in which people tick options.

```csv
sku;color.red;color.navy;color.sand
"SHIRT-1";1;1;0
```

### Rules for every setting

- If the attribute isn't translatable, its labels are in one column, `color._label`.
- An option without a label in a column's language is written as its code: *Sand* has no German label, so `color._label.de-DE` holds `sand`.
- Several options in one cell are in the order the product holds them, separated by `|`, or by the **Value separator** a channel's CSV format sets. JSON writes a list instead: `"color": ["red", "navy"]`.
- A CSV file writes yes as `1` and no as `0`, an Excel file `TRUE` and `FALSE`, and JSON `true` and `false`.
- A product that holds no option has empty cells in all these columns.

### Choose another setting for one export

| Export | Where you choose | What applies at first |
| --- | --- | --- |
| [Product export](/en/products/product-list.html#exporting-products) and [custom entity export](./custom-entities.html#export-records) | **Options in this export**, on the **Option lists** tab of the export window | **Each attribute's own setting** |
| A [feed of a channel](/en/channels/setup-custom-product-feed.html#option-lists-in-a-feed) | **Options in this feed**, on the **Option lists** tab of **Edit file settings** | **Code** in a new feed |

The choice applies to the Option list attributes of that export or feed. In a feed, [some columns keep a format of their own](/en/channels/setup-custom-product-feed.html#option-lists-in-a-feed). To write code and label together in one column of a feed, or to give one column its own separator, use the node [**Option list to text**](/en/channels/setup-custom-product-feed.html#write-one-option-list-or-country-list-its-own-way).

## Import values into an Option list

Every column an export writes can be imported again, whichever setting wrote it. The one exception is a column that holds code and label together, which the node [**Option list to text**](/en/reference/pipeline-nodes.html#option-list-to-text) can write. **An import never creates an option:** add new options on the attribute's **Options** tab first.

### Which columns you can map

An Option list offers several fields under **Fields to import into**. For the attribute *Color*:

| Field | What a cell holds | Column mapped automatically |
| --- | --- | --- |
| **Color** | Codes, separated by `\|` | `color` |
| **Color (label, en-US)**, one per language | Labels in that language, separated by `\|` | `color._label.en-US` |
| **Color (label)**, if the attribute isn't translatable | Labels, separated by `\|` | `color._label` |
| **Color (option red)**, one per option | Yes adds the option to the product, no removes it. The product's other options stay. An empty cell changes nothing. | `color.red` |

Letter case makes no difference: `RED` finds the option `red`.

**A column named like the attribute can hold labels instead of codes.** In an import you start yourself, the **Map columns** step compares the column's values in about the first 200 rows with the list's codes and labels. If the labels of a language match more of the values than the codes do, the step suggests the field for these labels: a column *Color* with the values *Rot* and *Dunkelblau* is suggested for **Color (label, de-DE)**. If they match equally many, it suggests the codes field.

Choose the labels field yourself in these cases:

- **The suggestion is tagged Earlier import.** It repeats the field that the column had in your last import, even if this file holds labels where the last one held codes.
- **The file separates values by another character than `|`.** The step makes its suggestions before you can set the **Value separator** under **Data format**. Instead of choosing the field yourself, you can also set the separator, then select **Clear all mappings** and **Auto map**. This suggests every column again.
- **You map a [data source](/en/import/data-sources.html).** Its mapping goes by the column's name only.

### When a file has several of these columns

- **If the codes are mapped, they decide.** The label columns are then ignored. In a file with codes and labels, change the codes, or leave the codes column unmapped to import the labels.
- **Without codes, all label columns have to name the same options.** A cell that is empty in one language and filled in another counts as a difference.
- **Yes and no are applied last,** to the options the codes or labels set, or to those the product already has. Only `no`, `n`, `0`, `false` and `-` count as no. Every other text adds the option, even `nein`.
- **When you map columns yourself, map either the codes, or the labels and yes/no columns.** The mapping refuses a label or yes/no column while the codes are mapped, and the other way round, also in a [data source](/en/import/data-sources.html). Only the mapping that an import you start yourself suggests can hold them together.

An empty codes cell removes all options from the product. So do label cells that are all empty.

### A cell that names no option

The value isn't imported, and the run's log file says why:

| The file has | The log file says | What to do |
| --- | --- | --- |
| A code that isn't in the list | `"purple" isn't one of this field's options.` | Correct the value, or add the option to the attribute, and import again. |
| A label that isn't in the list | `No option of this field has the label "Gelb" in German (Germany).` | Correct the label, or add the option. |
| A label that two options have | `More than one option of this field has the label "Blau" in German (Germany).` | Give the options different labels, or use the code in the file. |
| Label columns that name different options | `This field's label columns name different options.` | Make each language's label name the same option. |

What happens to the rest of the row depends on what you import:

| Import | An unknown code | One of the label problems |
| --- | --- | --- |
| Products | The product keeps its options, and the row's other values are imported. | The same |
| Custom entity records | **The row isn't imported.** | The record keeps its options, and the row's other values are imported. A new record isn't imported if the attribute is **Required**. |

If the attribute splits products into product variants, these problems can also keep the whole row from being imported, and yes/no columns can't name a product variant: see [Products split by an Option list](/en/import/import-products.html#products-split-by-an-option-list).

## Related articles

- [Attributes & sections](./attributes.html)
- [Country lists](./country-lists.html), for attributes that hold countries
- [Filter the product list by an Option list](/en/products/product-list.html#filter-by-an-option-list)
- [Import products](/en/import/import-products.html)
- [Option lists in a template](/en/channels/templates/data.html#option-lists)
