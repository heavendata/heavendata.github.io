---
title: "First steps"
description: "From an empty account to your first product: create a product type from the ready-made list, review what it created, add a product, publish it and show its data in the product list."
sidebar:
  order: 2
---

A new account looks empty until it has a product type. This guide takes you from there to your first product: you create one product type from the ready-made list, look at what it created, add a product by hand, publish it and show its data in the product list. If you chose [Standard setup](./setup-options.html#standard-setup), your account already has the product type *General products* and you can start at [Add your first product](#add-your-first-product).

## How product data is structured

heavendata stores product data in a structure you define. Two things make it up:

- **Attributes** are the fields that hold product data: *Name*, *Color*, *Description*, *Size*. Every attribute belongs to one **section**, a named group that becomes a heading in the product editor, such as *General* or *Weight and dimensions*.
- **Product types** say which attributes a kind of product has, and how its product variants are organized. Every product has exactly one product type. *Name* belongs to every kind of product; *Screen size* belongs to televisions and not to shoes, so it goes on the product type for televisions only.

You can build a product type from a blank one under **Settings → Product types**, and create its attributes and sections on the same page. The faster way is a ready-made product type, which brings its attributes and sections with it. The list, in groups from fashion to vehicle accessories, is on [Ready-made product types](./ready-made-product-types.html).

To decide which product types you need and what goes into them, read [Plan your catalog structure](./plan-catalog-structure.html) first.

## Create a product type from the ready-made list

If you want product names and descriptions in more than one language, add your languages under **Settings → Languages** first and, if you add several, turn on **Default language** for one of them. The attributes *Name* and *Description* are then [created translatable](/en/concepts/product-types.html#whether-name-and-description-are-translatable). Once they are created, you can only change that by replacing the attribute.

1. In the sidebar, open **Settings → Product types** and choose **New product type**.
2. The **New product type** page lists the ready-made product types as cards, in groups. Type what you sell into **Search product types**, for example `shoes`, or scroll to the group.
3. Select the card. The product type's page opens with its name, its attributes and its variant configurations. Nothing is created yet.
4. Delete any attribute marked **New** that you don't need with the trash icon on its row, or rename the product type ([what you see on the page](/en/concepts/product-types.html#choose-its-attributes)).
5. Choose **Create**. The product type is created with its attributes and sections, and the **Product types** list opens.

Now look at what was created:

- **Settings → Attributes & sections** shows the new sections and attributes, with the [roles](/en/concepts/attribute-roles.html) the app needs already assigned.
- **Settings → Product types** shows the new product type. Open it to see which attributes it includes and which variant configurations it has, and to add an attribute with **New attribute**.

Repeat the steps for each kind of product you sell. A second ready-made product type reuses the attributes the first one created and adds only its own. To shape the structure further, read [Optimize catalog structure](./optimize-catalog-structure.html).

## Add your first product

Most accounts import product data from an existing system and enhance it in heavendata. To see the structure work, add one product by hand first.

1. Open **Products** in the sidebar.
2. Choose **New product**. A panel asks you to select the product type.
3. Select the product type you created, or *General products* after Standard setup. If it has more than one variant configuration, select one next; for a single product without product variants, choose **No product variants**.
4. The product editor opens. Fill in some attributes, at least the product name. There is no **Save** button: each change is saved when you leave the field, and the header confirms the first one with **All changes saved**. If it says **1 change not saved** instead, select those words to go to the field, which says why.
5. Decide whether your [channels](/en/channels.html) get the product yet:
   - **Keep it a draft:** choose **Done**. The product list opens, and you can publish the product later.
   - **Publish it:** fill in every field marked `*`, such as the SKU. Then open ⋯ **More actions** next to **Done** and choose **Publish**. If a required value is missing, the message at the top of the page names it, and nothing is published. A product with product variants is [published differently](#publish-a-product-with-product-variants).

To import many products at once, see [Importing data](/en/import.html).

### Publish a product with product variants

In a product with product variants, each product variant is published on its own. For a product created with the variant configuration *Color, then size*:

1. In the product editor, select the **Levels** bar and choose **New color**. Choose the color, then **Create**. The page opens on that color.
2. Open **Levels** again and choose **New size**. Choose the size, then **Create**. The page opens on the new product variant.
3. Fill in the product variant's SKU and every other field marked `*`, including those on the color and on the whole product, which you open from the **Levels** bar too.
4. Open ⋯ **More actions** and choose **Publish or unpublish product variants**. Turn on the toggle of each product variant that is ready, then choose the button that counts them, for example **Publish 1 product variant**. To set a whole level or all product variants in one press, see [Publish or unpublish product variants](/en/products/publish-product-variants.html).

### Published and internal version

Every product has two versions:

- an **internal** version, the one you see and edit in the app;
- a **published** version, the one channels read.

This lets you prepare a product without pushing incomplete data to your channels. The product list shows each product's status:

| Status | Meaning |
| --- | --- |
| Draft | Not visible to channels. No published version exists yet. |
| Published | Visible to channels, with the latest saved changes. |
| Modified | Visible to channels, without the latest saved changes. |
| Partially published | Only some of the product's product variants are visible to channels. |

To give your channels the changes of a modified product, open it and choose **Publish changes**. It updates every product variant that is already published and leaves drafts as they are.

### Show product data in the product list

The product list shows [default columns](/en/products/product-list.html#default-columns) from the start. With a ready-made product type, these are the main image, the SKU, the article number and the product name. To show other attributes, such as the brand, see [Choosing columns](/en/products/product-list.html#choosing-columns).
