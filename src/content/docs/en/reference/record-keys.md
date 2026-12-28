---
title: "Record keys"
description: "Every key a product or custom entity record carries in an export besides your custom attributes: what it holds, which field it is on the Mapping step, and how a template spells it."
sidebar:
  order: 4
---

Every record a channel exports carries keys of its own next to your custom attributes: up to **fifteen on a product row** and **six on a custom entity record**. A few product keys are only on some rows; the table says which. The tables below list each key, the field name the Mapping step shows for it, and what it holds.

Three words are used on this page:

| Term | Meaning |
| --- | --- |
| **Field** | Any piece of data a product or a custom entity carries. Everything on this page is a field. |
| **Custom attribute** | A field you define yourself. Its key is `data.` followed by the attribute code, for example `data.color`. |
| **System field** | A field the platform records for its own bookkeeping: the ID, the created date and the updated date. |

Categories, tags, prices, delivery windows and the product type are neither a custom attribute nor a system field. They are part of what a product is, so they are simply fields.

## One key, two spellings

The Mapping step and a template read the same record, but they spell its keys differently. The Mapping step shows the key as the record stores it. A template puts an underscore in front of it:

| In the record | In a template |
| --- | --- |
| `meta.created` | `_meta.created`, for example `record._meta.created` |
| `id.entityid` | `_id.entityid` |
| `meta.producttype.key` | `_meta.producttype.key` |
| `prices` | `_prices` |
| `deliverywindows` | `_deliverywindows` |
| `categories` | `_categories` |
| `tags` | `_tags` |
| `data.color` | `color` — a custom attribute loses its `data.` prefix instead |

The rule: a key that starts with `id.` or `meta.`, and the four keys `prices`, `deliverywindows`, `categories` and `tags`, get an underscore in a template. For categories and tags the underscore also keeps them apart from a custom attribute you may have coded `categories` or `tags`: the attribute stays `record.categories`, and the product's categories are `record._categories`. Don't give a custom attribute the code `prices` or `deliverywindows` — in a template it takes the place of the product's own list.

The dots in a key are levels in a template: `_meta.producttype.key` is read as `record._meta.producttype.key`.

In a *Text template* node of a field processing pipeline, `record._categories` is not available, but `record._tags` is — see [the data in a template](/en/channels/templates/data.html).

## Product keys

A product feed writes one row per product variant, and one row for a product that has no product variants. A template channel also sees the levels above the product variants. These fifteen keys can be on the row as well as your custom attributes. **Three of them are in the record but not offered as a source field on the Mapping step**; a template can still read all three.

