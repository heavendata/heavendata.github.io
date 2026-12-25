---
title: "Filter lists in the heavendata API"
description: "Find products, published products and custom entity records with a filter in a search call: fields, operators, Indexed attributes, limits, and why a date range alone doesn't keep a copy in sync."
sidebar:
  order: 2
---

To get only some of the items of a list, send a filter to the list's search: a `POST` to the
list's address with `/search` added. Three lists have a search:

| List | Search | Scope |
| --- | --- | --- |
| Products, as last saved | `POST /catalog/v1/products/search` | `catalog:products:read` |
| Published products | `POST /catalog/v1/published-products/search` | `catalog:published-data:read` |
| A custom entity's records | `POST /catalog/v1/custom-entities/{key}/records/search` | `catalog:published-data:read` |

A search only reads, so it needs the same scope as the list, and it is safe to send again.
[Get started](/en/api.html) shows how to get an access token.

## Search a list

This call finds the products of one product type that were created since 1 December 2026:

```sh
curl https://api.heavendata.app/catalog/v1/products/search \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "filter": {
      "logic": "and",
      "filters": [
        { "field": "productTypeId", "operator": "eq", "value": "8465a1c9-7f02-398d-1cc0-9d0ba926f3ab" },
        { "field": "createdAt", "operator": "gte", "value": "2026-12-01T00:00:00Z" }
      ]
    },
    "limit": 100
  }'
```

`GET /catalog/v1/product-types` lists the IDs of your product types.

The body takes three fields, all optional:

| Field | What it holds |
| --- | --- |
| `filter` | A condition, or a group of conditions |
| `limit` | The most items a page holds, from 1 to 200. Without it, 50 |
| `cursor` | The `nextCursor` of the page before |

A **condition** has a `field`, an `operator` and a `value`. A **group** has `logic`, which is
`and` or `or`, and `filters`, a list of conditions and other groups.

The answer is a page of the list: `items` and `nextCursor`. For the next page, send the same `filter`
again, with `nextCursor` as `cursor` in the body:

```sh
CURSOR='paste the nextCursor'

curl https://api.heavendata.app/catalog/v1/products/search \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "filter": {
      "logic": "and",
      "filters": [
        { "field": "productTypeId", "operator": "eq", "value": "8465a1c9-7f02-398d-1cc0-9d0ba926f3ab" },
        { "field": "createdAt", "operator": "gte", "value": "2026-12-01T00:00:00Z" }
      ]
    },
    "limit": 100,
    "cursor": "'"$CURSOR"'"
  }'
```

Go on until `nextCursor` is `null`. A cursor works for 24 hours and only with the filter it was given out for;
with another one, the call is refused with the error type `cursor-not-valid`. The error type is the last part of
the address in the answer's `type`.

## The list and its search are one list

Without a filter, a search answers the same items in the same order as the `GET` call. The
parameters of the `GET` call are short forms of conditions:

| In the `GET` call | In the search | Lists |
| --- | --- | --- |
| `?productTypeId=A&productTypeId=B` | `productTypeId` `in` `["A", "B"]` | Products, published products |
| `?categoryId=A` | `categoryIds` `in` `["A"]` | Products, published products |
| `?identifier=A` | `identifier` `in` `["A"]` | Products, published products |
| `?articleNumber=A` | `articleNumber` `in` `["A"]` | Products, published products |
| `?id=A` | `id` `in` `["A"]` | All three |
| `?updatedSince=2026-12-01T00:00:00Z` | `updatedAt` `gte` `"2026-12-01T00:00:00Z"` | Published products, records |

