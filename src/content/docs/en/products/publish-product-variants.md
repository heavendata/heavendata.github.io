---
title: "Publish or unpublish product variants"
description: "Choose which product variants of a product your channels get: one at a time, a whole level, or all of them in one press, and publish the saved changes of the ones already published."
sidebar:
  order: 4
---

The **Publish or unpublish product variants** window sets, for each product variant of one product, whether your [channels](/en/channels.html) get it. Nothing changes for your channels until you choose the button at the bottom of the window.

You need the permission **Publish products**. To publish or unpublish many products at once, use **Actions** on the [product list](/en/products/product-list.html#acting-on-a-selection) instead.

## Open the window

| From | How | What the window offers |
| --- | --- | --- |
| The product editor | Open ⋯ **More actions** and choose **Publish or unpublish product variants**, or select the status beside the product's name in the header. The product needs at least one product variant, and must not be archived. | Publish, unpublish, and publish saved changes |
| The product list | Select the product's status in the **Status** column. | Publish and unpublish |

The window lists the product's product variants. When the product is split more than once, for example by color and then by size, the sizes are grouped under each color.

## Publish or unpublish

1. In the **Status** column, set what you want your channels to get:
   - **One product variant:** turn its toggle on to publish it, or off to unpublish it.
   - **Every product variant of a level:** in the level's row, choose **Not published** or **Published** beside **All**.
   - **Every product variant in the list:** in the header of the **Status** column, choose **Not published** or **Published** beside **All**.

   Beside **All**, **Not published** or **Published** is highlighted while every product variant it covers is set that way. When they differ, neither is highlighted.
2. Check the rows you changed. Each says **Will be published** or **Will be unpublished**, and a line under the list says what your channels start or stop getting.
3. Choose the button that counts your changes, for example **Publish 2 and unpublish 1 product variant**. The button appears once you have changed something.

Unpublishing doesn't delete the product variant: channels and the [brand portal](/en/brand-portal/overview.html) stop getting it, and its own data stays in heavendata.

**Unpublishing removes the product variant from every field that refers to it,** on products and on records of a [custom entity](/en/concepts/custom-entities.html). Publishing it again doesn't bring those references back.

When a published product or product variant, or a custom entity record, uses it in a required field, the app asks first and names what uses it:

- **If you confirm,** the published products and product variants that use it in a required field are unpublished too. Choose another value in that field before you publish them again.
- **If you choose Cancel,** nothing in the window is applied, including what you publish in the same step.

## Publish saved changes

A product variant with the status **Modified** is published, but your channels don't have its latest saved changes yet.

To publish the changes of every published product variant of the product, choose **Publish changes** at the top of the product editor. To choose which ones go out, use the window. Only the window opened from the product editor can do this; its **Changes** column names the fields that changed.

1. Tick **Publish changes** on each product variant whose changes should go out. To tick or untick all of them in one press, use the box beside **All** in the header of the **Changes** column.
2. Choose the button that counts them, for example **Publish changes to 3 product variants**.

A product variant whose toggle you turn off has no **Publish changes** box, because it is about to be unpublished.

To start with every box ticked, open the arrow beside **Publish changes** at the top of the product editor and choose **Review changes**. The window then shows only the modified product variants.

## Show only some product variants

In the product editor's window, **Status** above the list filters it: **All**, **Published** or **Modified**, each with its number of product variants. **Published** includes the modified ones. While you filter by **Published** or **Modified**, the rows of the levels show only their name.

**The controls in the column headers change only the product variants the filter shows.** What you set before you filter stays set, and the button counts it even while its row is hidden.

## If the publish is refused

The window stays open, keeps what you set, and says why. When one of the product variants you publish is refused, for example because a required value is missing, none of them is published. Product variants you unpublish in the same step are still unpublished in that case. What a product variant needs is on [What refuses a publish](/en/products.html#what-refuses-a-publish).
