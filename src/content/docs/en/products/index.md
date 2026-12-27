---
title: "Products"
description: "Find, edit and publish products — one at a time or four hundred at once."
sidebar:
  order: 0
  label: "Overview"
---

The day-to-day work of maintaining a catalog: finding the products that need
attention, editing them, and getting them into a publishable state.

Most tasks start from the [product list](/en/products/product-list.html).

| To | See |
| --- | --- |
| Choose which product variants of a product your channels get | [Publish or unpublish product variants](/en/products/publish-product-variants.html) |
| Set, clear or transform attribute values on many products at once | [Bulk edit](/en/products/bulk-edit.html) |
| Copy the values of one attribute into another on many products | [Copy values between attributes](/en/products/copy-values-between-attributes.html) |
| Mark products for your own work, and find them again | [Tags](/en/concepts/tags.html) |
| See or change a product variant's prices | [Edit a product variant's prices](/en/products/product-variant-prices.html) |
| Take products you no longer sell out of your current products without losing their data, bring them back or delete them | [Archive products](/en/products/archive-products.html) |

If you are looking
for what a field or a product type *means* rather than how to change it, see
[Concepts](/en/concepts.html).

## A product's tags

The **Tags** section of the product editor shows the [tags](/en/concepts/tags.html) your team has put on the product. To add one, click the field and pick it; to remove one, click the **×** on it. To tag many products at once, use the [product list](/en/products/product-list.html#add-or-remove-tags).

- **Each change applies at once,** also on a published product. There is nothing to publish, because [tags aren't product data](/en/concepts/tags.html).
- **To create a tag,** type a name that no tag has and choose **Create tag**. You need the permission **Manage tags**.
- **Tags belong to the whole product.** On a product variant, the section shows the product's tags with a link to edit them there.

The tags of an [archived product](/en/products/archive-products.html) can be read but not changed. Unarchived, the product has them again, except tags deleted in the meantime. A duplicate of a product starts without tags.

## What refuses a publish

A product variant can't be published while:

- a **Required** attribute [has no value](#required-attributes),
- an attribute that holds several items has at least one, but [fewer than its **Minimum count**](#minimum-count),
- a value doesn't match its attribute's [value format](/en/concepts/attributes.html#value-formats),
- a value that must be unique is already in use, or
- a file in a field didn't finish uploading.

A value set on the product counts for each of its product variants. A missing value or too few items never stops you from saving: you can save an unfinished product, for example while you add its images one at a time, and complete it before you publish. A value that a [value format](/en/concepts/attributes.html#where-a-value-is-refused) refuses is different: the product editor doesn't save it.

The same check runs however the product is published: from the product editor, with **Publish** on the [product list](/en/products/product-list.html) for one product or a selection, and by an import that publishes. A bulk edit that [changes published products too](/en/products/bulk-edit.html#change-published-products-too) is different: it doesn't check **Required** attributes or a **Minimum count**. The same goes for [copying values between attributes](/en/products/copy-values-between-attributes.html#change-published-products-too) with that option.

### Required attributes

An attribute is **Required** for a product variant when that is its [requirement level](/en/concepts/product-types.html#requirement-levels) in the product's product type. [Required attributes](/en/concepts/attributes.html#required-attributes) lists the places to set it. The product editor [marks these fields](#which-fields-the-product-editor-marks).

A text counts as a value when it is not empty, a measurement set when it has every one of its measurements, and an attribute that holds several items, such as **Assets**, when it holds at least one.

| The **Required** attribute is | To be published, the product variant needs |
| --- | --- |
| Not translatable | A value. |
| Translatable, and no language is a [required language](/en/concepts/languages.html#required-languages) | A value in at least one language. |
| Translatable, and one or more languages are required | A value of its own in each required language. A value in a language's [fallback language](/en/concepts/languages.html#fallback-languages) doesn't count. An **Option list** holds the same options in every language, so one chosen option is enough. |

**An attribute whose last item is removed has no value.** If **Images** is **Required** and you remove every image from a published product in the product editor, channels keep getting the product with its images, and its next publish is refused until you add one.

**The refusal names the attribute and each required language the value is missing in.** For a product without product variants, the product editor says for example:

`Couldn't publish Trail Runner. Short title isn't set in English (United States) on Trail Runner. Set it there, then publish again. Nothing was published.`

The product list says it in a shorter form: `"Short title" needs a value in English (United States).`

Both messages name the attribute by its label in your working language, or by its name if it has no label in that language. The log file you get after publishing a selection names it by its code. If the attribute was added after you loaded the page, the product editor says *A field that isn't on this page* instead. Reload the page to see the field, then fill it in.

With several languages missing, the message lists them, in the product editor for example: `… isn't set in English (United Kingdom) or English (United States) on …`. For an attribute that is not translatable, and for an **Option list**, it names no language. An import run's log files name the missing languages too: *This field needs a value in English (United States).*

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

In a **Minimum count** refusal, the product list's message and the log file you get after publishing a selection name the attribute by its code.

## Which fields the product editor marks

On the product and on each product variant, the product editor marks each attribute whose [requirement level](/en/concepts/product-types.html#requirement-levels) in the product's product type is **Required** or **Recommended**. The mark stands after the attribute's name, for asset attributes too.

| After the name | Requirement level | What it means for publishing |
| --- | --- | --- |
| `*` | **Required** | The product variant can't be published without a value. |
| `(recommended)` | **Recommended** | A value is asked for, but a missing one doesn't refuse the publish. |
| Nothing | **Optional** | No value is asked for. |

**On a translatable attribute, the mark also depends on your [working language](/en/concepts/languages.html#working-language)** and can change when you switch it:

- **While a language is a [required language](/en/concepts/languages.html#required-languages),** a **Required** attribute shows `*` only in the required languages. In a language set to **Recommended** it shows `(recommended)`, and in one set to **Optional** no mark. The publish is still refused while a required language has no value.
- **While no language is required,** a **Required** attribute shows `*` in every language, but a value in any one of them is enough to publish. The mark stays after one language has a value.
- **A Recommended attribute** shows `(recommended)` in each language set to **Required** or **Recommended**. While every language is set to **Optional**, it shows it in all of them.

A translatable **Option list** holds the same options in every language, so its mark doesn't change.

Some **Required** text fields also show the error `Required.` when you leave them empty, on a translatable attribute only while your working language is a required language. Not every empty field shows it, so go by the mark.
