---
title: "Change a column with a pipeline"
description: "Write one date, one Option list or one price of a feed its own way: add a node to the column's field processing pipeline."
sidebar:
  order: 2
---

**To change a value before a feed writes it, add a node to the column's field processing pipeline.** The other columns of the feed stay as they are. This page has the steps for three common cases:

- [Write one Option list or Country list its own way](#write-one-option-list-or-country-list-its-own-way), such as code and label in one column
- [Write one date its own way](#write-one-date-its-own-way), such as `14.12.2026`
- [Write the sale price while a product is on sale](#write-the-sale-price-while-a-product-is-on-sale), and otherwise the price

Every node is described in [Pipeline nodes](/en/reference/pipeline-nodes.html).

## Add a node to a column

1. Open the channel's feed under **Feeds** with **Edit**, and [map the field](/en/channels/setup-custom-product-feed.html#mapping) to the output column.
2. Click the arrow between the source and the output column (**Edit pipeline**).
3. Point at the **Source field**, click the **+** after it, and choose the node.

Then select the node to change its settings, close the pipeline and save the channel.

## Write one Option list or Country list its own way

**To give one column its own format, use the node [Option list to text](/en/reference/pipeline-nodes.html#option-list-to-text).** It writes the value of an Option list or Country list as one text: labels or names, codes, or both, such as `navy (Dark blue)`. Often a simpler setting is enough:

| To set the format for | Use |
| --- | --- |
| Every export and feed that uses the attribute's own setting | **Options in exports** or **Countries in exports**, on the attribute's **Export** tab |
| All Option lists or all Country lists in one feed | **Options in this feed** or **Countries in this feed**, under **Edit file settings**: see [Option lists and Country lists in a feed](/en/channels/setup-custom-product-feed.html#option-lists-and-country-lists-in-a-feed) |
| One column of codes, or of labels or names in one language | That column in the mapping, such as **Color (code)** or **Color (label, en-US)** |
| One column with code and label together, or with a separator of its own | The node **Option list to text** |

1. Map the attribute, for example *Color*, to the output column, and [add the node](#add-a-node-to-a-column) **Option list to text**.
2. Select the node, and set its **Format**, **Language** and **Value separator**.
3. Close the pipeline and save the channel.

## Write one date its own way

**To write one date column in a format of its own, use the node [Date to text](/en/reference/pipeline-nodes.html#date-to-text).** The [**Date format**](/en/channels/setup-custom-product-feed.html#comma-separated-values-csv) on a CSV channel's **Format** step applies to all dates of the file, and an Excel or JSON feed has no such setting. In this example, a *Release date* of December 14, 2026 is written as `14.12.2026`, and the other dates stay as they are:

1. Map *Release date* to the output column, and [add the node](#add-a-node-to-a-column) **Date to text**.
2. Select the node, choose **Custom pattern** as its **Date format**, and enter `dd.MM.yyyy` as the **Pattern**.
3. Close the pipeline and save the channel.

**To move the date as well,** add the node [**Shift date**](/en/reference/pipeline-nodes.html#shift-date) between the **Source field** and **Date to text**. With `3` under **Days**, the column gets `17.12.2026`.

**In an Excel feed, the column then holds text cells, not date cells.** If the date comes from a text attribute, see [What Date to text and Shift date read](/en/reference/pipeline-nodes.html#what-date-to-text-and-shift-date-read).

## Write the sale price while a product is on sale

**To write one field or another, depending on a condition, use the node [If/then/else](/en/reference/pipeline-nodes.html#ifthenelse).** In this example, one output column gets the sale price while a product is on sale, and otherwise the price. The products have three attributes: *Price*, *Sale price*, and *On sale*, a yes/no attribute. The steps are for prices kept in attributes, not in [price lists](/en/concepts/price-lists.html).

1. Map *Price* to the output column, and [add the node](#add-a-node-to-a-column) **If/then/else**.
2. Click **Add source** beside the **Source field**, and choose **Source field**. In its settings, choose *Sale price*. Add *On sale* in the same way.
3. Select the **If/then/else** node. In its condition, choose *"On sale" (Source field)* and turn on **Value**, so that it matches the products that are on sale.
4. Under **Then output**, keep **Input value**, and choose *"Sale price" (Source field)* as the **Input**.
5. Under **Otherwise output**, choose **Input value**, and *"Price" (Source field)* as the **Input**.
6. Close the pipeline and save the channel.

**A product that is on sale but has no sale price gets no value in that column.** To write its price instead, click **Add condition** in the node and add *"Sale price" (Source field)* **Greater than** `0`. Both conditions then have to match:

| *Price* | *Sale price* | *On sale* | The column gets |
| --- | --- | --- | --- |
| 50 | 39.95 | Yes | 39.95 |
| 50 | 39.95 | No, or no value | 50 |
| 50 | None | Yes | 50 |