| Key | Field on the Mapping step | Group | What it holds |
| --- | --- | --- | --- |
| `id.entityid` | Variant ID | Identifiers | The ID of the product variant this row is. On a product's top level — the only row of a product without product variants — it is the product's own ID, the same as `meta.rootid`. |
| `meta.rootid` | Product ID | Identifiers | The ID of the product the row belongs to. The same on every row of one product. |
| `meta.parentid` | Parent variant ID | Identifiers | The ID of the level above this row in the product's variants — the product itself, or an intermediate level for a product with several variant levels. Not on the product's top level. |
| `meta.created` | Created | Dates | When the product was published for the first time, or for the first time since it was last unpublished. The same on every row of one product. |
| `meta.updated` | Last updated | Dates | When the published product last changed: see [what counts as a change](/en/channels/setup-custom-product-feed.html#what-moves-a-products-last-updated). The same on every row of one product. |
| `meta.producttype.key` | Product type key | Classification | The key of the product's product type, for example `shirt`. |
| `meta.producttype.name` | Product type name | Classification | The display name of the product's product type, for example `Shirt`. |
| `categories` | *Not offered* | — | The categories the row is in, as a list of objects with `key`, `name`, `sort_index`, `parent_key` and `path`. Always present, and an empty list when there are none. How to read it in a template: [Categories](/en/channels/templates/data.html#categories). |
| `tags` | *Not offered* | — | The product's [tags](/en/concepts/tags.html), as a list of objects with `name` and `color`, in alphabetical order. The same on every row of one product. Always present, and an empty list when there are none. How to read it in a template: [Tags](/en/channels/templates/data.html#tags). |
| `meta.variantdimensions` | Variant dimensions | Product variants | The attribute codes that split the product into product variants, one list per level from the top, for example `[["color"], ["size"]]`. Taken from the product's variant configuration, so the same on every row of one product. |
| `meta.dimensionpath` | Variant path | Product variants | This row's values for those attributes, one entry per level from the top, for example `["red", "M"]`. Where one level splits on several attributes, its values are joined by commas. For an [Option list](/en/concepts/option-lists.html), the value is the option's code, never its label; several codes are joined by `+` in the order of the attribute's **Options** tab, for example `["red+blue", "M"]`. For a [number with a unit](/en/concepts/measurements.html), it is the number without its unit, for example `["750"]`. A whole number has no decimal places; any other number keeps the ones it is stored with, for example `["0.750"]`, which the app shows with its unit, as *0.75 l*. Not on the product's top level. |
| `meta.isvirtual` | Has product variants | Product variants | `true` on a row that has product variants below it, `false` on the lowest level. A feed mapped on the Mapping step writes the lowest level only, so there it is always `false`. |
| `prices` | Prices | Prices and availability | The row's prices, as a list — see [Prices](#prices). Only on rows that have prices. |
| `deliverywindows` | Delivery windows | Prices and availability | The row's delivery windows, as a list: named periods, each with an optional `from` and `until` date. An import sets them; the product editor does not. Only on rows that have delivery windows. |
| `id.stage` | *Not offered* | — | `draft` or `live` — which version of the products the run exported. The same on every row of one run. |

A column mapped from a key a row does not carry is empty on that row.

Two further fields appear on the Mapping step of an **import** but are not in an exported record: **Variant configuration** and **Language code**. See [which fields an import can set](/en/channels/setup-custom-product-feed.html#which-fields-an-import-can-set).

## Prices

Each entry of `prices` is one price of the row's product variant, in one [price list](/en/concepts/price-lists.html). In a template, `record._prices` is the list, and each price has these keys:

| Key | What it holds |
| --- | --- |
| `amount` | The price |
| `special_amount` | The sale price, or empty when there is none |
| `effective_amount` | The sale price where there is one, otherwise the price |
| `valid_from`, `valid_until` | The first and last day of the validity period, as a date and time in UTC, or empty. A day set in the product editor is the start of that day, so count the whole last day |
| `price_list.id` | The price list's own ID. It never changes while the list exists, whatever is renamed |
| `price_list.name`, `price_list.currency`, `price_list.type` | The price list's name, currency and type, as they are now |
| `price_list.external_ids` | Every external ID of the price list, by its system, such as `erp` and `shop`. Empty when the list has none |
| `price_list.external_id` | One external ID: the one under the system that comes first in character-code order — digits before capital letters, capital letters before small ones. Empty when the list has none |

`record._prices` holds every price of the variant — in every price list, and every validity period. Once a price list has external IDs in more than one system, read the one you need by its system rather than `external_id`. This writes the price a customer pays, with its currency, for each price whose list has an external ID under `erp`, and skips the others:

```
{{ for p in record._prices }}{{ erp = p.price_list.external_ids.erp }}{{ if erp }}{{ p.effective_amount }} {{ p.price_list.currency }} {{ erp }}
{{ end }}{{ end }}
```

And this lists each price's list by name, with every external ID it has, as `system=ID`:

```
{{ for p in record._prices }}{{ p.price_list.name }}:{{ for e in p.price_list.external_ids }} {{ e.key }}={{ e.value }}{{ end }}
{{ end }}
```

**A JSON feed spells the keys in camel case** and nests the price list under `priceListRef`. It has no effective amount:

```json
{
  "_type": "price",
  "amount": 10.0,
  "specialAmount": 8.5,
  "validFrom": "2026-03-09T00:00:00+00:00",
  "validUntil": "2026-04-08T00:00:00+00:00",
  "priceListRef": {
    "id": "f1e2d3c4-b5a6-4978-8695-a4b3c2d1e0f9",
    "currency": "EUR",
    "externalId": "retail-de",
    "externalIds": { "erp": "retail-de", "shop": "S-1" },
    "name": "Retail DE",
    "type": "retail"
  }
}
```

For a price list without external IDs, `externalId` is `null` and `externalIds` is `{}`.

## Custom entity keys

A custom entity channel writes one row per record. These six keys are on the row as well as the custom entity's custom attributes. **Two of them are in the record but not offered as a source field on the Mapping step**; a template can still read both.

| Key | Field on the Mapping step | Group | What it holds |
| --- | --- | --- | --- |
| `id.entityid` | Record ID | Identifiers | The ID of the record. |
| `meta.typekey` | Custom entity key | Classification | The key of the custom entity the record belongs to, as set in its settings. |
| `meta.created` | Created | Dates | When the record was created. |
| `meta.updated` | Last updated | Dates | When the record was last changed. |
| `meta.name` | *Not offered* | — | The value of the custom entity's **label attribute**. To map it, pick that attribute itself under **Attributes**. |
| `meta.identifier` | *Not offered* | — | The value of the custom entity's **identifier attribute**. To map it, pick that attribute itself under **Attributes**. |

`meta.name` and `meta.identifier` are left out of the Mapping step because they are the same values as two of your own custom attributes: the one you chose as the label attribute and the one you chose as the identifier attribute. See [custom entity settings](/en/concepts/custom-entities.html#custom-entity-settings).

In a template the two are `_meta.name` and `_meta.identifier`; reading them on a linked record is covered in [custom entities in a template](/en/channels/templates/custom-entities.html).

## Related

- [Custom product feeds → Mapping](/en/channels/setup-custom-product-feed.html#mapping) — picking these fields as sources
- [The data in a template](/en/channels/templates/data.html) — `record`, `variants` and attribute values
- [Product variants](/en/concepts/product-variants.html) — how a product type splits a product into product variants
- [Price lists](/en/concepts/price-lists.html) — what a price list is, and its external IDs
