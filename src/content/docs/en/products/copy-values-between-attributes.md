---
title: "Copy values between attributes"
description: "Copy the values of one attribute into another on many products in one run, without a file: into a translatable attribute, through nodes that change them on the way, or from product variants up to the whole product."
sidebar:
  order: 3
---

**Copy values between attributes** copies the values of one attribute into another attribute of the same product, on all the products or product variants you choose, in one run. Use it when a new attribute replaces an old one, for example when a *Description* that isn't translatable has to become a translatable one. The attribute you copy from keeps its values.

You need the permission **Edit products**. To change what your [channels](/en/channels.html) get in the same run, you also need **Publish products**.

To enter one new value for many products, to clear a value, or to change a value within its own attribute, use [Bulk edit](/en/products/bulk-edit.html) instead.

## Copy values on many products

**The copy replaces the values in the attributes you copy into, and it can't be undone.** If you may need the old values back, [export the products](/en/products/product-list.html#exporting-products) with **Latest saved data** first. If you also [change published products](#change-published-products-too), export them a second time with **Published data**.

For example, to copy *Description* into the English value of the translatable attribute *Product description*:

1. On the [product list](/en/products/product-list.html), choose [which products to change](#which-products-the-copy-changes).
2. Click **Actions** and choose **Copy values between attributes**.
3. On **Map fields**, click **Add mapping** and choose the field to copy from, *Description*.
4. In the new row, click the field under **Copy into** and choose *Product description (en-US)*.
5. To copy other attributes in the same run, click **Add mapping** again. Click **Next**.
6. On **Copy options**, choose whether to [change published products too](#change-published-products-too), and what happens to [attributes that product variants share](#copy-from-product-variants-to-the-whole-product). Both options are off by default. Click **Next**.
7. On **Review**, check the number of products and the mappings. Then click the button that counts them, for example **Copy values in 12 products**.

The run works in the background, so you can close the window once it has started. [Check the result](#check-the-result) when it has finished.

One field can be copied into several others: click the **+** at the end of its row. Each field can be copied into only once in a run.

You can copy between attributes only, not from or into categories, tags or prices. The [identifier attribute](/en/concepts/attribute-roles.html) can be copied from, but not into.

### Which products the copy changes

| Selected in the list | The copy changes |
| --- | --- |
| Some products or product variants | The selected ones |
| Nothing | **Everything the list shows** with its search, categories and filters applied. Without any of them, that is every product that isn't archived |

**Unlike the other actions, the copy also runs when nothing is selected.** **Review** says which of the two applies, for example *Applies to all 1,180 products that match the filter.*

While the list shows products, the copy applies to every product variant of each product. With **List product variants** on, it applies to the product variants only. An attribute that product variants share still changes for all of them, also for those you didn't select.

## What is copied

| The field you copy from | What happens to the field you copy into |
| --- | --- |
| Has a value | Its value is replaced |
| Is empty | It keeps its value. The only exception is an [option for shared attributes](#copy-from-product-variants-to-the-whole-product) |
| Has a value that doesn't fit, for example text for a number or an option the list doesn't have | It keeps its value, and the log file says why |

If the product's [product type](/en/concepts/product-types.html) doesn't include the attribute you copy into, nothing is copied into it, and the log file says so.

**An attribute that splits products into [product variants](/en/concepts/product-variants.html), such as a color or a size, is never changed.** The log file names the products where a mapping copies into one.

All mappings read the values from before the run, so their order makes no difference. With two mappings you can swap the values of two attributes.

### Translatable attributes

A translatable attribute is offered as a whole, for example *Product description*, and once for each language, for example *Product description (de-DE)*.

| Copy from | Copy into | Result |
| --- | --- | --- |
| An attribute that isn't translatable | One language | That language gets the value |
| An attribute that isn't translatable | The whole translatable attribute | Your account's [default language](/en/concepts/languages.html) gets the value |
| A whole translatable attribute | Another whole translatable attribute | Each language gets its own value |
| One language | One language, or an attribute that isn't translatable | The value of that language is copied |
| A whole translatable attribute | An attribute that isn't translatable | Nothing is copied, and the log file says so. Copy from one language instead |

Languages that get no value keep the one they have.

## Change values on the way

A mapping can run each value through nodes before it is saved, for example to remove spaces or to read a number from a text. The nodes are the ones that imports and channels use; [Field processing pipeline nodes](/en/reference/pipeline-nodes.html) lists them with their settings.

1. Choose both fields of the mapping.
2. Click the arrow between them. The field processing pipeline opens.
3. Add the nodes and close the pipeline.

A node that gives no value, or an empty one, leaves the field you copy into as it is. If a node can't convert a value, the field keeps its value too, and the log file names the node.

In a **JavaScript** or **Text template** node, `record` holds all attributes of the product variant, unlike in a bulk edit.

## Copy from product variants to the whole product

Product variants can hold a value each while the attribute you copy into holds [one value for all of them](/en/concepts/product-variants.html#choose-which-attributes-each-level-holds), for the whole product or, for example, for each color. This is the case when you move *Material* from every size up to the product. **Copy the first product variant's value into fields that product variants share**, on **Copy options**, decides what is copied:

| The product variants have | Option off (the default) | Option on |
| --- | --- | --- |
| All the same value | The value is copied | The value is copied |
| Different values | Nothing is copied, and the log file says so | The first value that isn't empty is copied |
| A value in some, none in others | Nothing is copied, and the log file says so | The first value that isn't empty is copied |
| No value in any of them | The shared attribute keeps its value | **The shared attribute is cleared** |

- **Values are compared after the nodes have run.** Two different values that a node makes equal count as the same.
- **Don't rely on which product variant is the first.** Turn the option on only if any of the values will do.
- **With List product variants on, only the selected product variants count.** With the option off, select all product variants that share the attribute. Otherwise nothing is copied, even if their values are the same.
- **If a value can't be copied from one of the product variants,** for example because a node can't convert it, nothing is copied into the shared attribute, and the log file says so.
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

## Check the result

The window shows the result when the run has finished. If you closed it, click **Active jobs** in the header and select the run. If it is no longer listed there, find it under **Settings → Background jobs**, which needs the permission **View background jobs**; see [Background jobs](/en/troubleshooting/background-jobs.html).

| Message | What it means |
| --- | --- |
| *Copied values in 12 products.* | The copy changed these products. |
| *Some values couldn't be copied in 3 products.* | At least one mapping was skipped in these products. Their other mappings were copied. The message can appear together with *Copied values*. |
| *Couldn't copy values in 3 products.* | Nothing was changed. In these products, at least one mapping was skipped. |
| *No values needed copying.* | The fields already hold these values, or the fields you copy from are empty. |

To see which values couldn't be copied, click **View details** and choose `copy-values-log.txt` under **Log files**. Each line names the product, the field, the reason and what to do about it.

### If the run stops partway

The changes made until then are kept. What to do depends on your mappings:

- **No mapping copies from a field that the run also copies into:** run the same copy again. It finishes the rest.
- **A mapping does,** for example when you swap two attributes or change an attribute's values in place: don't copy the same products again, because their values would change a second time. If the run's message refers you to the log file, the file lists the products that were changed: leave them out. If the message tells you to find them yourself, compare the products' values first.
