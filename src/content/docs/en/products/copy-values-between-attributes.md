---
title: "Copy values between attributes"
description: "Copy the values of one attribute into another on many products in one run, without a file: into a translatable attribute, through nodes that change them on the way, or from product variants up to the whole product."
sidebar:
  order: 3
---

**Copy values between attributes** copies the values of one attribute into another attribute of the same product, on all the products or product variants you choose, in one run. Use it when a new attribute replaces an old one, for example when a *Description* that isn't translatable has to become a translatable one. The attribute you copy from keeps its values, unless the same run also copies into it.

You need the permission **Edit products**. To change what your [channels](/en/channels.html) get in the same run, you also need **Publish products**.

You can copy between attributes only, not from or into categories, tags or [price lists](/en/concepts/price-lists.html). The [identifier attribute](/en/concepts/attribute-roles.html) can be copied from, but not into.

To enter one new value for many products, to clear a value, or to change a value within its own attribute, use [Bulk edit](/en/products/bulk-edit.html) instead.

The records of a custom entity have the same action: see [Copy values on custom entity records](#copy-values-on-custom-entity-records).

## Copy values on many products

**The copy replaces the values in the attributes you copy into, and it can't be undone.** If you may need the old values back, [export the products](/en/products/product-list.html#exporting-products) with **All product attributes** and **Latest saved data** first. If you also [change published products](#change-published-products-too), export them a second time with **Published data**.

For example, to copy *Description* into the English value of the translatable attribute *Product description*:

1. On the [product list](/en/products/product-list.html), choose [which products to change](#which-products-the-copy-changes).
2. Click **Actions** and choose **Copy values between attributes**.
3. On **Map fields**, click **Add mapping** and choose the field to copy from, *Description*.
4. In the new row, click the field under **Copy into** and choose *Product description (en-US)*.
5. To copy other attributes in the same run, click **Add mapping** again. Click **Next**.
6. On **Copy options**, choose whether to [change published products too](#change-published-products-too), and what happens to [attributes that product variants share](#copy-from-product-variants-to-the-whole-product). Both options are off by default. Click **Next**.
7. On **Review**, check the number of products and the mappings. It doesn't show the [nodes](#change-values-on-the-way) of a mapping. Then click the button that counts the products, for example **Copy values in 12 products**.

The run works in the background, so you can close the window once it has started. [Check the result](#check-the-result) when it has finished.

One field can be copied into several others: click the **+** at the end of its row. Each field can be copied into only once in a run; a translatable attribute and one of its languages count as the same field.

### Which products the copy changes

| Selected in the list | The copy changes |
| --- | --- |
| Some products or product variants | The selected ones |
| Nothing | **Everything the list shows** with its search, categories and filters applied. Without any of them, that is every product that isn't archived |

**Unlike the other actions, the copy also runs when nothing is selected.** **Review** says which of the two applies, for example *Applies to all 1,180 products that match the filter.*

While the list shows products, the copy applies to every product variant of each product. With **List product variants** on, it applies to the product variants only. If the copy changes an attribute that product variants share, it changes for all of them, also for those you didn't select. [Copy from product variants to the whole product](#copy-from-product-variants-to-the-whole-product) says when a selection of only some of them is enough.

## What is copied

| The field you copy from | What happens to the field you copy into |
| --- | --- |
| Has a value | Its value is replaced |
| Is empty | It keeps its value. The only exception is an [option for shared attributes](#copy-from-product-variants-to-the-whole-product) |
| Has a value that doesn't fit, for example text without a number for a number attribute, or an option the list doesn't have | It keeps its value, and the log file says why |

**A number attribute or a [money attribute](/en/concepts/money-attributes.html) takes the number from a text,** so `12 kg` becomes `12`. The log file doesn't mention what was left out. A minus sign or hyphen beside the number makes it negative: `A-12` becomes `-12`. If a point, a comma or a hyphen in the text keeps the number from being read, as in `ca. 12 kg` or `10 - 20 cm`, nothing is copied, and the log file says why. A comma counts as a thousands separator, not as the decimal separator: `2,5` becomes `25`, and `12,99 €` becomes `1299`. If your texts have decimal commas, add the node **Text to number** to the mapping, with `,` as its **Decimal separator**; see [Change values on the way](#change-values-on-the-way).

If the product's [product type](/en/concepts/product-types.html) doesn't include the attribute you copy into, nothing is copied into it, and the log file says so.

**An attribute that splits products into [product variants](/en/concepts/product-variants.html), such as a color or a size, is never changed.** The log file names the products where a mapping copies into one.

**A copy between two [money attributes](/en/concepts/money-attributes.html) doesn't convert the currency.** The amount is copied as it is: `100` in euros becomes `100` in Swiss francs, and the app doesn't warn you.

All mappings read the values from before the run, so their order makes no difference. With two mappings you can swap the values of two attributes.

### Translatable attributes

A translatable attribute is offered as a whole, for example *Product description*, and once for each language, for example *Product description (de-DE)*. A translatable attribute whose value is the same in every language, such as an [Option list](/en/concepts/option-lists.html), is offered only as a whole, and the table below doesn't apply to it. The options of an Option list are copied into another one whether or not either of them is translatable.

| Copy from | Copy into | Result |
| --- | --- | --- |
| An attribute that isn't translatable | One language | That language gets the value |
| An attribute that isn't translatable, or one language | A whole translatable attribute | Your account's [default language](/en/concepts/languages.html#a-languages-settings) gets the value. If the account has no default language, nothing is copied: copy into one language instead |
| A whole translatable attribute | Another whole translatable attribute | Each language gets its own value |
| One language | One language, or an attribute that isn't translatable | The value of that language is copied |
| A whole translatable attribute | An attribute that isn't translatable | Nothing is copied, and the log file says so. Copy from one language instead |

Languages that get no value keep the one they have. An empty language isn't filled from its [fallback language](/en/concepts/languages.html#fallback-languages), except by a [Text template node](#change-values-on-the-way).

**Don't copy a whole translatable attribute into a single language.** The window doesn't refuse it, and the run reports success, but the language then holds the values of all languages as one technical text, such as `I18N(de-DE:"Hemd")`. Copy from one language instead.

## Change values on the way

A mapping can run each value through nodes before it is saved, for example to remove spaces or to read a number from a text. The nodes are the ones that imports and channels use; [Field processing pipeline nodes](/en/reference/pipeline-nodes.html) lists them with their settings.

1. Choose both fields of the mapping.
2. Click the arrow between them. The field processing pipeline opens.
3. Add the nodes and close the pipeline.

A node that gives no value, or an empty one, leaves the field you copy into as it is. The log file doesn't mention it, for example when **Text to number** finds no number in a text. If a node fails, such as a script with an error, the field keeps its value too, and the log file names the node.

In a **JavaScript** or **Text template** node, `record` holds all attributes of the product variant or custom entity record, unlike in a bulk edit.

**In a Text template node, turn off Per language unless you copy into a whole translatable attribute.** With it off, copy from one language, not from a whole translatable attribute: the text would otherwise hold the values of all languages in technical form. **Per language** is on by default, and the node then gives a value for every language:

| Copy into | Result with **Per language** on |
| --- | --- |
| A whole translatable attribute | Every language gets the text made for it. Where the attribute you copy from has no value in a language, the text uses the [fallback language](/en/concepts/languages.html#fallback-languages)'s value |
| One language | The same [technical text](#translatable-attributes) as when you copy a whole translatable attribute into one language |
| An attribute that isn't translatable | Nothing is copied, and the log file says so |

## Copy from product variants to the whole product

When you copy from an attribute that each product variant holds into one that they [share](/en/concepts/product-variants.html#choose-which-attributes-each-level-holds), the option **Copy the first product variant's value into fields that product variants share** on **Copy options** decides what is copied. For example, you move *Material* from every size up to the product, or up to each color.

| In the attribute you copy from, the product variants have | Option off (the default) | Option on |
| --- | --- | --- |
| All the same value | The value is copied | The value is copied |
| Different values | Nothing is copied, and the log file says so | The first value that isn't empty is copied |
| A value in some, none in others | Nothing is copied, and the log file says so | The first value that isn't empty is copied |
| No value in any of them | The shared attribute keeps its value | **The shared attribute is cleared**, or only the language the copy would have filled |

- **Values are compared after the nodes have run.** Two different values that a node makes equal count as the same. The attribute is cleared only if the values were empty before the nodes ran.
- **Don't rely on which product variant is the first.** Turn the option on only if any of the values will do.
- **With List product variants on, only the selected product variants count:**
  - With the option off, select all product variants that share the attribute. Otherwise nothing is copied, even if their values are the same.
  - With the option on, the shared attribute is cleared if the selected product variants have no value to copy from, even if one you didn't select has one.
- **If a node fails for one of the product variants,** nothing is copied into the shared attribute, and the log file says so.
- **A mapping with a JavaScript or Text template node never clears the attribute.**
- **A Required attribute can be cleared too.** The product can then [not be published](/en/products.html#what-refuses-a-publish) until it has a value again.

The option applies to all mappings of the run. To use it for one attribute only, copy that attribute in a run of its own.

## Change published products too

**Apply changes to published products**, on **Copy options**, decides whether your channels get the values with this run:

| The checkbox is | What changes |
| --- | --- |
| Not selected (the default) | Only the latest saved data. Your channels get the values once you publish the products. A product that was **Published** becomes **Modified**. |
| Selected | The latest saved data and the published data, so your channels get the values. |

With the checkbox selected:

- **Only the attributes you copy into are published.** Other saved changes of a product stay unpublished.
- **Product variants that aren't published stay unpublished.**
- **The values come from the latest saved data,** also if the published product still has another value in the attribute you copy from.
- **Required attributes and minimum counts aren't checked.** If the [option for shared attributes](#copy-from-product-variants-to-the-whole-product) clears a [Required](/en/products.html#required-attributes) attribute, the product stays published without a value for it. A copied list can hold fewer items than the attribute's [**Minimum count**](/en/products.html#minimum-count).

## Check the result

The window shows the result when the run has finished. If you closed it, click **Active jobs** in the header and select the run. If it is no longer listed there, find it under **Settings → Background jobs**, which needs the permission **View background jobs**; see [Background jobs](/en/troubleshooting/background-jobs.html).

| Message | What it means |
| --- | --- |
| *Copied values in 12 products.* | The copy changed these products. |
| *Some values couldn't be copied in 3 products.* | At least one mapping was skipped in these products. The message can appear together with *Copied values*. |
| *Couldn't copy values in 3 products.* | Nothing was changed. In these products, at least one mapping was skipped. |
| *No values needed copying.* | The fields already hold these values, the fields you copy from are empty, or the nodes gave no value. |

With **List product variants** on, the messages count product variants.

**When a mapping is skipped in a product, its other mappings are still copied,** except any that would change a field the skipped mapping copies from. A mapping with a JavaScript or Text template node counts as copying from every field: if it is skipped, nothing is copied in that product.

To see which values couldn't be copied, click **View details**, then **View** beside `copy-values-log.txt` under **Log files**. Each line names the field, the reason and what to do about it. It also names the product, or the product variant if each product variant holds the field. A line about a shared field names neither if only the product variants have an SKU and the product has no [base code](/en/concepts/attribute-roles.html).

### If the run stops partway

The changes made until then are kept. What to do depends on your mappings:

- **No mapping copies from a field that the run also copies into, and none has a JavaScript or Text template node:** run the same copy again. It finishes the rest.
- **Any other run,** for example one that swaps two attributes or changes an attribute's values in place: don't copy the same products again, because their values would change a second time. If the run's message refers you to the log file, the file lists the products that were changed: leave them out. If the message tells you to find them yourself, compare the products' values first.

## Copy values on custom entity records

To copy values between attributes of many records of a [custom entity](/en/concepts/custom-entities.html), open its list, [tick the records](/en/concepts/custom-entities.html#change-many-records-at-once) and click **Copy values between attributes** above the list. You map fields as for products, and [what is copied](#what-is-copied), [translatable attributes](#translatable-attributes) and [nodes](#change-values-on-the-way) work the same. These things differ:

- **Only the ticked records are changed.** The button shows only while records are ticked, so there is no copy with nothing selected.
- **Channels get the changes at once.** Records have no draft and no published version, and no product variants, so there is no **Copy options** step, and the permission **Edit products** is enough. The copy can't be undone: [export the records first](/en/concepts/custom-entities.html#change-many-records-at-once) if you may need the old values back.
- **An empty value is never copied,** whether or not the attribute you copy into is required: if the field you copy from is empty in a record, the field you copy into keeps its value there.
- **A record that already lacks a required value stays as it is,** with all its values, unless the same copy gives it every required value it lacks. Add the missing values on the record's page, then copy again with only this record ticked.

The [result](#check-the-result) counts records, and the log file is `custom-entity-copy-values-log.txt`. It names each record in which a value couldn't be copied and says why. If a record was left unchanged as a whole, its line names no field, but the text names the required attributes the record lacks. [If the run stops partway](#if-the-run-stops-partway) applies to records too.
