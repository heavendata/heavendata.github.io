---
title: "Channels & feeds"
description: "Get product data out, in the shape the receiving system demands."
sidebar:
  order: 0
  label: "Overview"
---

A **channel** takes records, such as a selection of your products, formats them, and delivers them
somewhere — a feed URL, a file server, or an inbox.

## What a feed can contain

A channel has one or more feeds, and each feed reads one kind of record. You choose it with
**New feed** under **Feeds**:

| New feed | One record for each |
|---|---|
| **Product data** | Product variant, or product without product variants — see [Custom product feeds](/en/channels/setup-custom-product-feed.html) |
| **Custom entity ‹name›** | [Record of the custom entity](/en/concepts/custom-entities.html) |
| **Attributes**, **Attribute sections**, **Languages**, **Image variants**, **Categories**, **Price lists** or **Product variant prices** | Attribute, attribute section, language, image variant, category, price list or published price. The fields are listed in [Export settings and prices](/en/channels/settings-and-prices.html) |

## Choosing the format

**You decide how a channel formats its data when you create it,** by the card you choose under
**New channel**:

| Card | What the channel writes | Use it when |
|---|---|---|
| **Feed** | CSV, Excel or JSON, chosen in the **Format** step. You can shape each field with a [field processing pipeline](/en/reference/pipeline-nodes.html). | The receiving system takes a table or a JSON list. |
| **Template product feed** or **Template "‹entity›" feed** | Whatever the channel's own templates write, such as XML. This is a [template channel](/en/channels/templates.html), and it has no **Format** step. | The output has to match an exact document structure that the other side specified. |

For an [Option list](/en/concepts/option-lists.html) attribute, a feed in CSV, Excel or JSON writes codes, labels, both, or one yes/no column per option: you choose it [for the feed](/en/channels/setup-custom-product-feed.html#option-lists-in-a-feed). A template reads the [codes](/en/channels/templates/data.html#option-lists).

A [Country list](/en/concepts/country-lists.html) attribute works the same way, with countries' names in place of labels: see [Country lists in a feed](/en/channels/setup-custom-product-feed.html#country-lists-in-a-feed), and [Country lists](/en/channels/templates/data.html#country-lists) for templates.

## Saving a channel before Publishing is complete

A channel that publishes by **File transfer** or **Email** can be saved before its
**Publishing** step is complete. Until the step has what the channel needs to deliver,
the channel is saved disabled: it does not run on its schedule, and it can be neither
enabled nor run by hand.

| Publishing | The channel can be enabled once it has |
|---|---|
| **File transfer** | a host name, and for SFTP a username |
| **Email** | a **Subject**, and at least one address under **Recipients**, one address per line. Addresses typed on one line, separated by commas, semicolons or spaces, keep the channel disabled. |

## When a feed was last fetched

**A channel's Dashboard shows when another system last fetched each feed**, so you can check
that the receiving system still reads it. It is a line under the feed's URL, shown only on a
channel that publishes by **HTTP pull**.

| The line says | What it means |
|---|---|
| *Last fetched 9 hours ago* | The last fetch of the feed's file. Point at the line for the date and time. |
| *No fetch recorded since ‹date›* | No fetch is recorded since that date; an earlier one isn't known. Recording began on November 19, 2026, and a fetch is kept for 90 days. |

| Request to the feed's URL | Counts as a fetch? |
|---|---|
| A complete download of the file, or of a part of it | Yes |
| A request answered with `304 Not Modified`, because the system already has the current file | Yes |
| A download that was broken off | No |
| A `HEAD` request, which asks only for the file's headers | No |
| A refused request, for example with a wrong password | No |

**Every reader counts, you included.** Opening the feed's URL yourself moves the time, and so does
a second system that reads the same feed. The dashboard doesn't show who fetched it.

Fetches are recorded per file name. If you rename a feed's file, the line starts again without a
fetch. A feed with a date placeholder in its file name, such as `products_{yyyyMMdd}.csv`, shows the last fetch
of the file that its latest run wrote.

## Manage your channels

[Manage channels](/en/channels/manage-channels.html) explains what you can do with a channel that
exists:

- [Duplicate a channel](/en/channels/manage-channels.html#duplicate-a-channel) in the same account
- [Copy a channel to another account](/en/channels/manage-channels.html#copy-a-channel-to-another-account)
- [Delete a channel, and restore it](/en/channels/manage-channels.html#deleting-and-restoring-a-channel)
- [See earlier versions of a channel, and restore one](/en/channels/manage-channels.html#versions)
