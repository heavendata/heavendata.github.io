---
title: "Export settings and prices"
description: "Send your attributes, attribute sections, languages, image variants, categories, price lists and product variant prices to another system as a feed, or download them once. Every field of each file."
sidebar:
  order: 4
---

You can export your account's settings and prices as well as its products, in two ways:

- **As a feed of a channel**, which delivers the file again and again, for example every night to an FTP server.
- **As a one-time download**, with **Export** on the page where you manage them.

A download always has every field. In a feed you choose the fields.

## What you can export

| Export | One row for each | Download it under | Order of the rows |
| --- | --- | --- | --- |
| **Attributes** | [Custom attribute](/en/concepts/attributes.html) | **Settings → Attributes & sections → Attributes list** | By section name, then in the order of the section |
| **Attribute sections** | Attribute section | **Settings → Attributes & sections** | By name |
| **Languages** | [Language of your account](/en/concepts/languages.html) | **Settings → Languages** | By language code |
| **Image variants** | [Image variant](/en/assets/asset-variants.html) | **Settings → Assets → Image variants** | By name |
| **Categories** | [Category](/en/concepts/categories.html), in every category tree | **Settings → Categories** | A parent category before its subcategories, siblings by sort index |
| **Price lists** | [Price list](/en/concepts/price-lists.html) | **Settings → Price lists** | By name |
| **Product variant prices** | Published [price of a product variant](/en/products/product-variant-prices.html) | **Products** | By product |

## Create a feed

