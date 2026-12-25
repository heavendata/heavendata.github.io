---
title: "Products"
description: "Find, edit and publish products — one at a time or four hundred at once."
sidebar:
  order: 0
  label: "Overview"
---

The day-to-day work of maintaining a catalog: finding the products that need
attention, editing them, and getting them into a publishable state.

Most tasks start from the [product list](/en/products/product-list.html). To choose which product variants of a product your channels get, see [Publish or unpublish product variants](/en/products/publish-product-variants.html). To see or change a product variant's prices, see [Edit a product variant's prices](/en/products/product-variant-prices.html). If you are looking
for what a field or a product type *means* rather than how to change it, see
[Concepts](/en/concepts.html).

## What refuses a publish

A product variant can't be published while:

- a **Required** attribute [has no value](#required-attributes),
- an attribute that holds several items has [fewer than its **Minimum count**](#minimum-count),
- a value that must be unique is already in use, or
- a file in a field didn't finish uploading.

A value set on the product counts for each of its product variants. A missing value or too few items never stops you from saving: you can save an unfinished product, for example while you add its images one at a time, and complete it before you publish.

The same check runs however the product is published: from the product editor, with **Publish** on the [product list](/en/products/product-list.html) for one product or a selection, and by an import that publishes.

### Required attributes

An attribute is **Required** for a product variant when that is its [requirement level](/en/concepts/product-types.html#requirement-levels) in the product's product type. The level is set on the product type's page, or on [Common attributes](/en/concepts/common-attributes.html) for every product type. An attribute with **Required** turned on in its own window is **Required** in [every product type that includes it](/en/concepts/attributes.html#required-attributes). A missing value in a **Recommended** or **Optional** attribute never refuses a publish.

A text counts as a value when it is not empty, a measurement set when it has every one of its measurements, and an attribute that holds several items, such as **Assets**, when it holds at least one.

| The **Required** attribute is | To be published, the product variant needs |
| --- | --- |
| Not translatable | A value. |
| Translatable, and no language is a [required language](/en/concepts/languages.html#required-languages) | A value in at least one language. |
| Translatable, and one or more languages are required | A value of its own in each required language. A value in a language's [fallback language](/en/concepts/languages.html#fallback-languages) doesn't count. An **Option list** holds the same options in every language, so one chosen option is enough. |

**An attribute whose last item is removed has no value.** If **Images** is **Required** and you remove every image from a published product in the product editor, channels keep getting the product with its images, and its next publish is refused until you add one.

**The refusal names the attribute and each required language the value is missing in.** For a product without product variants, the product editor says for example:

`Couldn't publish Trail Runner. Short title isn't set in American English (United States) on Trail Runner. Set it there, then publish again. Nothing was published.`

The product editor names the attribute by its label; the product list, and the log file you get after publishing a selection, can name it by its code. With several languages missing, the message lists them: `… isn't set in American English (United States) or British English (United Kingdom) on …`. For an attribute that is not translatable, and for an **Option list**, it names no language. An import run's log files name the missing languages too: *This field needs a value in American English (United States).*

If the message names a language, choose it as your [working language](/en/concepts/languages.html#working-language) first. Then fill in the value, and publish again.

### Minimum count

An **Assets**, **Object reference**, **Option list** or **Country list** attribute can have a **Minimum count** on its **Settings** tab: how many items it holds at least, once it holds any.

| The attribute holds | With a **Minimum count** of 2, publishing is |
| --- | --- |
| 2 items or more | Allowed |
| 1 item | Refused |
| No items | Refused if the attribute is also **Required**, otherwise allowed |

An **Assets** attribute that is **Translatable** is counted in each language on its own: with 2 images in English and 1 in German, publishing is refused. The minimum is not checked in a language that has no images. The refusal doesn't name the language, so check each one by choosing it as your [working language](/en/concepts/languages.html#working-language).

No mark on the field says that items are missing; only the refused publish tells you. In the product editor, for example:

`Couldn't publish. Images holds 1 asset, but takes at least 2 assets. Add more, then publish again. Nothing was published.`

## Which fields the product editor marks

The label of each attribute's field, on the product and on each product variant, shows the attribute's [requirement level](/en/concepts/product-types.html#requirement-levels) in the product's product type. Asset attributes show it too, beside their name.

| After the label | Requirement level | What it means for publishing |
| --- | --- | --- |
| `*` | **Required** | The product variant can't be published without a value. |
| `(recommended)` | **Recommended** | Your team wants a value here, but a missing one doesn't refuse the publish. |
| Nothing | **Optional** | No value is asked for. |

**On an attribute with a value per language, the mark is only about your [working language](/en/concepts/languages.html#working-language)** and can change when you switch it. A **Required** attribute can show `(recommended)` or nothing in a language that isn't required, and the publish is still refused while a required language has no value. The message then names that language.
