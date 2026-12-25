---
title: "Find products with an AI client"
description: "What you can filter, count and sort products by when you ask Claude, ChatGPT or another AI client, and how languages and dates are matched."
sidebar:
  order: 3
---

Ask your AI client in your own words. It can find, count and sort your products by any of your
custom attributes and by the fields heavendata keeps for every product, such as **Last updated**.
An attribute doesn't have to be marked **Indexed** for this.

This applies to Claude, ChatGPT and any other AI client you have connected to heavendata. To
connect one, see [Connect Claude to heavendata](/en/ai-clients/connect-claude.html) or
[Connect ChatGPT to heavendata](/en/ai-clients/connect-chatgpt.html).

For example:

- "Which products have no German description?"
- "Show me the products changed since 1 December, the latest first."
- "How many shoes are red or blue and in the category Sale?"
- "List the jackets that weigh less than 500 g, the lightest first."

## What you can filter by

These are the fields every product has:

| Field | What you can ask for |
| --- | --- |
| Product type | One or several product types, or all others |
| Category | Products in a category or in any category below it, or in no category |
| Tags | Products with a tag, with any or all of several tags, without a tag, or with no tags |
| SKU and article number | An exact value, several values, or part of a value |
| Created and Last updated | Before, after or between dates |

Your custom attributes can be filtered by their type:

| Attribute type | What you can ask for |
| --- | --- |
| Text and HTML formatted text | An exact value, several values, or a value that contains, starts with or ends with a text, or doesn't |
| Integer number, Number with decimals, Money and Date | Equal to, less than, greater than or between values |
| Yes/no | Yes or no |
| Option list and Country list | Any, all or none of several options or countries, or how many a product has |
| Object reference | The products that refer to a certain product or custom entity record, or don't |
| Measurement set | Each measurement as a number, such as a width under 40 |
| Assets | How many assets the attribute holds |

For every attribute type, you can also ask for the products with no value, or with any value.

You can combine conditions with *and* and *or*, such as "red, and either in the category Sale or
with no description".

Products can't be filtered by their status or by their prices in a price list.

To find out what your account offers, ask: "Which attributes can I filter shoes by, and how?"

## Search for a text

If you only give a text, such as "trail runner", heavendata looks for it in the product name and
in identifiers such as the SKU, article number and GTIN. To search another attribute, name it:
"products with *waterproof* in the description". Letter case makes no difference.

## Languages

A condition on a translatable attribute matches a value in **any** of the account's languages, unless
you name a language. So "products without a German description" and "products without a
description" are different questions: the first also finds the products that have only an English one.

To sort by a translatable attribute, or to compare its values by order, name a language: "sort by
the German name".

## Dates and times

A date without a time means the start of that day in UTC. If the hours matter, give the time and
your time zone: "changed since 1 December, 8:00, Berlin time".

## Sort the products

You can sort by any field you can filter by, in either direction: "the most expensive first",
"by when they were created, the oldest first". You can't sort by how many options, countries or
assets a product has.

## Product variants

You can ask for product variants instead of products, such as "the product variants in size 42".
Each product variant is tested on its own: a product is found when at least one of its product
variants matches all conditions. Counts are always counts of products.

## Long results and slow searches

| Limit | What to do |
| --- | --- |
| A result holds up to 50 products, and your AI client asks for the next ones | Ask for the count first, or ask for an [export](/en/ai-clients/connect-claude.html#what-claude-can-do), which can use the same conditions and holds every match |
| A search reaches the first 10,000 products or product variants | Narrow the search, or ask for an export |
| A search that takes longer than 15 seconds is stopped | Name a product type or a category, or leave out conditions on part of a text |

If a request names a field your products don't have, or a condition its type doesn't
take, heavendata refuses it and tells your AI client what it can use instead.
