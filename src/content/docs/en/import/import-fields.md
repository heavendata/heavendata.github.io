---
title: "Fields an import can set"
description: "Which product fields an import can fill besides your attributes, and how a data source chooses the variant configuration of a new product."
sidebar:
  order: 4
---

**An import can set your custom attributes and the fields below; everything else is read-only.** You
choose the field each column fills when you
[import a file from the product list](/en/import/import-products.html#2--map-columns), or in the mapping of a
[data source's](/en/import/data-sources.html) dataset. Both offer the same fields.

| Field | Key | What the import does with it |
| --- | --- | --- |
| Categories | `categories` | Replaces the product's categories, given as [category keys](/en/import/import-products.html#columns-that-hold-category-keys). |
| Tags | `tags` | Replaces the product's [tags](/en/concepts/tags.html), given as [tag names](/en/import/import-products.html#columns-that-hold-tag-names). |
| Prices | `prices` | Replaces the product variant's prices, and finds or creates their [price lists](/en/concepts/price-lists.html#how-an-import-finds-a-price-list). Plain text or a number mapped straight to the field is ignored: use the node [**Build price**](/en/reference/pipeline-nodes.html#nodes). |
| Delivery windows | `deliverywindows` | **Don't map a column to this field.** A file can't hold delivery windows, and any text in the column removes those the product variant has. |
| Variant configuration | `variantspaceid` | Chooses the [variant configuration](/en/concepts/product-variants.html) of a **new** product, and with it the product type. In a data source, the value is a product type's [key](/en/concepts/product-types.html#a-product-types-key) or ID, or a variant configuration's ID: see [how a data source chooses](#how-a-data-source-chooses-the-variant-configuration). In an import from the product list, the column can hold any values, such as *Shirts*, and you [choose a variant configuration for each](/en/import/import-products.html#several-product-types-in-one-file). |
| Language code | `meta.languagecode` | Names the language of the row's values in columns mapped to a translatable attribute without a language. If no column is mapped to it, or the file lacks the column, they are in [your account's default language](/en/concepts/languages.html#values-without-a-language-in-an-import), or in its only language. |

**Product ID**, **Variant ID**, **Parent variant ID**, **Created**, **Last updated**, **Product type key** and **Product type name** are read-only, so they are never offered as import targets. A custom entity import can set its custom attributes only.

## How a data source chooses the variant configuration

For an import from the product list, see [Several product types in one file](/en/import/import-products.html#several-product-types-in-one-file).

**Only a row that creates a product uses the value in Variant configuration.** A row that updates a product, or adds a product variant to one, ignores it. If several rows of a file make up one new product, the row that creates it decides.

A variant configuration fits a row if the row has a valid value for every attribute it splits by.

| The value | The new product gets |
| --- | --- |
| A product type's key or ID | The variant configuration of that product type that fits the row. If several fit, the one that splits by the most attributes. |
| A variant configuration's ID | That variant configuration if it fits the row. Otherwise, another one of the same product type, chosen as above. |

A row that would create a product is skipped if no variant configuration of the product type fits, or if the value is empty or is none of these.

**If the dataset doesn't map Variant configuration,** new products get the variant configuration chosen in its **Default product type** or, where that one doesn't fit the row, another one of the same product type, chosen as above. Without a default, a row that would create a product is skipped. If the dataset maps a column straight to the field, the default applies only where the file has no such column, or an XML or JSON record leaves the field out. An empty cell doesn't get it. If the mapping has a pipeline, a row also gets the default when the pipeline gives no value.

**To look up the IDs,** use the [heavendata API](/en/api.html): it returns each product type with its ID and the IDs of the variant configurations that split its products. It returns no ID for **No product variants**.
