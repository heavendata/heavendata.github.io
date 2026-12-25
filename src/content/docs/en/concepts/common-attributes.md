---
title: "Common attributes"
description: "Common attributes are in every product type of your account. How to make an attribute common, set its requirement level, and create one."
sidebar:
  order: 4
---

A common attribute is in every product type of your account, including the ones you create later. Use common attributes for what every product has, such as a name or an SKU: you set the attribute up once instead of including it in each product type.

## Make an attribute common

1. In the sidebar, open **Settings → Common attributes**. The page lists every section of your account with its attributes.
2. On the attribute's row, choose the [requirement level](./product-types.html#requirement-levels) **Required**, **Recommended** or **Optional**. Any of the three makes the attribute common, and the level applies in every product type. If **Required** is turned on for the attribute itself, the row offers only **Required** and **Not included** ([Required attributes](./attributes.html#required-attributes)).
3. Choose **Save**.

If your account does not have the attribute yet, choose **New attribute** in the section it belongs to, or **New section** first. A new attribute is included as **Optional**, or as **Required** if you turn on **Required** in its window, so it is common as soon as you save.

To stop an attribute being common, set it to **Not included** and choose **Save**. A product type keeps the attribute if it

- included it before it became common,
- was created from a ready-made product type that brings it,
- splits products by it in a [variant configuration](./product-types.html#variant-configurations), or
- is a duplicate of a product type that keeps it.

It then has the level set on that product type's own page, or **Optional** where none was set, unless **Required** is turned on for the attribute itself. The other product types no longer include it. To take the attribute out of one that keeps it, set it to **Not included** on that product type's page. If a variant configuration there splits by it, change the variant configuration first.

## What a common attribute changes on a product type's page

- The attribute is marked **Common**. Its requirement level is shown there and can only be changed on **Common attributes**.
- A section that holds a common attribute can still be [moved](./product-types.html#change-move-or-delete) on a product type's page, and its other attributes can still get a requirement level. Nothing else about the section and its attributes can be changed there. Make those changes on **Common attributes**.

## What Save saves

The page works like a [product type's page](./product-types.html#attribute-sections): you can also change, move and delete attributes and sections here, and nothing is saved until you choose **Save** ([What Save saves](./product-types.html#what-save-saves)).

## Related articles

- [Product types](./product-types.html) — attributes for one kind of product
- [Attributes & sections](./attributes.html) — what an attribute and a section are
- [Optimize catalog structure](/en/start/optimize-catalog-structure.html)