This example sends all your attributes to your own FTP or SFTP server every day. For another export, choose it in step 3. For another [publishing method](/en/channels/setup-custom-product-feed.html#publishing-methods), only step 6 differs.

1. Open **Channels**, choose **New channel**, then the **Feed** card, and select **Create**.
2. Under **General**, enter a **Name** and set **Frequency** to **Daily**.
3. Under **Feeds**, choose **New feed**, then **Attributes**.
4. Open the feed with **Edit** and choose its columns. A feed without any writes empty records.
   - **For every field,** choose **Edit file settings**, turn on **Add attributes the mapping doesn't use**, and select **Done**. Each column is named as in the **Code** column of the [tables below](#attributes), such as `section_name`.
   - **For some fields,** choose them under **Add fields**. In CSV and JSON, a column's name then starts with `data.`, such as `data.section_name`, until you change it: select the name to do so.
5. Under **Format**, choose **CSV**, **Excel** or **JSON**.
6. Under **Publishing**, choose **File transfer**. Choose the **Protocol**, and enter the **Host name**, **Username** and **Password** of your server.
7. Select **Create**.

To deliver the first file right away, open the channel and choose **Run now** in the **More actions** menu (⋯).

**Every run writes every record.** These feeds have no filter. A change to your settings is in the file from the next run on; a changed price is in it once the product is published.

A [template channel](/en/channels/templates.html) can't read settings or product variant prices as its records. It exports products or the records of a custom entity.

## Download once

These steps are for the six exports under **Settings**. Product variant prices are downloaded from the product list instead: see [Exporting prices](/en/products/product-list.html#exporting-prices).

1. Open the page from the [table above](#what-you-can-export). To export only some rows, set a filter or select them first.
2. Choose **Export** in the **More actions** menu (⋯) in the header.
3. Choose which rows to export:

   | Option | Exports |
   | --- | --- |
   | **All** | Every row |
   | **‹n› filtered** | The rows the list shows with its filters and its search. Available once you set one |
   | **‹n› selected** | The rows you selected. Available once you select one |

   For **Categories** you choose category trees, and the file has every category in each of them.

4. Choose **Excel** or **CSV** under **Format**, and select **Export**.
5. When the export is complete, select **Download ‹file name›**.

The file also has the columns that are hidden in the list.

## How values are written

| Value | In CSV | In Excel | In JSON |
| --- | --- | --- | --- |
| Yes or no | `1` or `0` | `TRUE` or `FALSE` | `true` or `false` |
| A number with decimals, such as `price` | `89.90`. In a feed, `89,90` if the channel's [**Decimal separator**](/en/channels/setup-custom-product-feed.html#comma-separated-values-csv) is `,` | A number cell | A number |
| Several values, such as `roles` | Joined by `\|`, unless you change the channel's **Value separator** | Joined by `\|` | A list |
| A text in several languages, such as `label` | One column for each language of your account, such as `label.en-US` and `label.de-DE`. A missing text is filled from the [fallback language](/en/concepts/languages.html#fallback-languages) | One column for each language. A missing text stays empty | An object with one entry for each language that has a text, and `_type` with the value `i18nvalue`. `null` if no language has a text |
| Date and time, in UTC | `2026-12-01T00:00:00+00:00`, unless you change the date format | A date cell | An object whose `value` is the date and time: `{"_type":"datetime","value":"2026-12-01T00:00:00.000+00:00"}` |

## Attributes

| Field | Code | What it holds |
| --- | --- | --- |
| ID | `id` | The attribute's ID. It never changes |
| Code | `code` | The attribute's code |
| Name | `name` | The attribute's name |
| Label | `label` | The label, in each language |
| Description | `description` | The attribute's [help text](/en/concepts/attributes.html#help-text), as entered on its **General** tab |
| Type | `type` | The type as a code, such as `system.plaintext` for text or `system.number` for a number |
| Required | `required` | Whether the attribute is required |
| Internal | `internal` | Whether it is an internal attribute, which the brand portal never shows |
| Translatable | `translatable` | Whether it can hold a value in each language |
| Roles | `roles` | The attribute's roles |
| Section ID | `section_id` | The ID of the attribute section it is in |
| Section name | `section_name` | The name of that section |
| Section label | `section_label` | The label of that section, in each language |

## Attribute sections

| Field | Code | What it holds |
| --- | --- | --- |
| ID | `id` | The section's ID, the same as `section_id` of its attributes |
| Name | `name` | The section's name |
| Label | `label` | The label, in each language |

## Languages

| Field | Code | What it holds |
| --- | --- | --- |
| Language code | `language_code` | The language's code, such as `en-US` |
| Custom language codes | `custom_language_codes` | The extra codes an import accepts for the language |
| Fallback language | `fallback_language` | The code of its fallback language |
| Required | `required` | Whether the language is required |
| — | `requirement_level` | `Required`, `Recommended` or `Optional`. Not offered under **Add fields**: it is in a download, and in a feed with **Add attributes the mapping doesn't use** turned on |
| Default | `default` | Whether it is the default language |

## Image variants

| Field | Code | What it holds |
| --- | --- | --- |
| Name | `name` | The image variant's name |
| Key | `key` | Its key, as in the asset URL |
| Width | `width` | The width in pixels, empty if none is set |
| Height | `height` | The height in pixels, empty if none is set |
| Resize mode | `resize_mode` | `Contain` or `Cover` |
| Crop position | `crop_position` | The part of the image that is kept, such as `Center` or `TopLeft` |
| File format | `file_format` | The format as a media type, such as `image/png`, empty if none is set |

## Categories

| Field | Code | What it holds |
| --- | --- | --- |
| ID | `id` | The category's ID |
| Key | `key` | The category key, empty if it has none |
| Name | `name` | The category's name |
| Parent category key | `parent_category_key` | The category key of its parent category. Empty for a top-level category, and when the parent category has no key |
| Path | `path` | The names from the top-level category down to this one, as several values: `Clothing\|Shirts\|Polo` in CSV |
| Sort index | `sort_index` | Its [place among all categories](/en/concepts/categories.html#order-and-sort-index) of your account |
| Category tree name | `category_tree_name` | The name of the category tree it is in |
| Primary | `primary` | Whether that category tree is primary |

## Price lists

| Field | Code | What it holds |
| --- | --- | --- |
| ID | `id` | The price list's ID. It never changes |
| Name | `name` | The price list's name |
| External IDs | `external_ids` | Every external ID with its system in front, as several values: `erp:4711\|shop:S-1` in CSV |
| Currency code | `currency_code` | The currency, such as `EUR` |
| Type | `type` | The type, empty if it has none |

## Product variant prices

The file has one row for each published price, so a product variant with prices in three price lists has three rows. A product without product variants has its prices on the product itself, and its rows are written the same way.

| Field | Code | What it holds |
| --- | --- | --- |
| Variant ID | `variant_id` | The ID of the product variant |
| Product ID | `product_id` | The ID of the product |
| *(your identifier attribute)* | Its attribute code, such as `product_sku` | The value that identifies the product variant, such as the SKU. Left out if your account has no identifier attribute |
| Price list | `price_list` | The price list's name |
| Price list external IDs | `price_list_external_ids` | The price list's external IDs, written as in [Price lists](#price-lists) |
| Currency code | `currency_code` | The price list's currency |
| Price list type | `price_list_type` | The price list's type |
| Price | `price` | The amount |
| Sale price | `sale_price` | The sale price, empty if there is none |
| Valid from | `valid_from` | The first day the price is valid, as a date and time in UTC. A day set in the product editor is the start of that day. Empty if it has no start |
| Valid until | `valid_until` | The last day the price is valid, written the same way, so count the whole last day. Empty if it has no end |

To export prices together with the other data of a product, map **Prices** in a [product feed](/en/channels/setup-custom-product-feed.html#which-fields-you-can-map).

## Related articles

- [Custom product feeds](/en/channels/setup-custom-product-feed.html): the steps of a channel in detail
- [Saving a channel before Publishing is complete](/en/channels/setup-custom-product-feed.html#saving-a-channel-before-publishing-is-complete)
- [Record keys](/en/reference/record-keys.html): the keys of an exported product or custom entity record
