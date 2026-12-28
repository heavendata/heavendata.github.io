---
title: "Country lists"
description: "Use a Country list attribute for a product's country of origin or sales countries. Products store ISO country codes, and people read the countries' names in their language."
sidebar:
  order: 1.9
---
A **Country list** is an attribute type whose value is one or several countries, such as a country of origin or the countries a product may be sold in. Products store each country's **code**, such as `DE`. People read its **name** in their [working language](./languages.html#working-language): *Germany (DE)* in English, *Deutschland (DE)* in German. heavendata knows the names, so you don't enter or translate them. The [brand portal](/en/brand-portal/overview.html#product-data-in-the-portals-language) shows the codes.

A new Country list offers every country and lets a product hold one.

## Create a Country list

1. Open the page where you create attributes: a product type, **Common attributes**, a section or a custom entity ([Create and change attributes](./attributes.html#create-and-change-attributes)).
2. Choose **New attribute → Country list**. Enter a **Name** and a **Code** on the **General** tab.
3. On the **Settings** tab, set how many countries a product can hold ([Settings](#settings)).
4. On the **Countries** tab, add the countries to choose from, or leave the field empty to offer every country.
5. On the **Export** tab, choose what exports write ([What an export writes](#what-an-export-writes)).
6. Choose **Done** and save the page.

An attribute's type can't be changed later. If a **Text** attribute already holds your countries, create a Country list and [import the values](#import-countries) into it.

## Codes and names

**The codes are the 249 two-letter codes that ISO 3166-1 assigns** (alpha-2, as of December 8, 2026). `UK`, `EU` and `XK` aren't among them: the United Kingdom is `GB`. If you need such a code, use a **Text** attribute without a [value format](./attributes.html#value-formats).

**You can't change a country's name.** If you need your own wording, use an [Option list](./option-lists.html) instead. If a language has no country names of its own, the names of its base language are used (German for `de-CH`), otherwise the English ones.

## Settings

| Setting | Tab | What it does |
| --- | --- | --- |
| **Minimum count (optional)** | **Settings** | How many countries a product holds at least, once it holds any. A product variant with fewer can't be published, and a custom entity record with fewer can't be saved. To demand a value at all, make the attribute [required](./attributes.html#required-attributes). |
| **Maximum count (optional)** | **Settings** | How many countries a product holds at most. A new attribute starts with 1. Leave it empty for no limit. |
| **Countries to choose from (optional)** | **Countries** | The countries that can be added to a product or record, in the app, by an import and through the [heavendata API](/en/api.html). Empty means every country. |
| **Countries in exports** | **Export** | Which columns an export writes. See [What an export writes](#what-an-export-writes). |

A Country list has no **Translatable** setting, because its value is the same in every language. It can't split products into [product variants](./product-variants.html).

## Choose countries

With a **Maximum count** of 1, the field is a drop-down list. Otherwise it takes several countries.

**To add several countries quickly, type a code and press Enter**, then type the next one. The country whose code you typed comes first in the list, so `de` and Enter add Germany. You can also type a part of the name.

In a drop-down list, what typing does depends on how many countries the attribute offers:

- **More than 20:** the list has a search field, which finds codes and names in the same way.
- **20 or fewer:** typing jumps to a country by its name, so `de` can choose Denmark. Pick the country from the list instead.

To change many products at once, select them in the [product list](/en/products/product-list.html) and open [**Bulk edit**](/en/products/bulk-edit.html). It offers **Add countries**, **Remove countries** and **Replace countries**, or only the last two if **Maximum count** is 1.

## Offer fewer countries

**Removing a country from Countries to choose from changes no product or record.** Those that hold the country keep it, and can still be saved and published. Their field marks it **Not offered**. Once you remove it from the field, you can't add it again.

If products should no longer hold the country, take it off them first, because filters and **Bulk edit** offer only the countries to choose from:

1. In the product list, [filter](/en/products/product-list.html#filter-by-a-country-list) the attribute with **Includes any of** and the country, and select all products found.
2. Open **Bulk edit** and use **Remove countries** with the country. To change what channels get too, select **Apply changes to published products**.
3. Open the attribute, remove the country on the **Countries** tab, and save.

For an attribute of a custom entity, do the same in the list of its records. Records aren't published, so there is nothing to apply.

## What an export writes

**Countries in exports**, on the attribute's **Export** tab, sets which columns an export writes. The examples show the same product as a CSV file. It holds Germany and Switzerland. The attribute's code is `markets`, its countries to choose from are Germany, Austria and Switzerland, and the account's languages are German (`de-DE`) and English (`en-US`).

### Code

One column with the codes, named after the attribute's code. Choose it for a system that reads ISO codes.

```csv
sku;markets
"SHIRT-1";"DE|CH"
```

### Code and name

The codes, and one column of names per language. A new attribute starts on this setting.

```csv
sku;markets;markets._name.de-DE;markets._name.en-US
"SHIRT-1";"DE|CH";"Deutschland|Schweiz";"Germany|Switzerland"
```

### Name

Only the names, one column per language. Choose it for a file that people read.

```csv
sku;markets._name.de-DE;markets._name.en-US
"SHIRT-1";"Deutschland|Schweiz";"Germany|Switzerland"
```

### One yes/no column per country

One column for each country to choose from, in the order of the **Countries** tab.

```csv
sku;markets.DE;markets.AT;markets.CH
"SHIRT-1";1;0;1
```

If the attribute offers every country, this writes 249 columns, ordered by code. A country that a product holds but the attribute no longer offers has no column.

### Rules for every setting

- Several countries in one cell are separated by `|`, or by the **Value separator** a channel's CSV format sets. JSON writes a list instead: `"markets": ["DE", "CH"]`.
- A CSV file writes yes as `1` and no as `0`, an Excel file `TRUE` and `FALSE`, and JSON `true` and `false`.
- A product that holds no country has empty cells in all these columns.

### Choose another setting for one export

| Export | Where you choose | What applies at first |
| --- | --- | --- |
| [Product export](/en/products/product-list.html#exporting-products) and [custom entity export](./custom-entities.html#export-records) | **Countries in this export**, on the **Country lists** tab of the export window | **Each attribute's own setting** |
| A [feed of a channel](/en/channels/setup-custom-product-feed.html#country-lists-in-a-feed) | **Countries in this feed**, on the **Country lists** tab of **Edit file settings** | **Code** in a new feed |

The choice applies to the Country list attributes of that export or feed. In a feed, [some columns keep a format of their own](/en/channels/setup-custom-product-feed.html#country-lists-in-a-feed). To write code and name together in one column of a feed, or to give one column its own separator, use the node [**Option list to text**](/en/channels/setup-custom-product-feed.html#write-one-option-list-or-country-list-its-own-way).

## Import countries

Every column an export writes can be imported again, whichever setting wrote it. The one exception is a column that holds code and name together, which the node [**Option list to text**](/en/reference/pipeline-nodes.html#option-list-to-text) can write. To copy the exact values, export the codes: yes/no columns can't empty the attribute, because a product without countries has empty cells there, and those change nothing.

**An import never adds a country to the countries to choose from.**

### Which columns you can map

A Country list offers several fields under **Fields to import into**. For the attribute *Markets* with the code `markets`:

| Field | What a cell holds | Column mapped automatically |
| --- | --- | --- |
| **Markets** | Codes, separated by `\|` | `markets` |
| **Markets (name, de-DE)**, one per language | Names in that language, separated by `\|` | `markets._name.de-DE` |
| **Markets (country DE)**, one per country to choose from | `no`, `n`, `0`, `false` or `-` removes the country from the product. Other words add it, **even `nein`**. The product's other countries stay. An empty cell changes nothing. | `markets.DE` |

If the file separates countries by another character than `|`, set it as the **Value separator** under **Data format** in the import's [Map columns step](/en/import/import-products.html#2--map-columns). Letter case makes no difference: `de` is stored as `DE`, and `deutschland` finds Germany.

**A file with country names needs the field of their language.** A column that holds *Deutschland* belongs on **Markets (name, de-DE)**, not on **Markets**, which takes only codes. In an import you start yourself, the **Map columns** step suggests the field for names if the names of a language match more of the column's values than the codes do. It checks about the first 200 rows. Choose the field yourself in these cases:

- **The suggestion is tagged Earlier import.** It repeats the field that the column had in your last import.
- **You changed the Value separator.** The step made its suggestions before that. You can also select **Clear all mappings** and then **Auto map**, which suggests every column again.
- **You map a [data source](/en/import/data-sources.html).** Its mapping goes by the column's name only.

A name copied from the app can differ from the one an import knows, because the app uses your browser's spelling. If an import doesn't find a name, use the country's code, or the name an export writes.

### When a file has several of these columns

- **If the codes are mapped, they decide.** The name columns are then ignored.
- **Without codes, all name columns have to name the same countries.** A cell that is empty in one language and filled in another counts as a difference.
- **Yes and no are applied last,** to the countries the codes or names set, or to those the product already has.
- **When you map columns yourself, map either the codes, or the names and yes/no columns.** The mapping refuses a name or yes/no column while the codes are mapped, and the other way round, also in a [data source](/en/import/data-sources.html). Only the mapping that an import you start yourself suggests can hold them together.

An empty codes cell removes all countries from the product. So do name cells that are all empty.

### Countries an import refuses

If one country in a row can't be imported, none of the row's countries are, and the run's log file says why:

| The file has | The log file says | What to do |
| --- | --- | --- |
| A two-letter code that no country has | `No country has the code "UK".` | Use the ISO code, such as `GB`. |
| A country the attribute doesn't offer | `This field doesn't offer the country "FR".` | Correct the value, or add the country to the countries to choose from. |
| A name in the codes column | `… holds "Germany", which is a country's name, not its code. Send its code, "DE".` | Use the code, or map the column to the field for names in its language. |
| Another value in the codes column, such as `DEU` or `D` | `This value isn't a two-letter ISO country code.` | Use the two-letter code. |
| A name that isn't a country's name in the column's language | `No country has the name "Deutschlnd" in German (Germany).` | Correct the name, or use the code. |
| Name columns that give different countries | `This field's name columns give different countries.` | Make each language's name give the same country. |
| More countries than **Maximum count**, or for a record fewer than **Minimum count** | `This field has 2 entries, and allows at most 1.` | Correct the number of countries, or change the attribute's setting. |

A country that the product or record already holds is always accepted, also if the attribute no longer offers it.

What happens to the rest of the row depends on what you import:

- **Products:** the product keeps its countries, and the row's other values are imported.
- **Custom entity records:** the same, except in these cases, where **the whole row isn't imported**:
  - The codes column holds a name, such as `Germany`, or a value that isn't two letters long.
  - The codes or names give more countries than **Maximum count**, or fewer than **Minimum count**. If yes/no columns do, the record keeps its countries, and the row's other values are imported.
  - The record is new, and the attribute is **Required**.

A product with fewer countries than **Minimum count** is imported, but can't be published.

## Related articles

- [Attributes & sections](./attributes.html)
- [Option lists](./option-lists.html)
- [Filter the product list by a Country list](/en/products/product-list.html#filter-by-a-country-list)
- [Import products](/en/import/import-products.html)
- [Country lists in a template](/en/channels/templates/data.html#country-lists)
