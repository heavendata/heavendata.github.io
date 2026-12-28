---
title: "Bulk edit"
description: "Set, clear or transform attribute values on many products or product variants in one run, and choose whether published products change too."
sidebar:
  order: 2
---

**Bulk edit** changes attribute values on all the products or product variants you select, in one run. For each attribute, you set one new value, clear the value, or transform the value each product already has, for example to replace a word in every material text.

The records of a [custom entity](/en/concepts/custom-entities.html#change-many-records-at-once) have a bulk edit too, with [a few differences](#bulk-edit-custom-entity-records).

You need the permission **Edit products**. To change what your [channels](/en/channels.html) get in the same run, you also need **Publish products**.

Bulk edit changes attribute values only. To publish, unpublish, archive or delete many products, use the [action of that name](/en/products/product-list.html#acting-on-a-selection) on the product list. To copy the values of one attribute into another, use [Copy values between attributes](/en/products/copy-values-between-attributes.html).

## Change values on many products

**A bulk edit can't be undone.** If you may need the old values back, [export the selected products](/en/products/product-list.html#exporting-products) with **All product attributes** and **Latest saved data** first. If you also [change published products](#change-published-products-too), export them a second time with **Published data**: a published value can differ from the saved one, and the bulk edit replaces both.

1. On the [product list](/en/products/product-list.html#selecting-products), select the products. To change only some product variants, turn on **List product variants** first and select those.
2. Click **Actions** and choose **Bulk edit**. The window says how many products or product variants it applies to.
3. Click **Add attribute** and choose the attribute.
4. Choose [what happens to its value](#choose-what-happens-to-the-value), and enter what that needs.
5. To change more attributes in the same run, click **Add attribute** again. Each attribute can have one row.
6. To let your channels get the changes too, select [**Apply changes to published products**](#change-published-products-too).
7. Click the button that counts your selection, for example **Change values in 12 products**.

The run works in the background, so you can close the window once it has started. [Check the result](#check-the-result) when it has finished.

**A product that doesn't have an attribute stays as it is.** Which attributes a product has depends on its [product type](/en/concepts/product-types.html).

The [identifier attribute](/en/concepts/attribute-roles.html) isn't offered, because a bulk edit can't change it.

### Which product variants change

| The list shows | The bulk edit changes |
| --- | --- |
| Products | Every product variant of the selected products |
| Product variants, with **List product variants** on | The selected product variants |

**An attribute that several product variants share changes for all of them,** also for those you didn't select, for example a name set on the product. Each [variant configuration](/en/concepts/product-variants.html#choose-which-attributes-each-level-holds) sets which attributes are shared.

**Don't change an attribute that splits products into [product variants](/en/concepts/product-variants.html), such as a color or a size, for a whole selection.** The bulk edit doesn't warn you: **Set value** or **Replace options** gives all the selected product variants the same value, and **Clear value** can leave them without one. You can then no longer tell the product variants of a product apart by it. **Remove options** can't take the last option of such an attribute from a product variant: the bulk edit then changes no attribute of that product, and the [log file](#check-the-result) names the product variant. It can still leave two product variants with the same options. To take an option off all products, follow [Delete an option or change its code](/en/concepts/option-lists.html#delete-an-option-or-change-its-code).

## Choose what happens to the value

| Choice | What it does |
| --- | --- |
| **Set value** | Replaces the value with the one you enter. A yes/no attribute starts on No. Not offered for **Assets** attributes, and [doesn't work on translatable attributes](#translatable-attributes). |
| **Transform value** | Changes the value each product already has; see [Transform values](#transform-values). |
| **Clear value** | Removes the value. |

An [Option list](/en/concepts/option-lists.html) has these choices in place of **Set value**. A [Country list](/en/concepts/country-lists.html) has the same ones for countries, such as **Add countries**.

| Choice | What it does |
| --- | --- |
| **Add options** | Adds the options you pick and keeps the others. Not offered if the attribute's **Maximum count** is 1. |
| **Remove options** | Removes the options you pick and keeps the others. |
| **Replace options** | Removes all options and sets the ones you pick. |

### Translatable attributes

**Transform value** and **Clear value** change **All languages**. To change only some, choose **Specific languages** and pick them; the other languages keep their values.

**Set value doesn't work on a translatable attribute that holds a value for each language.** The run then changes nothing, not even the other attributes in the window, and its log file says that the field doesn't take the value. To set such a value on many products, [import it from a file](/en/import/import-products.html). Option lists and Country lists aren't affected, because their value is the same in every language.

## Transform values

**Transform value** runs each product's value through one or more nodes and saves the result in the same attribute. The nodes are the ones that imports and channels use; [Field processing pipeline nodes](/en/reference/pipeline-nodes.html) lists them with their settings.

For example, to change *Polyester* to *Recycled polyester* in every material text:

1. Add the attribute that holds the material and choose **Transform value**.
2. Click **Add node** and choose **Replace text**.
3. Click **Add replacement**. Enter `Polyester` under **Search** and `Recycled polyester` under **Replacement**. **Case sensitive** is on, so *polyester* with a small p isn't replaced; turn it off to replace both.
4. Click the button that counts your selection.

You can add several nodes. They run from top to bottom, each on the result of the one before. To change the order, drag a node by its handle, or open its **More actions** and choose **Move up** or **Move down**.

### Sort, shorten and filter assets

These nodes change which assets, such as images, a product has in an **Assets** attribute, and in which order:

| Node | What it does |
| --- | --- |
| **Sort assets** | Sorts the assets by **File name** or **Name**, so that `shirt_01.jpg` comes before `shirt_02.jpg` |
| **Keep first items** | Keeps the first assets, such as the first 3, and removes the others |
| **Filter assets by file type** | Keeps only the assets of the file types you choose, or removes only those |

[Lists of assets](/en/reference/pipeline-nodes.html#lists-of-assets) explains how the nodes sort, and how they tell an asset's file type.

**[Export the products first](#change-values-on-many-products) if you may want the old lists back.** A bulk edit can't put removed assets back on a product. The assets themselves stay in [Assets](/en/assets.html).

For example, to keep the first 3 JPEG images of every product, in the order of their file names:

1. Add the attribute that holds the images and choose **Transform value**.
2. Click **Add node** and choose **Filter assets by file type**. Under **File types**, choose **JPEG (.jpg)**. By default, a product without a JPEG then [loses all its images](#when-an-assets-attribute-is-cleared). If you select **Keep all assets if none would be left**, it keeps its first 3 images of any type instead.
3. Add the node **Sort assets**. It sorts by file name in ascending order unless you change it.
4. Add the node **Keep first items** and enter `3` under **Number of items to keep**.
5. Click the button that counts your selection.

The order of the nodes matters: with **Keep first items** at the top, a JPEG in fourth place would be removed before the filter runs.

### When an Assets attribute is cleared

**Transform value clears an attribute in one case only:** it is an **Assets** attribute, **Filter assets by file type** leaves no asset, and no later node changes that empty result. For example, a filter that keeps only **PNG** clears the attribute of a product whose only image is a JPEG.

- **Sort assets**, **Keep first items**, another **Filter assets by file type** and an **If/then/else** that gives the list on unchanged don't prevent it. With any other node after the filter, the attribute isn't cleared: it keeps its value, unless the node gives other assets, for example **Join lists** with the images of a second attribute.
- In a translatable attribute, only the languages without an asset left are cleared.
- If the filter reads another attribute through a [**Source field**](#combine-several-attributes), the row's own attribute is cleared, whatever it holds.
- With [**Apply changes to published products**](#change-published-products-too) selected, the published value is cleared too.

To prevent this, select **Keep all assets if none would be left** in every **Filter assets by file type** of the row. The filter then passes on all its assets, and the nodes after it can still remove some.

A product whose attribute was cleared counts as changed in the result, and the log file doesn't say that it was cleared. To find such products afterwards, open **Filter** on the product list, add a condition, choose the attribute, then **Count** under **Property**, and **Equals** `0`; see [What a condition matches](/en/products/product-list.html#what-a-condition-matches). This also finds the products that had no assets before. For a translatable attribute, it checks only your [working language](/en/concepts/languages.html#working-language).

### When a product keeps its value

| What happens | The attribute | In the log file |
| --- | --- | --- |
| Every attribute the nodes read is empty. That is the attribute itself, unless you [combine several attributes](#combine-several-attributes) | Stays as it is | No |
| The nodes give no value, for example **Text to number** on `approx. 12` | Keeps its value | Yes |
| The result doesn't fit the attribute, for example text for a number or an option the list doesn't have | Keeps its value | Yes |
| The nodes can't read one item of a list | Keeps the whole list | Yes |
| The attribute holds one value for several product variants, and the nodes read an attribute that [each of them holds its own value for](/en/concepts/product-variants.html#choose-which-attributes-each-level-holds) | Keeps its value | Yes |
| The attribute isn't translatable, and the nodes read a translatable attribute in all its languages instead of one | Keeps its value | Yes |

In a translatable attribute, this is decided for each language: one language can keep its value while the others change. The product's other attributes in the bulk edit change either way.

A node setting such as **Empty value** doesn't clear the attribute here, unlike in an import. To remove a value, use **Clear value**.

### Combine several attributes

To work a value out from other attributes, use the pipeline editor, the same one as in imports and channels. For example, to join brand and model into a title:

1. Add the title attribute and choose **Transform value**.
2. Click **Edit pipeline**. The pipeline starts with a **Source field** that reads the title itself. Select it and choose the brand attribute instead.
3. Add the node **Join texts** after it, and set its **Separator** to a space.
4. Click **Add source** beside the first **Source field**. Choose **Source field**, then the model attribute.
5. Close the editor, and click the button that counts your selection.

A **Source field** can read any attribute of the product, but [some combinations can't give a value](#when-a-product-keeps-its-value). The result is always saved in the row's own attribute. The editor also offers **Static value**, but a bulk edit with one in it can't start: to write a fixed value, use **Set value**, except on [translatable attributes](#translatable-attributes).

**In a bulk edit, a JavaScript or Text template node doesn't see the whole product.** Its `record` holds only the row's own attribute and the attributes that a **Source field** in the same pipeline reads. Any other attribute counts as missing: a Text template saves the text without that part, and a script gets `undefined`, which it can write into the text as the word *undefined*. Add a **Source field** for each attribute the script or template reads from `record`.

If the attribute isn't translatable, turn off **Per language** in a Text template node. It is on by default, and the attribute then keeps its value.

A pipeline that reads another attribute, or more than one, is shown in the row only as its number of nodes. To change it, click **Edit pipeline** again.

## Change published products too

**Apply changes to published products** decides whether your channels get the changes with this run:

| The checkbox is | What changes |
| --- | --- |
| Not selected (the default) | Only the latest saved data. Your channels get the changes once you publish the products. A product that was **Published** becomes **Modified**. |
| Selected | The latest saved data and the published data, so your channels get the changes. |

With the checkbox selected:

- **Only the attributes in this bulk edit are published.** Other saved changes of a product stay unpublished.
- **Product variants that aren't published stay unpublished.**
- **A transformed value is published as it was saved.** The nodes run once, on the latest saved data.
- **Required attributes and minimum counts aren't checked.** If you clear a [Required](/en/products.html#required-attributes) attribute, the published product no longer has a value for it. If you remove options, it can hold fewer than the attribute's [**Minimum count**](/en/products.html#minimum-count).

## Check the result

The window shows the result when the run has finished. If you closed it, click **Active jobs** in the header and select the run. If it is no longer listed there, find it under **Settings → Background jobs**, which needs the permission **View background jobs**; see [Background jobs](/en/troubleshooting/background-jobs.html).

| Message | What it means |
| --- | --- |
| *Values changed in 12 products.* | The bulk edit changed these products. |
| *Some values couldn't be changed in 3 products.* | These products kept at least one value. The message can appear together with *Values changed*. The log file names each product, the attribute and the reason. |
| *No values needed changing.* | There was nothing to change, for example because the values to clear were already empty, or because the products don't have these attributes. |
| *Couldn't run the bulk edit.* | Nothing was changed. The message says why, or refers you to the log file. |

To open the log file, click **View details** and choose `bulk-edit-log.txt` under **Log files**.

**If a run with Transform value stops partway, don't run it again on the same products.** The products it already changed would be transformed a second time: a price raised by 5% would be raised by 5% again. If the run's message refers you to the log file, the file lists the changed products: leave them out when you start the bulk edit again. If the message tells you to find them yourself, compare the products' values first.

## Bulk edit custom entity records

To change many records of a [custom entity](/en/concepts/custom-entities.html), open its list, [tick the records](/en/concepts/custom-entities.html#change-many-records-at-once) and click **Bulk edit** above the list. You choose attributes and what happens to their values as for products, and **Transform value** has the same nodes. These things differ:

- **Channels get the changes at once.** Records have no draft and no published version, so there is no **Apply changes to published products**, and the permission **Edit products** is enough. The bulk edit can't be undone: [export the records first](/en/concepts/custom-entities.html#change-many-records-at-once) if you may need the old values back.
- **A required attribute can't be emptied.** **Clear value** isn't offered for it. If another change would leave it empty in a record, for example **Remove options** that takes away the last option, the attribute keeps its value there. The record's other changes are made.
- **A record that already lacks a required value stays as it is,** with all its values, unless the same bulk edit gives it every required value it lacks. Add the missing values on the record's page, then run the bulk edit again with only this record ticked.
- **Set value on a translatable attribute stops the bulk edit before it starts.** The window stays open with the message *Couldn't change the values.*, there is no log file, and no record is changed, not even in the other attributes. Remove the row to run the rest, and [import the values](/en/concepts/custom-entities.html#translatable-columns-in-an-import-file) instead. The import needs an [identifier attribute](/en/concepts/custom-entities.html#general): without one, **Import** on the list creates a new record from every row. As for products, Option lists and Country lists aren't affected.

The [result](#check-the-result) counts records, and the log file is `custom-entity-bulk-edit-log.txt`. It names each record that kept a value and says why.
