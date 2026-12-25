---
title: "Archive products"
description: "Take products or product variants you no longer sell out of the product list without losing their data, and view, export, unarchive or delete them later."
sidebar:
  order: 4
---

Archive a product, or some of its product variants, when you no longer sell it but want to keep its data. Your [channels](/en/channels.html) stop getting it, it leaves the product list's **Latest saved data**, and nobody can change it. Archiving deletes nothing, and you can [unarchive](#unarchive) the product at any time.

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
   - **Archive product variants** opens a window where you tick the product variants to archive, or a level, such as a color, to archive it with everything below it. Confirm with the button that counts them, for example **Archive 2 product variants**. The rest of the product stays as it is.

After **Archive product**, the page shows the archived product. Archiving every product variant archives the whole product.

## Archive many products

1. On the [product list](/en/products/product-list.html), select the products. To archive product variants instead, turn on **List product variants** first and select those.
2. Click **Actions** and choose **Archive**.
3. Check the number in the question and confirm, for example with **Archive 3 products**.

## What archiving does

- **What is published is unpublished.** Channels and the [brand portal](/en/brand-portal/overview.html) stop getting it.
- **The data is kept as it was saved:** every value in every language, the assets, the categories and the prices.
- **It counts as gone for everything that works with your current products:** the list's search, filters and counts under **Latest saved data**, feeds and exports of the latest saved data, the products in the heavendata API, and [imports](#imports-and-archived-products).
- **Its product type and variant configuration can't be deleted** while the archived product uses them.

**Fields that refer to the product:** if it was published, archiving removes it from every field that refers to it, on products and on records of a [custom entity](/en/concepts/custom-entities.html), just as unpublishing does. Unarchiving doesn't bring those references back. References to a product that wasn't published are kept.

**When a published product or a custom entity record uses it in a required field,** what happens depends on where you archive it:

- **On the product's page,** the app asks first and names what uses it. If you confirm, the published products that use it are unpublished too, and the field is emptied on the records.
- **With Actions on the product list,** that product is not archived, and the others are. The job's log file names it and says why.

## Find and view archived products

On the product list, open the **Latest saved data** menu in the list toolbar, beside the language picker, and choose **Archived**. The list then shows only archived products; see [Archived products in the list](/en/products/product-list.html#archived-products-in-the-list).

Click a product to view it. Its status is **Archived**, and you can read every value but change none. To build a new product from it, choose **Duplicate** in the row's ⋯ menu; the copy isn't archived.

**If only some product variants are archived,** the product is in both lists: **Archived** shows the archived product variants, **Latest saved data** the others. A link at the top of each product page, such as **3 archived product variants**, opens the other one.

## Unarchive

An unarchived product comes back as a draft, with its data as it was. It is never published by unarchiving: [publish](/en/products.html#what-refuses-a-publish) it when channels should get it again.

| To unarchive | Do this |
| --- | --- |
| A whole product | On its page, click **Unarchive product**. |
| Some product variants of a product | On its page, open ⋯ **More actions** and choose **Unarchive product variants**. If only some of its product variants are archived, **Unarchive product variants** is the button at the top of the page. |
| One row of the list | Under **Archived** on the product list, open the row's ⋯ menu and choose **Unarchive**. |
| Many products or product variants | Under **Archived** on the product list, select them, click **Actions** and choose **Unarchive**. |

On the page of a whole product and on the product list, unarchiving starts at once, without a question.

**Values of attributes deleted since are left out.** The app then says so, for example *"Winter jacket" unarchived as a draft, without its values for 2 attributes removed since it was archived*. A value is left out too if the attribute was replaced by one with the same code that can't hold it.

### If you created a level again in the meantime

Say you archived the color red with its sizes, and later created red again in the same product. Unarchiving then doesn't give you red twice: the two are joined into one level. It keeps the values that the red in **Latest saved data** has now, and holds the sizes of both.

Archiving works the same way: if you archive the new red too, the two are joined under **Archived**, and the values of the red you archive last win.

**Only the same product variant twice is refused,** for example when both reds have the size L. Nothing of that product is moved. Delete the L you no longer need, then try again.

### If the unarchive is refused

When you unarchive many products, the others are still unarchived. The job's log file names each refused one and says why.

| Why it is refused | What to do |
| --- | --- |
| Another product or product variant now has the same value in your [identifier attribute](/en/concepts/attribute-roles.html), usually the SKU | Give the other one another value or delete it, then unarchive again. |
| The product would have the same product variant twice | Delete one of the two, then unarchive again. |
| The product now has another product type or another variant configuration than its archived product variants | Change the product type of the product back, then unarchive again. |
| The rest of the product was deleted, and only some product variants are in the archive | These product variants can't be unarchived. You can still view, export and delete them. |

If you no longer need the archived product, you can delete it instead.

## Delete archived products

**Deleting is permanent.** It removes the archived product with all its data.

- **On the product's page,** open ⋯ **More actions** and choose **Delete product** or **Delete product variants**.
- **On the product list under Archived,** choose **Delete** in a row's ⋯ menu, or select rows, click **Actions** and choose **Delete**.

If only some product variants of a product are archived, this deletes only those; the others stay under **Latest saved data**. The other way round, deleting the product under **Latest saved data** leaves its archived product variants under **Archived**.

## Imports and archived products

**An import doesn't see archived products.** It never changes, publishes or deletes one, and the actions for [products not in the file](/en/import/data-sources.html#products-not-in-any-file) leave them alone.

A row with the identifier of an archived product is treated like a row for a product you never had. If the import may create products, the row creates a new one with the same identifier, and the archived product can then [not be unarchived](#if-the-unarchive-is-refused) until you delete or change the new one. Otherwise the row is skipped.

So if your ERP keeps sending products you archived, take them out of the file, or don't let the import create products:

| Import | Setting |
| --- | --- |
| [From the product list](/en/import/import-products.html#3--import-options) | Leave **Create new products** off. |
| [Data source](/en/import/data-sources.html) | On the dataset's **General** tab, set **Default operation** to **Update existing products only**. |
