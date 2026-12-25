---
title: "Find products with an AI client"
description: "What you can filter, count and sort products by when you ask Claude, ChatGPT or another AI client, and how languages and dates are matched."
sidebar:
  order: 3
---

Ask your AI client in your own words. It can find and count your products by any of your
custom attributes and by the fields heavendata keeps for every product, such as **Last updated**, and
sort what it finds. An attribute doesn't have to be marked **Indexed** for this.

First [connect Claude or another AI client](/en/ai-clients/connect-claude.html), or
[connect ChatGPT](/en/ai-clients/connect-chatgpt.html).

For example:

- "Which products have no German description?"
- "Show me the products changed since 1 December, the latest first."
- "How many shoes are red or blue and in the category Sale?"
- "List the jackets that weigh less than 500 g."

## What you can filter by

| Field | What you can ask for |
| --- | --- |
| Product type | One or several product types, or all others |
| Category | Products in a category or its subcategories, at any depth, or in no category |
| Tags | Products with a tag, with any or all of several tags, without a tag, or with no tags |
| SKU and article number | An exact value, several values, or part of a value |
| Created and Last updated | Before, after or between dates |

Your custom attributes can be filtered by their type:

| Attribute type | What you can ask for |
| --- | --- |
| Text and HTML formatted text | An exact value, several values, or a value that does or doesn't contain, start with or end with a text |
| Integer number, Number with decimals, Money and Date | Equal to, less than, greater than or between values |
| Yes/no | Yes, or no. *No* also finds the products with no value |
| Option list and Country list | Any, all or none of several options or countries, or how many a product has |
| Object reference | The products that refer to a certain product or custom entity record, or don't |
| Measurement set | Each measurement as a number, such as a width under 40 |
| Assets | How many assets the attribute holds |

For every attribute type, you can also ask for the products with no value, or with any value.

You can combine conditions with *and* and *or*, such as "red, and either tagged Sale or with
no description". Each product variant is tested on its own: a product is found when at least one of
its product variants matches all conditions.

Products can't be filtered by their **Status** or by their prices in a price list.

To find out what your account offers, ask: "Which attributes can I filter shoes by, and how?"
If a request names a field your products don't have, or a condition its type doesn't take, heavendata
refuses it and tells your AI client what it can use instead.

## Search for a text

If you only give a text, such as "trail runner", heavendata looks for it in the product name and
in identifiers such as the SKU, article number and GTIN. To search another attribute, name it:
"products with *waterproof* in the description". Letter case makes no difference.

## Languages

A condition on a translatable attribute matches a value in **any** of the account's languages, unless
you name a language. So "products without a German description" and "products without a
description" are different questions: the first also finds the products that have only an English one.

A search can name only one language. For "an English description but no German one", let your AI client make
two searches and compare the results.

To sort by a translatable attribute, or to compare its values by order, name a language: "sort by
the German name".

## Dates and times

A date without a time means the start of that day in UTC. If the hours matter, give the time and
your time zone: "changed since 1 December, 8:00, Berlin time".

## Sort the products

You can sort by **Created**, **Last updated** and the article number, and by your text, number, money
and date attributes: "sort them by when they were created, the oldest first".

If an attribute holds one value for each product variant, such as a size, only the descending order
works: "the largest size first".

## Product variants

You can ask for product variants instead of products, such as "the product variants in size 42".
A sort orders the products, and lists each one's product variants
together. Counts are always counts of products.

## Long results and slow searches

| Limit | What to do |
| --- | --- |
| A result holds up to 50 products, and your AI client asks for the next ones | Ask for the count first, or ask for an export, which holds every match. |
| A search reaches the first 10,000 products or product variants | Narrow the search, or ask for an export |
| A search that takes longer than 15 seconds is stopped | Name a product type or a category, or leave out conditions on part of a text |

An export can't be filtered by tags.
