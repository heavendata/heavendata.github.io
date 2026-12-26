---
title: "Categories"
description: "How categories work: category trees and subcategories, their order, how a product gets its categories, and what an import changes when it maintains your categories."
sidebar:
  order: 6
---

Categories are how you file products: category trees you build once, with subcategories in the order you drag them into. A product can be in any number of categories, in any of your category trees. Attributes describe what a product is; categories say where it belongs. To mark products for your team's own work, use [tags](/en/concepts/tags.html).

## The parts of a category tree

| Term | What it is |
| --- | --- |
| **Category** | A named place to file products. A category has one name, the same in every language of your account. |
| **Category tree** | A top-level category and every category under it. Your account can have as many category trees as you need. |
| **Subcategory** | A category under another one, its **parent category**. A category has at most one parent category and any number of subcategories. |
| **Primary** | A setting on a category tree. The Categories section of a product shows the primary category trees unless you choose to see all of them. |
| **Sort index** | A category's place among all the categories of your account, counted from 1, top to bottom. You never type it; see [Order and sort index](#order-and-sort-index). |
| **Category key** | The identifier a category is known by when data is exchanged with other systems, meant to be read by machines. It's never the category's internal ID. See [Setting a category key](#setting-a-category-key). |

## Building the tree

Your trees are under **Settings → Categories**, which lists your category trees by name, not by sort index. Click a category tree to open its page. **New category tree** opens the page of a new one: enter a name and select **Create**, then add its categories. A new category tree is primary unless you turn **Primary** off.

A category tree's page has two parts, and they save differently:

- **The tree's own name, category key and Primary toggle** are at the top. **Save** stores all three together. **Cancel** takes you back to the list without saving them, and asks first if you changed something.
- **The categories in the tree** are below, in the **Categories** section. Each change there is saved right away, and **Cancel** doesn't undo it.

On a category an import maintains, a rename or a move lasts only until the next run; see [Categories an import maintains](#categories-an-import-maintains).

In the **Categories** section:

- **New category**, beside the section's title, adds a category directly under the tree's top-level category.
- **New subcategory** on a category's row adds a category under it.
- **Drag** a category to move it. Drop it onto another category to make it a subcategory there, or between two categories to put it at that place in the list.
- **Rename** a category with the pencil on its row. It opens the category's settings, where you change the name and select **Save**.
- **Delete** a category with the trash can on its row. A category that still has subcategories can't be deleted: delete its subcategories first. Its products aren't moved to another category; in an export, the deleted category no longer appears among their categories.

**Auto assignment** in a category's settings assigns nothing to products. The categories you pick there are saved and shown on the category's row, but no product gets a category from them, in the app or in an export.

You can delete a category tree only once it holds no categories: with **Delete** on its page, at the right end of the bar with **Save**, or with **Delete** in its row menu on the list.

### Setting a category key

The category key is what an export shows and what an import finds the category by. Fill in **Category key** and select **Save**, either in a category's settings, which the pencil on its row opens, or on a category tree's page. You can also fill it in when you create a category or a category tree.

- **The key is optional.** Empty the field to remove a key.
- **Every key is unique in your account.** Capital and small letters count as different. If another category already uses the key, the app names that category under the field, and nothing is saved.
- **Spaces, tabs and line breaks at the start or end are removed** when you save.
- **Inside a key, spaces are allowed.** Tabs, line breaks, other invisible characters and the percent sign (%) are not: the app says so under the field, and nothing is saved.

Changing or removing the key of a category an import maintains disconnects it from the import. Read [Categories an import maintains](#categories-an-import-maintains) first.

### Order and sort index

The sort index counts the categories of all your category trees in one sequence, without starting again at each tree:

- **Within a tree**, a parent category comes before its subcategories, and sibling categories come in the order you dragged them into.
- **Category trees** come in the order they were created, except that category trees an import maintains come first, in the source system's order. You can't drag a category tree.

Moving a category changes its sort index, and adding a category renumbers every category after it.

## How a product gets its categories

Open the product and go to its **Categories** section. It shows one panel for each primary category tree. **Show all** shows your other category trees as well. Add a category by searching for its name under **Add category**, or pick it in the tree. Remove it with the **×** on its tile. Each change is saved at once; a published product then shows as modified until you publish it again. If an import files your products into categories, its next run replaces the categories you set on a product; see [Categories an import maintains](#categories-an-import-maintains).

Three things to know when you do:

- **Assigning a subcategory doesn't assign its parent category.** A product filed under *Shirts* isn't also filed under *Clothing*. Filtering the product list by *Clothing* still finds it, because that filter includes subcategories.
- **A product and each of its variants have categories of their own.** The Categories section shows the categories of the level you opened, not the ones it inherits. If you open a variant of a product filed under *Shirts*, its Categories section can be empty.
- **In an export, a variant inherits.** A variant's categories are its own plus those of the product and of every level in between. See [the data in a template → Categories](/en/channels/templates/data.html#categories).

To set the categories of many products at once, import a file with a column of category keys; see [Columns that hold category keys](/en/import/import-products.html#columns-that-hold-category-keys).

To find products by category, use **Categories** in the [product list](/en/products/product-list.html) toolbar. It lists every category tree, primary or not, and shows the products in the category you pick or in any of its subcategories.

A product's categories reach an export through a template channel, which reads them as `_categories` — the name, the category key, the sort index and the path of each. See [the data in a template → Categories](/en/channels/templates/data.html#categories). The field list of a product feed in CSV, Excel or JSON doesn't offer them.

To export the category trees themselves, choose **Export** in the **More actions** menu (⋯) under **Settings → Categories**: it writes every category of all, the filtered or the selected category trees to an Excel or a CSV file. The same data is available as a feed: see [Export settings and prices](/en/channels/settings-and-prices.html#categories).

## Categories an import maintains

If an import maintains your categories, each of its runs sets them back to what the source system says. A rename or a drag you make in the app lasts only until the next run: then the category gets its old name back, or moves back. An import of a product file doesn't maintain categories: it only files products into the ones you have, by their [category keys](/en/import/import-products.html#columns-that-hold-category-keys).

**Which categories.** An import finds its categories by their **Category key**: it maintains the categories whose key the source system sends. A key alone doesn't mean an import maintains a category, because you can [set keys yourself](#setting-a-category-key).

**Changing or removing the key of a category an import maintains disconnects it from the import.** The next run finds no category under the old key, so it creates a new category with that key and moves the subcategories the import sends under it. If the import also files products into categories, it files them into the new category and takes them out of the old one. The category whose key you changed keeps its name and parent category, and from then on the import treats it like any category it doesn't send (see the table below).

To undo it before the next run, set the old key back. After a run, the new category holds the old key, so do this:

1. Remove the key from the new category. Until you do, the app refuses the old key as already used.
2. Give the old key back to the category you changed. Do this before the next run, or the import creates yet another category under the old key.
3. Let the import run. It moves the subcategories and products back.
4. Delete the new category, which an import never does.

**What each run changes.** For the categories the import sends, and for the ones it doesn't:

| You change this in the app | On the next run |
| --- | --- |
| The category's name | Set back to the name in the source system. |
| Its parent category — you dragged it under another category | Moved back under the parent category in the source system. |
| Its place among its sibling categories | Moved back to the order in the source system. |
| **Primary**, on a category tree | Kept. A category tree the import creates is primary, and so is a category it moves to the top level. |
| **Auto assignment** | Kept. |
| A category the import doesn't send — including every category without a key | Its name, parent category and settings are kept. Its place can change: where it has sibling categories the import sends, it moves after them, keeping its order among the others the import doesn't send. |
| You delete the category | The next run creates it again, as a new category. Products are in it only if the import files them there. |

**What it never does.** An import never deletes a category: one that no longer exists in the source system stays until you delete it. And it doesn't match categories by name: it takes over a category you created by hand only once you give it the key the source system uses for it. Until then it creates a new category under that key, even when yours has the same name. If a run has already done so, remove the key from the new category before you give it to yours: the app refuses a key that is already used.

**A product's categories.** If an import also files products into categories, each run sets a product's own categories to the list from the source system. A category you added to the product in the app is removed, and one you removed is added again; an empty list removes them all. Categories you assign to a variant are never changed by an import.

**To give a category a new name or place that lasts, change it in the source system.** The next run brings it into the app.
