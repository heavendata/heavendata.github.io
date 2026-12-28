---
title: "Tags"
description: "What tags are for and when an attribute fits better, how to add tags to products, and how to create, edit, merge and delete tags under Settings → Tags."
sidebar:
  order: 6.5
---

A **tag** is a named mark your team puts on products to find, group and filter them for its own work, such as `Photo missing`, `Summer campaign` or `Check with supplier`. A product can have any number of tags. Every user of your account sees the same tags.

**Tags aren't product data.** Adding or removing one takes effect at once, on a published product too:

- You don't save or publish anything, and the product doesn't show as **Modified**.
- The product's [**Last updated**](/en/products/product-list.html#what-moves-last-updated) date moves. It also moves when you [merge](#merge-tags) or [delete](#delete-a-tag) a tag the product has, but not when you rename one.

The brand portal never shows tags, and a channel sends them only if you set it up to, for example in a [template](/en/channels/templates/data.html#tags).

## A tag, an attribute or a category?

| You want to | Use |
| --- | --- |
| Mark products for your team's own work: a to-do, a campaign, a selection for a feed | A **tag** |
| Say something about the product that customers or other systems need, such as whether it is waterproof | A yes/no [attribute](/en/concepts/attributes.html). Its value is published with the product and can differ between product variants |
| File products into a structure with levels | A [category](/en/concepts/categories.html) |

**A tag belongs to the whole product, never to a single product variant.** Its name is the same in every language.

## Add tags to products

| To tag | Do this |
| --- | --- |
| One product | Open it and pick the tags in its [**Tags** section](/en/products.html#a-products-tags) |
| Many products | Select them in the product list and choose [**Add tags** or **Remove tags**](/en/products/product-list.html#add-or-remove-tags) |
| Products from a file | Import a [column of tag names](/en/import/import-products.html#columns-that-hold-tag-names) |

In the app, you need the permission **Edit products** to add or remove tags. With **Manage tags** as well, you can create a new tag on the way; see [Permissions for tags](/en/organization-settings/user-management.html#permissions-for-tags). An import never creates a tag. It needs its own permission: **Import products** for a file you import from the product list, **Edit data sources** for a [data source](/en/import/data-sources.html).

## Where you can use tags

| Where | What you can do |
| --- | --- |
| Product list | Show the **Tags** column, and [filter](/en/products/product-list.html#filter-by-tags) by tags |
| Channels | [Choose a feed's products by their tags](/en/channels/setup-custom-product-feed.html#choose-products-by-tag) |
| Templates | [Write a product's tags](/en/channels/templates/data.html#tags) into the output |

## Manage your tags

**Settings → Tags** lists your account's tags with their description, what they are available for, and how many products have them. Archived products aren't counted.

You need the permission **Manage tags** to see this page.

### Create or edit a tag

1. Click **New tag**, or click a tag in the list to edit it.
2. Fill in the fields:

   | Field | What it sets |
   | --- | --- |
   | **Name** | What the tag is called. Required. No two tags can have the same name; capital and small letters count as the same. |
   | **Color** | Optional. The color the tag is shown in. |
   | **Description** | Optional. Tells your team what the tag is for. |
   | **Available for** | Optional. Leave it empty: tags can be added only to products. |

3. Click **Create**, or **Save** for a tag you edit.

A new name or color shows on every product at once. Filters that use the tag keep working. Templates, scripts and import files find a tag by its name, so change the name there too: in a [template that tests for the tag](/en/channels/templates/data.html#tags), and in the files you [import tags](/en/import/import-products.html#columns-that-hold-tag-names) from. The same goes for a tag you merge into another or delete.

### Merge tags

Merge tags that mean the same, such as `Sale` and `On sale`. **You can't undo it.**

1. Tick the tags in the list and click **Merge**.
2. Under **Tag to keep**, choose the tag that stays. The tag with the most products is preselected.
3. Confirm with **Merge ‹n› tags**.

The kept tag keeps its name and color. Every product that had one of the other tags now has the kept tag, and the other tags are deleted. A product view or channel that filters by one of them filters by the kept tag from then on. Its result can change, because it now also counts the products that already had the kept tag.

### Delete a tag

Choose **Delete** in the tag's **More actions** menu (⋯), or tick several tags and click **Delete**. The tag is removed from every product, archived ones included. **You can't undo it.**

**Check your channels and product views first.** The confirmation says how many products have the tag, without the archived ones, and names up to three channels that filter by it. A filter keeps the deleted tag, which no product has any more:

| The filter's condition | What it finds after the tag is deleted |
| --- | --- |
| **Includes any of**, with only this tag | No products |
| **Includes all of**, with this tag, alone or among others | No products |
| **Includes none of**, with only this tag | Every product |

Change those filters before you delete the tag, or [merge it](#merge-tags) into another one instead.
