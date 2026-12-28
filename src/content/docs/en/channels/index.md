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
| **Custom entity ‹name›** | [Record of the custom entity](/en/concepts/custom-entities.html). The fields are listed in [Which fields you can map](/en/channels/setup-custom-product-feed.html#which-fields-you-can-map) |
| **Attributes**, **Attribute sections**, **Languages**, **Image variants**, **Categories**, **Price lists** or **Product variant prices** | Attribute, attribute section, language, image variant, category, price list or published price. The fields are listed in [Export settings and prices](/en/channels/settings-and-prices.html) |

To send only what is new or changed, see [Export only recent changes](/en/channels/recent-changes.html).

## Choosing the format

**The card you choose under New channel decides whether the channel writes CSV, Excel or JSON, or
what its own templates write:**

| Card | What the channel writes | Use it when |
|---|---|---|
| **Feed** | CSV, Excel or JSON, chosen in the **Format** step. You can [change a column with a pipeline](/en/channels/change-a-column.html). | The receiving system takes a table or a JSON list. |
| **Template product feed** or **Template "‹entity›" feed** | Whatever the channel's own templates write, such as XML. This is a [template channel](/en/channels/templates.html), and it has no **Format** step. | The output has to match an exact document structure that the other side specified. |

How a feed writes [Option list](/en/concepts/option-lists.html) and [Country list](/en/concepts/country-lists.html) attributes is set for each feed: see [Option lists and Country lists in a feed](/en/channels/setup-custom-product-feed.html#option-lists-and-country-lists-in-a-feed). A template reads the codes of an [Option list](/en/channels/templates/data.html#option-lists) or a [Country list](/en/channels/templates/data.html#country-lists).

## Manage your channels

[Manage channels](/en/channels/manage-channels.html) explains how to duplicate a channel, copy it to
another account, delete and restore it, go back to an earlier version, and see when a feed was last
fetched.
