---
title: "Attributes & sections"
sidebar:
  order: 1
---
## Concept
An attribute is a field that holds one fact about a product. Typical examples for attributes are "product name", "width", "material", "color", ... If you're working with Excel or databases, one product attribute will store the data of one column in a worksheet.

Use one attribute for each fact, rather than one text attribute for all of them.

A selling price can be kept in a [money attribute](./money-attributes.html) or as a price in a [price list](./price-lists.html) — see which fits when in [Money attributes and prices](./money-attributes.html#money-attributes-and-prices).

Stock is an attribute too: keep how many of a product variant can be sold in an **Integer number** attribute, optionally with the [role](./attribute-roles.html#other-roles) `40three.stock`.

## Attribute sections
An attribute is always part of one attribute section, a named group that becomes a heading in the product editor. You can [move it to another section](#move-an-attribute).

Example:

* Section "Technical details" with attributes "power consumption", "voltage", ...
* Section "General" with "name", "long description", "short description", "brand", ...

## Units and measurement sets

An **Integer number** or **Number with decimals** attribute can have a **Unit**, such as kilograms, set on its **Settings** tab. Its values are plain numbers in that unit, and the app shows the unit after them. For a product's dimensions, the **Measurement set** type holds two to four measurements, such as length, width and height, in one unit. **New attribute** offers it as three ready sets: *Measurement set (length × width × height)*, *(width × height)* and *(width × height × depth)*.

An attribute with a unit can't be **Translatable**, and a measurement set is never translatable or indexed. Changing a unit converts no value. See [Measurements and units](./measurements.html).

## Option lists

An **Option list** attribute takes its value from a fixed set of options, such as colors or materials. Each option has a code, which products store and files use, and a label, which can be translated. An attribute can allow one option per product or several. See [Option lists](./option-lists.html).

## Country lists

A **Country list** attribute holds one or several countries, such as a country of origin. Products store the ISO codes, such as `DE`, and people read the countries' names in their language. You can limit which countries it offers. See [Country lists](./country-lists.html).

## Value formats

A **Text** attribute can have a **Value format**, which says what kind of text it holds, such as a GTIN or a country code. heavendata then refuses a value that isn't of that kind, and stores every accepted value written the same way: a GTIN entered as `4 006381 333931` is stored as `4006381333931`. A new Text attribute has **No format**, which checks and changes nothing by itself.

| Value format | What it accepts | How the value is stored |
| --- | --- | --- |
| **GTIN (EAN, UPC)** | A GTIN of one of the [chosen lengths](#gtin-lengths) whose check digit, its last digit, matches the others | Without spaces and hyphens |
| **Email address** | One email address without a name beside it, of at most 254 characters, 64 of them before the `@` | Without spaces before and after it |
| **URL** | A whole URL that starts with `https://` or `http://`. `www.example.com` without it is refused. | Without spaces before and after it |
| **Country code (ISO 3166-1 alpha-2)** | A two-letter code that ISO 3166-1 assigns to a country, such as `DE` or `GB`. `UK` and `EU` are refused. Checked against the codes assigned as of December 8, 2026. | In capitals, without spaces |
| **Currency code (ISO 4217)** | A three-letter code of an active ISO 4217 currency, such as `EUR`. `DEM` is refused. Checked against the ISO 4217 list published on September 17, 2026. | In capitals, without spaces |

To choose countries from a list and show their names, create a [Country list](./country-lists.html) instead of a **Text** attribute with **Country code**.

An empty value is always accepted; to demand one, make the attribute [required](#required-attributes). If the attribute is **Translatable**, the value in each language is checked.

If your [identifier attribute](./attribute-roles.html) has a value format, an import file can spell the value in any way the format accepts: `4 006381 333931` finds the product with `4006381333931`.

### GTIN lengths

With **GTIN (EAN, UPC)**, **GTIN lengths** sets which GTINs the attribute accepts: **GTIN-8 (EAN-8)**, **GTIN-12 (UPC-A)**, **GTIN-13 (EAN-13)** and **GTIN-14**. All four are selected at first, and at least one must be. Select only **GTIN-13 (EAN-13)**, for example, to keep the GTIN-14 of a carton off a single item.

A GTIN keeps the length it was entered with, with one exception: spreadsheets often drop the leading `0` of a UPC. If **GTIN-12 (UPC-A)** is selected and an 11-digit value has a matching check digit with a `0` in front, it is stored with that `0`.

### Choose a value format

**Saving a value format clears the attribute's Editor, Minimum text length, Maximum text length and Regex settings, and the allowed values on its Values tab.** The format's check replaces them, and the field becomes a single line. Going back to **No format** later doesn't bring them back. A **Default value** stays, and has to match the format too.

1. Open the attribute's window from [any place that lists the attribute](#create-and-change-attributes), or from the settings of its [custom entity](./custom-entities.html#attributes), and go to its **Settings** tab.
2. Under **Value format**, choose the format.
3. For **GTIN (EAN, UPC)**, clear the [GTIN lengths](#gtin-lengths) the attribute shouldn't accept.
4. Choose **Done** and save the page, or choose **Save** in the window if you opened it from the **Attributes list**.

### Where a value is refused

| Where the value comes from | What happens to a value the format refuses |
| --- | --- |
| The product editor | The value isn't saved, and a line under the field says what to enter. |
| A custom entity record's page | The record isn't saved until the value is corrected or removed. |
| A bulk edit of products | The job ends without changing any product, and its log file says why. With **Transform value**, the other values are changed, and each refused one stays as it was. |
| A bulk edit of custom entity records | The bulk edit doesn't start. With **Transform value**, it runs: the other values are changed, and each refused one stays as it was. |
| A product import | The value is left out, the rest of the row is imported, and the run's log file names the row and the attribute. The row isn't imported at all, and the log file says why, if it has a new identifier and needs the value to add a product variant to an existing product, such as the color for a product split by color. For a new product, a refused value that would split it counts as missing: see [Import options](/en/import/import-products.html#3--import-options). A row whose refused value is for the [identifier attribute](./attribute-roles.html) and that finds no existing product isn't imported either, and the log file says why: see [Rows whose SKU is refused](/en/import/import-products.html#rows-whose-sku-is-refused). |
| A custom entity import | The row isn't imported, and the run's log file names the row and the attribute. See [Value formats in an import file](./custom-entities.html#value-formats-in-an-import-file). |
| The [heavendata API](/en/api.html) | The call is refused, and nothing it sent is saved. |

### Values stored before you chose the format

You can choose, change or remove a value format at any time. **Doing so changes no stored value.** What happens to a value stored earlier:

| The stored value | On a product | On a custom entity record |
| --- | --- | --- |
| Is accepted, but written differently, such as `4006381-333931` | The next publish sends it to your channels as `4006381333931`. The product editor keeps showing the stored spelling until the value is changed. | The next save or import of the record stores it as `4006381333931`. |
| Is refused | The product can't be published until you correct the value or remove it. | The record can't be saved until the value is corrected or removed, and [an import of the record can be refused](./custom-entities.html#value-formats-in-an-import-file). |

**If imports match products or records by the attribute, tidy the stored values first.** An import finds a value stored as `4006381-333931` only by that exact spelling. A row with `4006381333931` doesn't find it, and can create a second product or record if the import creates missing ones. To tidy the values, import a file with the stored spellings once: each product or record it finds then holds `4006381333931`.

What is already published stays published, with its values as they were.

## Name and labels

An attribute has one **name**, the same in every language, and can have a **label** in each of your languages. Wherever the app shows an attribute — in the product editor, on the products list, and in every list, tile and picker under **Settings** — it shows the attribute's label in your [working language](./languages.html#working-language), or its name where it has no label in that language. Two people with different working languages therefore see different words for the same attribute.

Labels do not use [fallback languages](./languages.html#fallback-languages). An attribute with no label in your working language shows its name, even when its fallback language has a label.

| Field | Where you set it | What it is |
| --- | --- | --- |
| **Name** | The attribute's **General** tab | The attribute's one name, the same in every language. Shown wherever the attribute has no label in your working language. |
| **Label translations** | The attribute's **Label translations** tab, one field per language | What the attribute is called in each language. Optional. |
| **Help text** | The attribute's **General** tab | What belongs in the attribute, for whoever fills it in. Optional. See [Help text](#help-text). |
| **Help text translations** | The attribute's **Help text translations** tab, one field per language | The help text in each language. Optional. |
| **Code** | The attribute's **General** tab, when you create it | Identifies the attribute in imports, exports and templates. The same in every language, and locked once the attribute is saved. To match attributes in a file you exported, use the code: a label changes with the working language. |

Labels are separate from **Translatable**: every attribute can have labels, while **Translatable** decides whether the attribute's *values* differ per language. On an [Option list](./option-lists.html#labels-in-several-languages), **Translatable** gives each option a label per language instead.

### Finding an attribute

| Where | What it matches | What it finds |
| --- | --- | --- |
| The **Label** column filter on the **Attributes list** | The label, the name and the code | The attribute |
| An attribute picker, as you type | The label, the name and the code | The attribute |
| The search box on **Attributes & sections** | A section's name, and each attribute's label, name and code | The section that holds the attribute |

A section's own page has no search. Every name and code is shown in full, however long, so your browser's find in page (Ctrl+F, or ⌘F on a Mac) finds an attribute in a long section by either.

The **Attributes list** shows every attribute with its **Label**, **Code**, **Section**, **Type**, **Roles** and **Visibility**, and whether it is **Translatable**. To open it, choose **Attributes list** beside the page under **Settings → Attributes & sections**. Select a row, or its ✎ **Edit attribute**, to change the attribute; select the name under **Section** to open its section.

**Export**, in the **More actions** menu (⋯) of the **Attributes list**, writes all, the filtered or the selected attributes to an Excel or a CSV file, with every field whichever columns the list shows. **Attributes & sections** exports the sections the same way. Both are also available as a feed: see [Export settings and prices](/en/channels/settings-and-prices.html).

## Help text

A help text tells whoever fills in an attribute what belongs in it, such as *Weight without packaging*. Attributes of products and of [custom entities](./custom-entities.html) can both have one. A person opens it from the **?** button after the attribute's label:

- in the product editor, on the product and on each product variant;
- on a custom entity record's page;
- in the dialog that creates a product variant;
- in a data source's **Update attribute values** action, on the attribute it sets.

The bulk edit windows have no **?** button. There, the dropdown you choose an attribute from shows the help text from the **General** tab, in its **Help text** column.

Write it in **Help text** on the attribute's **General** tab, and in other languages on its **Help text translations** tab. Where the attribute has no help text in a person's [working language](./languages.html#working-language), they see the one from the **General** tab, so write that one first. Like labels, help texts do not use [fallback languages](./languages.html#fallback-languages).

The text is shown as you wrote it, with its line breaks and without formatting.

## Required attributes

A product variant can't be published while a required attribute has no value ([What refuses a publish](/en/products.html#what-refuses-a-publish)). For a translatable attribute, the [requirement level of each language](./languages.html#requirement-levels) decides in which languages it needs one. There are three places to make an attribute required:

| To require it in | Set |
| --- | --- |
| Every product type that includes the attribute, also ones you create later | **Required** on the **General** tab of the attribute's window |
| Every product type, by making the attribute common | The requirement level **Required** on [Common attributes](./common-attributes.html) |
| One product type | The [requirement level](./product-types.html#requirement-levels) **Required** on that product type's page |

**Required on the attribute overrides the other two.** While it is on, every product type that includes the attribute has it as **Required**, whatever level was set before. The attribute with the role `system.identifier`, usually the SKU, always stays **Required**.

**When you turn it off, each product type goes back to its own level**: the one set on its page, or on [Common attributes](./common-attributes.html) for a common attribute. Where none was set, the attribute is **Optional**.

On an attribute of a [custom entity](./custom-entities.html), **Required** means that a record can't be saved without a value. Custom entities have no requirement levels.

## Create and change attributes

The usual place to create and change attributes is the page of a product type that needs them: you create the attribute and include it in one step. You can also work on a section or a single attribute without opening a product type. Wherever you change an attribute, the change reaches every product type that includes it. For an attribute that refers to custom entity records, you can also choose [how people pick the records](./custom-entities.html#how-people-pick-records).

| Where | What you can do there | When it is saved |
| --- | --- | --- |
| A product type's page, under **Settings → Product types** | Create, change, move and delete attributes and sections, and choose which attributes the product type includes. See [Attribute sections](./product-types.html#attribute-sections). | With the page's **Save** |
| **Settings → Common attributes** | The same, for the attributes every product type includes. See [Common attributes](./common-attributes.html). | With the page's **Save** |
| The **Attributes list** | Change one attribute, or move it to another section. | At once: **Save** in the attribute's window, **Move** for a move |
| A section's own page, under **Settings → Attributes & sections** | Create, change, order and delete the attributes of one section. | With the section's **Save**. Deleting the whole section is saved at once. |

### On a section's own page

1. In the sidebar, open **Settings → Attributes & sections**.
2. Select the section that holds the attributes, or choose **New section** and give it a **Section name**.
3. Add attributes with **New attribute** or change them, as [A section's attributes](#a-sections-attributes) describes, or [change their order](#move-an-attribute).
4. Choose **Save**, or **Create** for a new section.
5. An attribute created here is in no product type yet. Open **Settings → Product types** and include it in each product type that needs it ([Requirement levels](./product-types.html#requirement-levels)).

### A section's attributes

A section lists its attributes in their order, one row per attribute. Each row shows, from left to right, the parts below. On a product type's page and on **Common attributes**, the attribute's [requirement level](./product-types.html#requirement-levels) stands between the handle and the type.

| Part of the row | What it shows |
| --- | --- |
| The handle | Drag the row by it to move the attribute. |
| The type | The attribute type's icon and its name, such as **Text**, **Yes/no**, **Integer number**, **Number with decimals** or **Measurement set**. |
| The name and the code | The attribute's label in your working language, or its name, followed by its code. Select the name to open the attribute's window. |
| The properties | One word for each of these properties the attribute has, in this order: **Common**, **Translatable**, **Internal**, **Required**. A property the attribute does not have shows nothing. |
| ✎ **Edit attribute** | Opens the attribute's window. |
| ⋯ **More actions** | **Duplicate**, **Delete**, **Move up** and **Move down**; on a product type's page and on **Common attributes** also **Move to section**. |

The property words mean:

| Word | What it means |
| --- | --- |
| **Common** | Shown on a product type's page and on a section's own page. The attribute is in every product type and always included. See [Common attributes](./common-attributes.html). |
| **Translatable** | The attribute has one value per language. An **Option list** has one label per language for each option instead. |
| **Internal** | The attribute is hidden from the brand portal. Channels still export it. |
| **Required** | **Required** is turned on for the attribute itself. An attribute that is **Required** only in a product type or on **Common attributes** does not show this word. See [Required attributes](#required-attributes). |

On a product type's page, the rows of a section that holds a [common attribute](./common-attributes.html) have no handle, no ✎ and no ⋯, and selecting a name opens nothing. You can still set the [requirement level](./product-types.html#requirement-levels) of its other attributes and move the section. Make any other change on **Common attributes**.

### Move an attribute

An attribute keeps its values and its code when you move it, and every product type that includes it still does. Its new place applies in all of them.

| Where | Within its section | To another section | When it is saved |
| --- | --- | --- | --- |
| A product type's page, or **Common attributes** | Drag the row, or ⋯ **More actions → Move up** or **Move down** | Drag the row into the other section, or ⋯ **More actions → Move to section** | With the page's **Save** |
| The section's own page | Drag the row, or ⋯ **More actions → Move up** or **Move down** | Not here: use the **Attributes list** | With the section's **Save** |
| The **Attributes list** | Not here: use one of the pages above | ⋯ **More actions → Move to section** | As soon as you choose **Move** |

Drag a row by its handle: a line shows where it will land, and Escape puts it back. **Move up** and **Move down** move it one place.

**Move to section** asks for the **Section** and the **Position** in it: **At the start**, after an attribute you choose, or **At the end**, which is already chosen.

[Common attributes](./common-attributes.html) limit what you can move where:

- A common attribute can be moved to another section on **Common attributes** only: its row on the **Attributes list** has no ⋯. Within its section, you can also move it on the section's own page.
- An attribute can be moved into a section that holds a common attribute on **Common attributes** only.
- On a product type's page, no attribute in a section that holds a common attribute can be moved. To move it within its section, use **Common attributes** or the section's own page. To move it to another section, use **Common attributes** or, if it isn't a common attribute itself, the **Attributes list**.

## Delete an attribute

Deleting an attribute deletes its values on every product and removes it from every product type that includes it. It cannot be undone.

Before you delete an attribute:

- **Check the filters and sorts that use it**, in channels, product views and collections, and change those first. A condition on a deleted attribute is ignored — see [Filters and sorts that named the attribute](#filters-and-sorts-that-named-the-attribute).
- **Check that no variant configuration splits products by it.** Such an attribute can't be deleted until you have changed those variant configurations.

To take the attribute out of one product type and keep it everywhere else, set it to **Not included** on that product type's page instead.

**On a product type's page or on Common attributes:** choose ⋯ **More actions → Delete** on the attribute's row. It is deleted when you save the page and confirm ([What Save saves](./product-types.html#what-save-saves)).

**On the section's own page:**

1. In the sidebar, open **Settings → Attributes & sections**, and select the section that holds the attribute.
2. On the attribute's row, choose ⋯ **More actions** → **Delete**. The app asks `Delete "‹name›"?` and says how many product types it is removed from; confirm with **Delete attribute**.
3. Choose **Save**. The attribute is deleted only when the section is saved.

## Delete a section

Deleting a section deletes every attribute in it, with their values on every product, and removes those attributes from every product type that includes them. It cannot be undone.

Check the same two things as before you [delete an attribute](#delete-an-attribute), for each attribute in it. To keep one of its attributes, [move it to another section](#move-an-attribute) first.

**On a product type's page or on Common attributes:** choose ⋯ **More actions → Delete section** on the section. It is deleted when you save the page and confirm ([What Save saves](./product-types.html#what-save-saves)).

**Under Settings → Attributes & sections**, a section is deleted at once:

1. In the sidebar, open **Settings → Attributes & sections**.
2. On the section's row, choose ⋯ **More actions** → **Delete** — or, with the section open, choose **Delete** at the right end of the bar that holds **Save**. The app asks `Delete "‹name›" and its ‹n› attributes?` (`… and its attribute?` for one, `Delete "‹name›"?` for an empty section).
3. Confirm with **Delete section**.

| What stands in the way | What the app does |
| --- | --- |
| Product types still include the section's attributes | Asks again — `Remove "‹name›" from its product types and delete it?` — with the same **Delete section** button. |
| A variant configuration splits products into product variants by one of the section's attributes | Refuses: `Couldn't delete "‹name›"`, naming each such attribute and the product types whose variant configurations split by it. Change those variant configurations so that none splits by the attribute, then delete the section again. |

## Filters and sorts that named the attribute

A filter can still hold a condition on an attribute that has since been deleted, and a list can still be sorted by it. **That condition, or that sort, is ignored**: the filter works as if the condition had never been written, and whatever reads it keeps working. Usually that selects more than before; where the condition sat in an OR group, it selects less.

| The filter was | It now works as |
| --- | --- |
| Only a condition on the deleted attribute | No filter: everything matches |
| *Color is red* **AND** *Brand is Acme*, with **Color** deleted | *Brand is Acme* |
| *Color is red* **OR** *Brand is Acme*, with **Color** deleted | *Brand is Acme* — red products of other brands drop out |
| A group whose only conditions were on deleted attributes | As if the group were not there |

This applies wherever a filter or a sort selects products or custom entity records to read:

- a channel's feed — see [the feed's filter](/en/channels/setup-custom-product-feed.html#filter);
- a [product view](/en/products/product-list.html#product-views), which is also sorted by its other sort columns only;
- a brand portal [collection](/en/brand-portal/overview.html#product-data-downloads).

**An action that changes every product a filter selects is refused instead.** A bulk edit of products selected through such a filter — changing values, publishing, unpublishing or deleting — stops before it changes anything. The job still finishes, with no product changed and a message such as *Couldn't run the bulk edit. Open the job's log file to see why.* For a bulk edit that publishes, unpublishes or deletes, its log file, `bulk-edit-log.txt`, names the deleted attribute by its code, as `Data.‹code›`. For one that only changes values, the log file gives the reason as `(InvalidFieldName)` and names no attribute: check the filter for a condition on an attribute that no longer exists.

## A translatable attribute cannot be indexed or identify a product

An attribute marked **Translatable** that holds one value per language, such as a text, cannot also be marked **Indexed**, and cannot hold the role `system.identifier` or `system.basecode` — see [Attribute roles](./attribute-roles.html#the-identifier-and-base-code-roles-need-an-attribute-that-isnt-translatable). **Indexed**, **Translatable** and **Roles** are all on the attribute's **General** tab.

Such an attribute is not saved. On a section's own page, choosing **Save** shows:

> An attribute with the system.identifier or system.basecode role, or marked Indexed, can't be Translatable. Move the role to an attribute that isn't Translatable, or turn off Indexed.

That message does not name the attribute: look for the rows that show **Translatable** in the section. On a product type's page and on **Common attributes**, the message gives the same reason, names the attribute and links to it.

The **Assign attribute roles** dialog shows the same words: it saves the whole section that holds the attribute you pick, so it refuses any role while that section holds such an attribute.

| The attribute | What to do |
| --- | --- |
| Saved, and marked **Indexed** | Turn off **Indexed**. If it also holds either role, see the next row. **Translatable** cannot be changed once such an attribute is saved. |
| Saved, with `system.identifier` or `system.basecode` | Move the role to an attribute that is not translatable. |
| New, not saved yet | Turn off **Translatable**, or do either of the above. |

## Change attribute type or translatable settings later

An attribute's type and **Translatable** can't be changed once the attribute is saved. The exception is the **Translatable** of an **Option list**, which you can [turn on or off](./option-lists.html#labels-in-several-languages) at any time. To change the type, or **Translatable** on any other attribute, replace the attribute. Replacing it deletes its values on every product that isn't archived, and the export in step 1 is how you bring them back. The steps are for an attribute of products:

1. Open **Products** and show only two attributes as [columns](/en/products/product-list.html#choosing-columns) of the list: the identifier attribute and the one you need to change. Choose **Export**, then **Visible product attributes**, **All products** and **Latest saved data**. For a translatable attribute, see the table below these steps for the **Format**.
2. Open the file and check these things before you go on:
   - The file holds the values you want to keep. An Excel workbook cuts a text longer than 32,767 characters, without a message. A CSV file holds the whole text, so export that format instead if a text is that long. For a translatable attribute, it also fills a missing translation from the fallback language.
   - Every row has a value for the identifier attribute. The import in step 6 can't find the product of a row without one, so its value would be lost. Add the missing identifiers in heavendata and export again.
   - If you replace an attribute that isn't translatable with a translatable one, your account has a default language, or only one language. The import in step 6 stores the values in that language, and [leaves them out](./languages.html#when-the-import-finds-no-language) if there is none.
3. If your products have product variants, note which [level](./product-variants.html#choose-which-attributes-each-level-holds) holds the attribute in each variant configuration. Note its [requirement level](./product-types.html#requirement-levels) in each product type and its [roles](./attribute-roles.html) too: the delete removes all of them. Then [delete the attribute](#delete-an-attribute). Until step 4, filter conditions on it are ignored — see [Filters and sorts that named the attribute](#filters-and-sorts-that-named-the-attribute).
4. Once the delete is saved, create a new attribute with the same name and code, and choose the roles you noted, such as `product.name`. The **Roles** field doesn't offer every role a ready-made product type gives its attributes, such as `heavendata.net-weight`. Only an attribute that a [ready-made product type](./attribute-roles.html#a-ready-made-product-type-assigns-the-required-roles) creates gets such a role; without it, the next one creates a second attribute beside yours. The old values are removed from the products in the background. Saved filter conditions on that code apply to it again; check that each still fits the new type.
5. Include the new attribute in the product types that need it, with the requirement level you noted. If you create it on a product type's page, it is already included in that one. A variant configuration holds a new attribute under **Whole product**. If the old one was on another level, such as one value for each color, drag the new one there and save the product type before you import. Otherwise the product variants of a product share one value, and each row of the file overwrites the one before.
6. Import the file from step 1 (**Products → Import**). This is what brings the values back. The old values were removed from published products too, so choose **Apply changes to published products** in the [import options](/en/import/import-products.html#3--import-options) for channels to get the values again. The file holds the latest saved values, so channels also get a value of this attribute that was changed but not published yet.

**If you turn Translatable on or off, change the channels that use the attribute before step 6:**

- **Turned on:** a column of a CSV or Excel feed that is mapped to the attribute becomes one column per language, such as `name.en-US` in place of `name`. To keep one column, map it to the attribute in one language, such as **Name (en-US)**. A template has to read the attribute [with a language code](/en/channels/templates/translations.html); without one, it outputs the whole list of translations.
- **Turned off:** a column mapped to the attribute itself is one column again. A column mapped to one language, such as **Name (en-US)**, stays empty until you map it to **Name**. A template reads the value without a language code.

**If the attribute is translatable** and holds one value per language, such as a text or a number, the export writes one column per language, for example `name.en-US` and `name.de-DE`:

| The new attribute is | Format to export | In the import |
| --- | --- | --- |
| Not translatable | **CSV file**. Where a product has no value in a language, it holds the [fallback language](./languages.html#fallback-languages)'s value. | Map the column of the one language you want to keep to the attribute, and check any suggested mapping. The values in the other languages are not imported. |
| Translatable | **Excel workbook**. It leaves a missing value empty, so the import doesn't store a fallback language's value as the language's own. | Map each language's column to the attribute in that language. |

## Related articles

* [Product types](./product-types.html) - create attributes and include them in a product type
* [Common attributes](./common-attributes.html) - attributes every product type includes
* [Custom entities](./custom-entities.html) - the attributes of a custom entity, listed the same way
* [Money attributes](./money-attributes.html) - amounts with a currency
* [Option lists](./option-lists.html) - values chosen from a fixed set of options
* [Country lists](./country-lists.html) - countries, stored as ISO codes
* [Measurements and units](./measurements.html) - numbers with a unit, and measurement sets for dimensions
* [Optimize catalog structure](../start/optimize-catalog-structure.html)