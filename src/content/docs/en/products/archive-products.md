---
title: "Archive products"
description: "Take products or product variants you no longer sell out of your current products without losing their data, and view, export, unarchive or delete them later."
sidebar:
  order: 4
---

Archive a product, or some of its product variants, when you no longer sell it but want to keep its data. Your [channels](/en/channels.html) and the [brand portal](/en/brand-portal/overview.html) stop getting it, and nobody can change it. It is no longer among your current products, which the product list shows as **Latest saved data**. Archiving deletes nothing, and you can [unarchive](#unarchive) the product later, unless something [changed in the meantime that prevents it](#if-the-unarchive-is-refused).

| | Archived | Unpublished | Deleted |
| --- | --- | --- | --- |
| Channels get it | No | No | No |
| Its data is kept | Yes | Yes | No |
| Where you find it | On the product list, under **Archived** | On the product list, among your other products | Nowhere |
| It can be changed | No, not until you unarchive it | Yes | No |
| Imports find it | No | Yes | No |

What you need permission for:

| To | You need the permission |
| --- | --- |
| Archive and unarchive | **Publish products** |
| Open an archived product | **Edit products** |
| Export archived products | **Export products** |
| Delete archived products | **Delete products** |

## Archive one product

1. Open the product and open ⋯ **More actions**.
2. Choose what to archive:
   - **Archive product** archives the whole product with all its product variants. Confirm with **Archive product**.
   - **Archive product variants**, offered on a product with product variants, opens a window. Tick the product variants to archive, or a level, such as a color, to archive it with everything below it. Confirm with the button that counts what you ticked, for example **Archive 2 product variants**. The rest of the product stays as it is.

After **Archive product**, the page shows the archived product. Archiving every product variant archives the whole product.

## Archive many products

1. On the [product list](/en/products/product-list.html), select the products. To archive product variants instead, turn on **List product variants** first and select those.
2. Click **Actions** and choose **Archive**.
3. Check the number in the question and confirm, for example with **Archive 3 products**.

## What archiving does

- **What is published is unpublished.**
- **The data is kept:** every value in every language, the assets, the categories and the prices. If you later delete an asset, a product or a custom entity record that the archived product uses, it disappears from the archived product too.
- **It is left out of everything that works with your current products:** the list's search, filters and counts under **Latest saved data**, feeds and exports of the latest saved data, the products in the heavendata API, and [imports](#imports-and-archived-products).
- **Its product type and variant configuration can't be deleted** while the archived product uses them.

**Fields that refer to the product:** if it was published, archiving removes it from every field that refers to it, on products and on records of a [custom entity](/en/concepts/custom-entities.html), just as unpublishing does. Unarchiving doesn't bring those references back. References to a product that wasn't published are kept.

**When the product is published, and another published product or a custom entity record uses it in a required field,** what happens depends on where you archive it:

- **On the product's page,** the app asks first and names what uses it. If you confirm, the published products that use it are unpublished too, and the field is emptied on the records.
- **With Actions on the product list,** that product is not archived, and the others are. The job's log file says that it is in use, but not by what. To see what uses it, archive it on its page.

:::caution[Unarchive before you change the product type]
If only some product variants of a product are archived and you change the product type of the others, the archived product variants can't be unarchived anymore, not even after you change it back. The app then says that the product was deleted.
:::

## Find and view archived products

On the product list, open the **Latest saved data** menu in the list toolbar, beside the language picker, and choose **Archived**. The list then shows only archived products; see [Archived products in the list](/en/products/product-list.html#archived-products-in-the-list).

Click a product to view it. Its status is **Archived**, and you can read every value but change none. To build a new product from it, choose **Duplicate** in the row's ⋯ menu; the copy isn't archived. **Duplicate** needs the permission **Edit products**.

To export archived products, see [Exporting archived products](/en/products/product-list.html#exporting-archived-products).

**If only some product variants are archived,** the product is in both lists: **Archived** shows the archived product variants, **Latest saved data** the others. Each part has its own page, and a link at the top opens the other one, for example **3 archived product variants** or **4 other product variants**.

## Unarchive

An unarchived product comes back as a draft, with its data as it was. It is never published by unarchiving: [publish](/en/products.html#what-refuses-a-publish) it when channels should get it again.

**If only some product variants were archived,** they come back with their own values as they were. The values they share with the rest of the product, for example a description set on the product, are the ones in **Latest saved data** now.

| To unarchive | Do this |
| --- | --- |
| A whole product | On its page, click **Unarchive product**. |
| Some product variants of a product | On its page, open ⋯ **More actions** and choose **Unarchive product variants**. If only some of its product variants are archived, **Unarchive product variants** is the button at the top of the page. |
| One row of the list | Under **Archived** on the product list, open the row's ⋯ menu and choose **Unarchive**. |
| Many products or product variants | Under **Archived** on the product list, select them, click **Actions** and choose **Unarchive**. |

On the page of a whole product and on the product list, unarchiving starts at once, without a question.

**Values of attributes deleted after the archiving are left out.** The app then says so, for example *"Winter jacket" unarchived as a draft, without its values for 2 attributes removed since it was archived*. A value is left out too if the attribute was replaced by one with the same code that can't hold it.

### If you created a level again in the meantime

Say you archived the color red with its sizes, and later created red again in the same product. Unarchiving then doesn't give you red twice: the two are joined into one level. It keeps the values that the red in **Latest saved data** has now, and holds the sizes of both.

Archiving works the same way: if you archive the new red too, the two are joined under **Archived**, and the values of the red you archive last win.

**If both reds have the same product variant,** for example the size L, the app refuses and moves nothing of that product. Delete the L you no longer need, then try again.

### If the unarchive is refused

When you unarchive many products, the others are still unarchived. The job's log file has a line for each refused one that says why. If the line doesn't name the product, unarchive the products that are still under **Archived** one at a time: the app then names the product with the reason.

| Why it is refused | What to do |
| --- | --- |
| Another product, or a product variant of another product, now has the same value in your [identifier attribute](/en/concepts/attribute-roles.html), usually the SKU | Give the other one another value or delete it, then unarchive again. |
| The product would have the same product variant twice | See [If you created a level again in the meantime](#if-you-created-a-level-again-in-the-meantime). |
| Only some product variants are archived, and the rest of the product was deleted or got another product type since | These product variants can't be unarchived. You can still view, export and delete them. |

## Delete archived products

**Deleting is permanent.** It removes the archived product with all its data.

- **On the product's page,** open ⋯ **More actions** and choose **Delete product**, or **Delete product variants** to delete only some. If only some of its product variants are archived, the page offers **Delete product variants** only.
- **On the product list under Archived,** choose **Delete** in a row's ⋯ menu, or select rows, click **Actions** and choose **Delete**.

If only some product variants of a product are archived, deleting it under **Archived** on the product list deletes only those; the others stay under **Latest saved data**. Likewise, deleting the product under **Latest saved data** leaves its archived product variants under **Archived**.

## Imports and archived products

**An import doesn't see archived products.** It never changes, publishes or deletes one, and the actions for [products not in the file](/en/import/data-sources.html#products-not-in-any-file) leave them alone.

A row with the identifier of an archived product or product variant is treated like a row with a new identifier. If the import may not create products, the row is skipped. If it may, the row brings the product or product variant back a second time:

| The row's article number | What the row creates |
| --- | --- |
| Belongs to a product with product variants that isn't archived, for example because you archived only one of its sizes | A product variant of that product |
| Belongs to no such product, or the row has none | A new product |

The first one stays archived. It [can't be unarchived](#if-the-unarchive-is-refused) while the second one is either of these:

- another product with the same identifier
- a product variant of the same product with the same color and size

So if your ERP keeps sending products you archived, take them out of the file, or don't let the import create products:

| Import | Setting |
| --- | --- |
| [From the product list](/en/import/import-products.html#3--import-options) | Leave **Create new products** off. |
| [Data source](/en/import/data-sources.html) | On the dataset's **General** tab, set **Default operation** to **Update existing products only**. |
