---
title: "Product list"
sidebar:
  order: 1
---
Most tasks related to product editing, import and export start at the product list page.

## Header

The header at the top of the window shows the page's title and what you can do on the whole list.

Element | Description
--- | ---
Number of products | The number of products the list shows, with its search, categories and filters applied. It is shown beside the title **Products**.
Export | Opens **Export products**; see [Exporting products](#exporting-products).
Import | Opens a menu: **Products** imports products from a file, **Products to delete** deletes the products a file lists. See [Import or delete products from a file](/en/import/import-products.html); for files that arrive regularly, use a [data source](/en/import/data-sources.html) instead.
New product | Create a new product.

While the list shows **Archived**, **Import** and **New product** are not there; see [Archived products in the list](#archived-products-in-the-list).

## List toolbar

Element | Description
--- | ---
Actions | The button with the list icon at the start of the toolbar. It opens the actions for the rows you selected; see [Acting on a selection](#acting-on-a-selection).
Search | Search in products; see [Search text box](#search-text-box).
List product variants | Shows one row for each product variant instead of one row for each product. Turn it off to go back to product rows.
Row height | Set the height of the list rows: **x0.5**, **x1** or **x1.5**.
Views | Save and use product views; see [Product views](#product-views).
Columns | Opens **Manage columns**, where you choose which attributes and other fields the list shows as columns; see [Choosing columns](#choosing-columns).
Categories | Filter the list by category.
Filter | Filter the list by your custom attributes and the product's other fields, whether or not they are shown as columns; see [Filter](#filter).
Latest saved data | Chooses which products the list shows: **Latest saved data**, your current products, or **Archived**; see [Archived products in the list](#archived-products-in-the-list). The button shows the current choice.
Language | The language picker: choose your [working language](/en/concepts/languages.html#working-language). It decides which value of a translatable attribute you see and which label each attribute is shown by. It does not change the [language of the app itself](/en/organization-settings/user-management.html#user-interface-language).

## Default columns

Until you choose columns or a product view in this browser, the list shows **Status** and the default columns: main image, SKU, article number, product name, price and suggested retail price, in this order. heavendata finds the attribute for each by its [role](/en/concepts/attribute-roles.html#roles-that-give-the-product-list-its-default-columns) and leaves out a column whose role no attribute holds. A list that shows only **Status** counts as one without chosen columns.

The default columns are kept in a [product view](#product-views) named "Default". heavendata saves it, visible to other users, the first time someone who has chosen neither columns nor a view opens the list. From then on, the list selects it for everyone in that position. If you can already see a view named "Default", the list uses that one, with the columns it has.

- **To bring the default columns back,** click **Views**. If "Default" is the selected view and you have changed the list since, click **Restore**; otherwise choose "Default". Both also replace your filters and search.
- **"Default" belongs to the user whose visit saved it.** As with any product view, only that user can change it while they are in the account; see [Who can change or delete a view](#who-can-change-or-delete-a-view).
- **"Default" keeps the columns it was saved with.** If you give an attribute one of the roles later, its column isn't added. [Add it yourself](#choosing-columns), then [save the view or a copy of it](#save-or-discard-changes-to-a-view).

**If the SKU, the product name or the main image can't be found by role** and you see no view named "Default", the list shows the default columns it did find. If your account has attributes and you have the permission **Manage attribute settings**, it also opens **Assign attribute roles**, once in each browser, and asks for the missing roles:

- **To add the missing columns,** choose the attributes and click **Save**. The list then saves "Default" with their columns.
- **To go on without them,** click **Cancel**. No view is saved, nor if you click **Save** without choosing an attribute.

While no "Default" is saved, the list keeps any default columns it found, in this browser only, as if you had chosen them. If another user's visit saves "Default" later, a list that has kept columns doesn't switch to it: click **Views** and choose "Default".

## Choosing columns

1. Click **Columns** in the list toolbar. **Manage columns** opens.
2. Tick the checkbox of each attribute or field you want as a column, and untick the ones you don't. Click the checkbox, not the name: clicking a name selects that row and unticks all the others. **Search attributes** finds a row by its name.
3. Click **Done**.

Besides your custom attributes, **Manage columns** offers the fields you can [filter](#filter) on. The list always shows **Status**, so **Manage columns** doesn't offer it. The list keeps your columns in this browser; to use them elsewhere, save them in a [product view](#product-views).

The columns for dates, the product ID, categories, tags and variant configuration show:

| Column | What it shows | Sorts the list |
| --- | --- | --- |
| **Created** | The date and time the product was created. [Archiving](/en/products/archive-products.html) or unarchiving a whole product replaces it with a new date. | Yes |
| **Last updated** | The date and time the product last changed; see [What moves Last updated](#what-moves-last-updated). | Yes |
| **Product ID** | The ID of the product. | Yes |
| **Categories** | Every category the product is assigned to, each with its path from the top-level category, for example *Clothing › Jackets › Rain; Sale*. Hover over a cell that is cut off to see all of them. A product in no category has an empty cell. Categories assigned to a single product variant aren't shown. | No |
| **Tags** | The product's [tags](/en/concepts/tags.html), in alphabetical order. Hover over a cell that is cut off to see all of them. | No |
| **Variant configuration** | The name of the product's [variant configuration](/en/concepts/product-variants.html). | No |

**To see the products changed last at the top,** add the **Last updated** column and click its header until the arrow points down.

**Created, Last updated, Product ID and Tags belong to the whole product.** With **List product variants** on, every product variant of a product shows the same dates, product ID and tags, even if only one of them changed.

Not every column has a filter in its header; see [Column header filters](#column-header-filters) for those that don't.

## Selecting products

Select rows with the checkbox at the start of each row, then choose an action from the **Actions** button.

- **One row at a time:** tick the checkbox of each row you want.
- **Select all:** tick the checkbox in the header of that column. This selects every row the list matches with its search, categories and filters applied, including rows not yet loaded on screen. To leave some out, untick them afterwards.
- **To clear the selection,** click the header checkbox again while any row is selected.

**With List product variants on, the rows are product variants, and so is the selection.** Select all then selects every product variant the list shows, and **Publish**, **Unpublish**, **Archive**, **Delete**, **Bulk edit** and **Copy values between attributes** apply to those product variants rather than to the whole products they belong to.

### Acting on a selection

The **Actions** button opens a menu of what you can do with the selected rows. It shows only the actions your permissions allow. **Copy values between attributes** also works with nothing selected.

Action | What it does
--- | ---
Publish | Publishes the selected products or product variants. See [What refuses a publish](/en/products.html#what-refuses-a-publish).
Unpublish | Unpublishes the selected products or product variants.
Add tags, Remove tags | Adds [tags](/en/concepts/tags.html) to the selected products, or removes them; see [Add or remove tags](#add-or-remove-tags).
Archive | Moves the selected products or product variants from **Latest saved data** to **Archived** and unpublishes them, without deleting their data. See [Archive products](/en/products/archive-products.html).
Delete | Deletes the selected products or product variants.
Change product type | Gives the selected products another [product type](/en/concepts/product-types.html), with one of its variant configurations.
Bulk edit | Sets, clears or transforms attribute values on all selected products or product variants in one run. See [Bulk edit](/en/products/bulk-edit.html).
Copy values between attributes | Copies the values of one attribute into another, for example when a new attribute replaces an old one. With nothing selected, it applies to everything the list shows. See [Copy values between attributes](/en/products/copy-values-between-attributes.html).

**To publish or unpublish chosen product variants of one product,** select the product's status in the **Status** column; see [Publish or unpublish product variants](/en/products/publish-product-variants.html).

**A product type applies to the whole product.** So after a select all with **List product variants** on, **Change product type** cannot be chosen, and the menu says: *Turn off List product variants and select products first. A product type applies to the whole product.* Turn **List product variants** off, select the products, and choose **Change product type** again. With product variant rows ticked one at a time, **Change product type** can be chosen, and it changes the whole products they belong to, including product variants you didn't select. If some product variants of a product are archived, [unarchive them first](/en/products/archive-products.html#what-archiving-does).

### Add or remove tags

1. Select the products and choose **Add tags** or **Remove tags** from the **Actions** button.
2. Pick one or more tags. With the permission **Manage tags**, you can also type a new name in **Add tags** and create the tag there.
3. Click **Add tags** or **Remove tags**.

The change runs in the background, so you can close the window. It applies at once, also to published products: there is nothing to publish. Products keep their other tags.

**Tags apply to the whole product.** With **List product variants** on, the products of the selected product variants get the tags, so their other product variants show them too.

## Archived products in the list

The list opens on **Latest saved data**: all your products that aren't [archived](/en/products/archive-products.html), published or not. To see the archived ones, click **Latest saved data** in the list toolbar and choose **Archived**. The list keeps your choice in this browser, also after a reload; choose **Latest saved data** to go back.

While **Archived** is chosen, a line above the list toolbar says *Only archived products are shown. They can't be changed, and channels don't get them.*

Under **Archived**, search, filters, columns, sorting and **List product variants** work as usual, but on the archived products only. What differs:

- **Clicking a product opens it to view,** if you have the permission **Edit products**.
- **Actions offers Unarchive and Delete only.** Each needs its [permission](/en/products/archive-products.html).
- **Filtering on Status doesn't help.** The list shows every archived product as **Archived**, but the filter counts it as **Draft**. **Published**, **Modified** and **Partially published** find nothing, also in a [product view](#product-views).
- **Of the header's buttons, only Export is shown.**
- **If a product is only partly archived,** the list shows its archived product variants here and the others under **Latest saved data**.

If a search under **Latest saved data** doesn't find a product you know, look under **Archived** too.

## Searching and filtering products

Besides **Categories** in the toolbar, three tools narrow the list, and they all work together: the search box finds products by a value you type, **Filter** in the toolbar combines conditions on many fields, and the filter in a column header filters on that one column.

### Search text box

The search box finds products by their SKU, article number, GTIN or product name. By default it searches all of them that have an attribute assigned; to search only one, choose it in the dropdown to the left of the search box.

Search needs to know which of your attributes holds each of these; see [attribute roles](/en/concepts/attribute-roles.html). Until at least one of them is assigned, the search box is replaced by *Search needs to know which attribute holds the SKU, article number, GTIN, or product name.* and an **Assign attribute roles** button.

The search box also finds several values at once, such as several SKUs. To search for several values:

* type all values separated by a semicolon (";")
* paste a list separated by commas, tabs or line breaks
* paste a column or a row from an Excel document

### Filter

**Filter** in the list toolbar builds a filter from the fields a product has: your own custom attributes, and the fields heavendata keeps for every product, such as when it was created, its product type, its categories and its status.

1. Click **Filter**.
2. Click **Add condition**.
3. Choose a field. **Search fields** finds one by name.
4. Choose an operator and enter or pick a value.
5. To add another condition, click **Add condition** again. To combine some conditions separately from the rest, click **Add group**.

A group matches when **all** of its conditions match (AND) or when **at least one** does (OR); to switch, click the badge at the top of the group, which shows its level and its logic, such as **L0 · AND** or **L1 · OR**. The list updates as soon as every condition is complete, and the **Filter** button is highlighted while a filter is applied.

The field list is grouped. Besides **Attributes**, which holds your custom attributes, it offers these fields:

| Group | Field | What it filters on |
| --- | --- | --- |
| Identifiers | Variant ID | The ID of one product variant. |
| Identifiers | Product ID | The ID of a product, which matches all its product variants. |
| Dates | Created | When the product was created. |
| Dates | Last updated | When the product last changed; see [What moves Last updated](#what-moves-last-updated). |
| Classification | Product type | The product's [product type](/en/concepts/product-types.html), picked from a list. |
| Classification | Categories | One [category](/en/concepts/categories.html), picked from a list. **Linked directly to** finds products assigned to that category itself; **Linked to, including subcategories** also finds products in any category below it. |
| Classification | Tags | The product's [tags](/en/concepts/tags.html); see [Filter by tags](#filter-by-tags). |
| Classification | Status | **Draft**, **Published**, **Modified** or **Partially published** — the same four values as the filter in the **Status** column header. |
| Product variants | Variant configuration | The product's variant configuration: which attributes split it into product variants, level by level (for example color, then size), picked from a list. Every product uses exactly one of its product type's variant configurations; see [product variants](/en/concepts/product-variants.html). |

A **Variant ID** or **Product ID** is entered in full, in the form `3f2b91c4-7a10-4d8e-9c55-0b1e6a2d8f77`.

**At the moment, you can't pick a value for Variant configuration or for an Object reference attribute.** Clicking one closes **Filter** without adding the condition. **Is empty** and **Is not empty** do work on an Object reference attribute. Instead of a variant configuration, you can filter on **Product type**, which finds the products of all its variant configurations.

Prices in price lists and delivery windows cannot be filtered on.

### Filter by tags

Choose the field **Tags** in **Filter**, or the filter icon in the header of the **Tags** column. Both offer the same conditions:

| Condition | Finds the products that have |
| --- | --- |
| **Includes any of** | At least one of the tags you pick |
| **Includes all of** | Every tag you pick |
| **Includes none of** | None of the tags you pick, including products without any tag |
| **Is empty** | No tags |

To find every product that has a tag, whichever it is, pick all your tags with **Includes any of**.

### Filter by an Option list

Choose an [Option list](/en/concepts/option-lists.html) attribute in **Filter**, or the filter icon in the header of its column. Then pick one or more options:

| Condition | Finds the products that hold |
| --- | --- |
| **Includes any of** | At least one of the options you pick |
| **Includes all of** | Every option you pick |
| **Includes none of** | None of the options you pick, including products without any option |
| **Is empty** | No option |
| **Is not empty** | At least one option, whichever it is |

The column shows the options' labels in your [working language](/en/concepts/languages.html#working-language). An option without a label in that language is shown as its code. The working language makes no difference to which products are found.

### Filter by a Country list

A [Country list](/en/concepts/country-lists.html) attribute has the same five conditions as an [Option list](#filter-by-an-option-list), with countries in place of options. **Includes any of** `Germany (DE)` and `Austria (AT)` finds the products that hold at least one of the two. Type a code or a part of the name to find a country. The filter offers the attribute's countries to choose from.

The column shows the countries' names in your working language, each with its code.

### Column header filters

Click the filter icon in a column header and define the filter in the menu that opens. A column header filter applies to that one column; to combine conditions, or to filter on a field that is not shown as a column, use **Filter** instead.

**Some columns have no filter in their header:**

| Column | How to filter on it |
| --- | --- |
| **Created**, **Last updated** | Choose the field in [Filter](#filter). To find the products of one day, combine **Greater or equal** that day and **Lower than** the day after. **Equals** doesn't find them, because it compares the time too. |
| **Categories**, a **Date** attribute | Choose the field in [Filter](#filter). |
| A **Measurement set** attribute | Show one of its measurements, such as *Package size › Height*, as a [column](#choosing-columns) and use the filter in that column's header. |
| **Variant configuration** | Filter on **Product type** instead; see [Filter](#filter). |
| An **Object reference** attribute | In [Filter](#filter), only **Is empty** and **Is not empty** work at the moment. |

### What a condition matches

These rules apply to **Filter** and to the column header filters. The filter of a [feed](/en/channels/setup-custom-product-feed.html#filter) follows them too, and the feed contains only the product variants that match. On a translatable attribute, a feed's filter [works differently](/en/channels/setup-custom-product-feed.html#conditions-on-a-translatable-attribute).

**A condition that excludes something also finds the products that have no value.** **Not equal** `red` on the color finds the products in another color and the products with no color:

| Condition | Does it find a product with no value? |
| --- | --- |
| **Equals**, **Contains**, **Starts with**, **Ends with**, **In**, **Includes**, **Includes any of**, **Includes all of** | No |
| **Not equal**, **Does not contain**, **Does not start with**, **Does not end with**, **Not in**, **Does not include**, **Includes none of** | Yes |
| **Lower than**, **Lower or equal**, **Greater than**, **Greater or equal**, **Between** | No |
| **Is empty**, **Is null** | Yes, and no others |
| **Is not empty**, **Is not null** | No. It finds all products that have a value. |
| **Yes** on a yes/no attribute (in **Filter**: **Value** switched on) | No |
| **No** on a yes/no attribute (in **Filter**: **Value** switched off) | Yes, together with the products set to no |

Which of these conditions you can choose depends on the field.

**To leave out the products with no value,** add a second condition on the same field to the same AND group: **Is not empty** or **Is not null**, whichever the field offers. For a number, **Filter** offers neither, so replace **Not equal** by two conditions in an OR group: **Greater than** `5` and **Lower than** `5` find every number other than 5, and no product without one. A yes/no attribute has no such condition: a filter can't separate the products set to no from the products with no value.

**An asset attribute is filtered by its number of assets, and a product without assets has 0.** So, unlike in the table, **Equals** `0` and **Lower than** `1` find the products without assets. In **Filter**, choose **Count** under **Property** first.

**A condition on a translatable attribute is tested in your [working language](/en/concepts/languages.html#working-language).** With German selected, **Is empty** on the description finds the products with no German description, also when they have an English one. An Option list or a Country list holds the same value in every language, so their conditions are the exception.

**Letter case makes no difference.** `red` also finds `Red` and `RED`.

**Each product variant is tested on its own.** A product is listed when at least one of its product variants matches the whole filter. So **Not equal** `red` also lists a product that comes in red and blue, because its blue product variants match. Turn on **List product variants** to see only the product variants that match.

### When the list takes too long to load

heavendata stops looking for products after 15 seconds and shows this message instead of the rows:

*Couldn't load the products. Finding them took longer than the 15 seconds it may take, so it was stopped. Narrow the list to a product type or a category, or remove search terms and conditions that match part of a value, such as those with "Contains". Contact support if it still fails.*

Your products are unchanged. There is no **Try again** button, because loading the same list would run into the limit again. Change what the list looks for instead; it loads again as soon as you change the category or a filter:

- **Narrow the list to a category or a product type.** Select a category under **Categories**, or add a condition on **Product type** under **Filter**.
- **Remove conditions that match part of a value,** such as those with **Contains**: delete the condition under **Filter**, or click **Reset** in the column header's filter menu.
- **Remove search terms.** If you remove only some of the values in the search box, press Enter afterwards to search again.

If the message starts with *Couldn't load more products.* and is shown below the rows, the rows above it are loaded and only the ones after them are missing. This message asks for the same changes.

## What moves Last updated

In the product list, **Last updated** is the date of the latest saved data. For the date a product feed uses, see [What moves a product's Last updated](/en/channels/setup-custom-product-feed.html#what-moves-a-products-last-updated).

| What happened | Does Last updated move? |
| --- | --- |
| A value, price or category of the product, or of one of its product variants, was changed and saved | Yes |
| The product was published | Yes, unless there was nothing new to publish |
| An import changed the product | Yes |
| An import read a row for the product, and its values stayed the same | No if a [publish setting](/en/import/data-sources.html#publish-settings) was on for the import. Yes if none was |
| The file of an asset the product uses was replaced, or the asset's name or file name was changed | Yes |
| A custom entity record the product links to was deleted, or another product that it links to was unpublished or deleted | Yes |
| A custom entity record or another product that the product links to got a new name or identifier | Yes |
| An attribute the product had a value for was deleted | Yes |
| The product, or some of its product variants, was archived or unarchived | Yes |
| A tag was added to the product or removed from it, also by merging or deleting the tag | Yes |
| A category, price list or tag was renamed | No |

After a linked record or product got a new name or identifier, the next publish or import of the product moves the date once more, even if nothing else changed.

## Product views

A product view saves the product list's settings under a name, so you can bring them back in one step. It saves

* the visible columns
* the sorting
* the filters, the category and the search
* the row height, and whether **List product variants** is on

It saves the settings, not the products: a product view always shows the products that match its filters, category and search now. Two choices in the list toolbar aren't saved with it:

* **Your [working language](/en/concepts/languages.html#working-language).** A filter on a translatable attribute is [tested in the working language](#what-a-condition-matches) of the user who opens the view, so the same view can show different products to users with different working languages.
* **Latest saved data or Archived.** While the list shows **Archived**, a view finds only archived products and product variants.

**To save the list's current settings as a new product view:**

1. Click **Views** in the list toolbar.
2. Click **Save as new**.
3. Enter a **Name**.
4. To share the view, turn on **Visible to other users**. Otherwise only you see it.
5. Click **Save**. The list now shows the new view.

**To use a product view,** click **Views** and then the view's name. Choosing another view replaces the list's current settings, including changes you haven't saved. An icon with people marks each view that is visible to other users.

### Save or discard changes to a view

When you change the list while it shows a product view, for example by adding a column or a filter, the view itself stays as it is. Open **Views** to choose what happens to your changes:

| Button | What it does with your changes |
| --- | --- |
| **Save** | Saves them to the view. It is shown only for a view you can change. Other users get the changed settings when they next select the view; anyone who already has the app open has to reload the page first. |
| **Save as new** | Saves them, with the view's other settings, as a new view of your own. Use it to keep changes to another user's view. |
| **Restore** | Discards them and brings back the view's saved settings. |

### Who can change or delete a view

**While the user who saved a product view is in the account, only that user can change or delete it.** Everyone else can use it if it is visible to other users, but doesn't see **Edit view** and **Delete view** beside it. Once that user is no longer in the account, everyone who sees the view can change and delete it, but it has to stay visible to other users.

**To rename a view, or to change who sees it,** click **Views**, point at the view and click **Edit view**, the pencil icon beside its name. **Delete view**, the trash can icon, deletes the view after you confirm.

## Exporting products

**Export** in the header opens **Export products**. On its **Products** tab you choose what goes into the file:

Option | Choices
--- | ---
What to export | **Product data**, or [**Product variant prices**](#exporting-prices).
Columns | **All product attributes**, or **Visible product attributes (n)** — only the attributes and fields shown as columns in the list, without **Status**, **Categories** and **Variant configuration**.
Products | **All products**; **Filtered products (n)** — the products the list matches with its search, categories and filters applied; or **Selected products (n)** — the rows you selected. While **List product variants** is on, the last option reads **Selected product variants (n)**, and the export holds the product variants you selected.
Data | **Published data** — only published products, with the values that are published; or **Latest saved data** — every product that isn't archived, with its saved changes, including those that aren't published yet.
Format | **Excel workbook** or **CSV file**.

**If the list shows the Tags column, an export with Visible product attributes writes it empty.** Before you import the file again, remove this column or make sure that it isn't mapped: an empty cell [removes all of a product's tags](/en/import/import-products.html#columns-that-hold-tag-names). In the mapping of a [data source](/en/import/data-sources.html), **Auto map** maps the column by its name.

**Filtered products (n)** applies the list's filter in your working language, as the list does. The working language does not limit which languages the file contains.

To export the asset files your products use, select **Include asset files** on the **Assets** tab. The export is then a ZIP file with every asset the exported products use; otherwise each asset is exported as a download URL.

**To choose how [Option list](/en/concepts/option-lists.html) attributes are written,** open the **Option lists** tab, which is shown if your account has such an attribute. **Options in this export** starts on **Each attribute's own setting**. The other choices apply to every Option list attribute in the file: **Code**, **Code and label**, **Label** or **One yes/no column per option**. [What an export writes](/en/concepts/option-lists.html#what-an-export-writes) shows an example file of each.

**To choose how [Country list](/en/concepts/country-lists.html) attributes are written,** open the **Country lists** tab in the same way. Under **Countries in this export**, choose **Each attribute's own setting**, **Code**, **Code and name**, **Name** or **One yes/no column per country**. [What an export writes](/en/concepts/country-lists.html#what-an-export-writes) shows an example of each.

Click **Export** to start it. The export runs in the background.

### Exporting archived products

An export contains either your current products or your archived ones, whichever the list shows. To export archived products, choose [**Archived**](#archived-products-in-the-list) in the list toolbar first, then click **Export**. **All products** then means all archived products, and the file holds what was last saved for each. **What to export** and **Data** aren't shown, because archived products have no published data and no published prices.

### Exporting prices

**Product variant prices** writes one row for each price instead of one row for each product variant. Only published prices are exported. **Products** and **Format** are chosen as above; **Columns**, **Data** and the other tabs aren't shown, because the file always has the same columns. They are listed in [Export settings and prices](/en/channels/settings-and-prices.html#product-variant-prices), which also says how to send the prices as a feed.