Use the `GET` call when its parameters are enough, and the search for everything else. Neither can
sort: each list has one fixed order, which the [API reference](https://api.heavendata.app/) names.

## Fields a filter takes

These fields can be filtered without marking anything **Indexed**:

| Field | Products and published products | Records | Operators |
| --- | --- | --- | --- |
| `id`, `version` | Yes | Yes | `eq`, `neq`, `in`, `notin` |
| `productTypeId` | Yes | No | `eq`, `neq`, `in`, `notin` |
| `categoryIds`, `tags` | Yes | No | `eq`, `neq`, `in`, `notin`, `isempty`, `isnotempty` |
| `createdAt`, `updatedAt` | Yes | Yes | `eq`, `neq`, `lt`, `lte`, `gt`, `gte`, `in`, `notin` |
| `identifier` | Yes | Yes | Those of the attribute that holds the identifier |
| `articleNumber` | Yes | No | Those of the attribute that holds the article number |

`identifier` and `articleNumber` exist only if an attribute holds them: for products, one with the
[role](/en/concepts/attribute-roles.html) `system.identifier` or `system.basecode`; for records, the custom
entity's identifier attribute.

`categoryIds` and `tags` compare IDs. A condition on a category doesn't include its subcategories:
name them too.

To filter by a custom attribute, write `values.` and the attribute's code, such as `values.color`. This
works only if the attribute's `filterable` is `true`. To see it before you call, read the attributes:

- for products, `GET /catalog/v1/attributes`
- for records, `GET /catalog/v1/custom-entities/{key}`

Both need the scope `catalog:setup:read`. Each attribute has these three fields:

| Field | What it says |
| --- | --- |
| `filterable` | Whether a search takes a filter on the attribute |
| `operators` | The operators the attribute's type takes, whether or not it is filterable |
| `indexed` | Whether the attribute is marked **Indexed** in the app |

The search's entry in the API reference, and in the
[OpenAPI document](https://api.heavendata.app/openapi/v1.json), lists the fields every item has.

## Make a custom attribute filterable

Mark the attribute **Indexed** in the app. A product attribute with the role `system.identifier` or
`system.basecode`, and a custom entity's label attribute and identifier attribute, are filterable
without it.

1. In the app, open **Settings** > **Attributes & sections** > **Attributes list** and select
   **Edit attribute** (✎) on the attribute's row. For a custom entity's attribute, open the custom
   entity under **Settings** > **Custom entities** and edit the attribute there.
2. On the **General** tab, turn on **Indexed**.
3. Select **Save**. For a custom entity's attribute, select **Done**, then **Save** on the custom entity's
   page.
4. Read the attribute through the API again. When `filterable` is `true`, you can filter by it. Values
   that were there before count too.

Without **Indexed**, the search is refused with `400` and the error type `request-not-valid`. The `detail` says:

> The attribute "color" isn't marked Indexed, so a filter doesn't take its value. Turn on Indexed for the attribute in the app, or leave "values.color" out of the filter.

If `indexed` is `true` and `filterable` is still `false`, the attribute is one of those below, or its
index wasn't built, for example because the account already has as many indexes as it can hold. For a
custom entity's attribute, save the custom entity again. If that doesn't help, or for a product's
attribute, contact support.

### What can't be filtered

- Translatable attributes, except an Option list
- Reference attributes
- Measurement sets, and a single measurement in one
- How many values an attribute holds, such as the number of images
- Prices in a price list, delivery windows and the publish state of a product

In the app and [with an AI client](/en/ai-clients/find-products.html), you can filter by more attributes
than in the API, because they don't need **Indexed**.

## Operators

| Operator | Matches when the value |
| --- | --- |
| `eq`, `neq` | Is, or isn't, the given value |
| `lt`, `lte`, `gt`, `gte` | Is less than, at most, greater than, or at least the given value |
| `in`, `notin` | Is, or isn't, one of a list of values, such as `["red", "blue"]` |
| `contains`, `startswith`, `endswith` | Contains, starts with or ends with a text |
| `doesnotcontain`, `doesnotstartwith`, `doesnotendwith` | Doesn't |
| `isempty`, `isnotempty` | Is missing or empty, or is there. Send no `value` |

Which of them a field takes depends on its type: see [Fields a filter takes](#fields-a-filter-takes). An
Option list and a Country list take `eq` but not `neq`: use `notin` with a list, such as `["red"]`.

- **Letter case makes no difference:** `eq` `"red"` also finds "Red".
- **Where a field holds several values**, such as `categoryIds`, `tags` or an Option list, `eq` finds the items that
  have the value among others. To find the items that have two values, join two `eq` conditions with `and`.
- **Negative operators also match items with no value:** `neq` `"red"` finds the products without a color
  too. To leave them out, add a condition with `isnotempty`. A Yes/no attribute is the exception: no value counts as
  `false`, so `eq` `false` finds the items with no value and `neq` `false` doesn't.
- **One product variant must match the whole filter**, groups included. "Red and size 42" doesn't find a product that
  has a red variant in size 40 and a blue one in size 42. In the same way, `neq` `"red"` finds a product with a red
  and a green variant, because the green one matches. A product that is found comes with all its product variants.
- **For `createdAt` and `updatedAt`, a time needs an offset**, such as `2026-12-01T08:00:00+01:00`, or `Z` for UTC. A
  date alone, such as `2026-12-01`, is the start of that day in UTC.
- **For a Date attribute, send the date or time without an offset**, such as `2026-12-01` or `2026-12-01T08:00:00`,
  because its values have no time zone.
- **An Option list takes the option's code**, never its label, and a Country list takes the country's code, such as
  `DE`.

## Limits

| A filter holds at most | |
| --- | --- |
| Levels of groups and conditions | 5 |
| Conditions in all | 100 |
| Values in one `in` or `notin` | 200 |

## When a call takes too long

A call whose query takes longer than 15 seconds is stopped and refused with `400` and
the error type `query-time-limit-exceeded`. You get no part of the page. This applies to the `GET` call too.

To make the query faster:

- Add a condition that leaves fewer items, such as one on `productTypeId`, and join it with `and`.
- Ask for smaller pages with a lower `limit`.

## Keep a copy in sync

**A range on `updatedAt` isn't enough to keep a copy in sync.** It never tells you what was deleted.

| List | What to do |
| --- | --- |
| Published products, records | Read what changed: send `updatedSince` in the `GET` call, or the same time as `updatedAt` `gte` in the search. Use the `updatedAt` of the newest item you have read, minus 90 seconds, because the newest changes are listed only after 90 seconds. Then read the whole list now and then, and remove the items it no longer has |
| Products, as last saved | Read the whole list each time. A range can miss a product: the list is ordered by ID, so a product that changes after you have read its page isn't listed again, and the next range can start after that change |

Some changes to a published product leave its `updatedAt` as it was, such as a change of its tags. Reading the
whole list picks those up too. The API reference names them on the entry of `GET /catalog/v1/published-products`.
