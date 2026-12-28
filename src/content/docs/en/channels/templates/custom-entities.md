---
title: "Custom entities in a template"
description: "Read the records a reference attribute links to, load their own attributes with export.load_custom_entities, and look custom entity records up by any value."
sidebar:
  label: "Custom entities"
---

A **reference** attribute links a product to records of a [custom entity](/en/concepts/custom-entities.html) — its certificates, its manufacturer, its care instructions. The attribute itself carries only each linked record's id, name and identifier; **to read anything else you need `export.load_custom_entities`**, or `export.custom_entity` for lookups that are not driven by a reference. This page covers all three.

## The reference attribute

When it has links, it holds a **list**, even if there is only one.

:::caution[An unset reference attribute is missing, not empty]
If nothing has ever been linked, the attribute is **not** an empty list — it is absent. Loop over it rather than indexing or counting it; see [reading errors](/en/channels/templates/testing.html#reading-errors).
:::

Each reference carries the id, name and identifier of the linked record — **but none of its other values**:

| Property | Description |
| --- | --- |
| `target_id` | Internal id of the linked record |
| `target_name` | Name of the linked record, from the custom entity's label attribute |
| `target_identifier` | The linked record's identifier |

```plaintext frame="none"
{{ for m in record.manufacturer }}
  <manufacturer>{{ m.target_name }}</manufacturer>
{{ end }}
```

## Reading every linked record — `export.load_custom_entities`

To read a linked record's own attributes — not just its id, name and identifier — load it with `export.load_custom_entities`, naming the **record** (or a variant) and the **reference attribute's code**:

```plaintext frame="none"
{{ for cert in export.load_custom_entities(record, 'certificates') }}
  <certificate id="{{ cert._id.entityid }}">
    <name>{{ cert._meta.name }}</name>
    <number>{{ cert.certificate_number }}</number>
    <valid_until>{{ cert.valid_until | date.to_string '%Y-%m-%d' }}</valid_until>
  </certificate>
{{ end }}
```

This returns **every** linked record, in the order they were linked on the product — one call, whatever the attribute's cardinality. An attribute with no links returns an empty list, so the loop needs no separate guard. Duplicates (the same record linked twice) are kept, not collapsed.

:::caution[Use parentheses]
Write `export.load_custom_entities(record, 'certificates')` — with parentheses around both arguments — especially as a `for` loop's source. Scriban does not parse a multi-argument call without parentheses (`export.load_custom_entities record 'certificates'`) in that position.
:::

The variant form works the same way, for a reference attribute defined on variants rather than the product:

```plaintext frame="none"
{{ for v in variants }}
  {{ for cert in export.load_custom_entities(v, 'certificates') }}
    <number>{{ cert.certificate_number | export.xmlize }}</number>
  {{ end }}
{{ end }}
```

On a loaded record:

| Property | Description |
| --- | --- |
| `cert.my_attribute_code` | Value of that attribute |
| `cert._meta.name` | Name of the record |
| `cert._meta.identifier` | Identifier of the record |
| `cert._id.entityid` | ID of the record |

An attribute without a value is **absent** from the record, as on a product: `{{ if cert.my_attribute_code }}` skips it, and a loop over it writes nothing. This includes a number that was deleted and an asset attribute whose files were all removed.

**Text is different.** A record saved in the app can hold an empty text where a text was deleted or never filled in, and an empty text counts as true in an `if`. Check a text with `{{ if cert.my_text && cert.my_text != '' }}`. Read a translatable text with `i18n.t` first, then check that the result is not `''`.

`_meta.name` and `_meta.identifier` always match the reference's own `target_name` and `target_identifier`, so a loop over `export.load_custom_entities` does not need to carry the reference alongside it.

Every key a custom entity record carries, and why a template writes `_meta.` where the Mapping step shows `meta.`, is listed in [record keys](/en/reference/record-keys.html).

A wrong attribute code, an attribute that is not a reference attribute, or a reference to something other than a custom entity (a product reference, for example) is reported in the run's log files — see [background jobs](/en/troubleshooting/background-jobs.html).

### Example: care label texts and symbols

A product's reference attribute `product_care` links to records of the ready-made custom entity [Care instructions](/en/concepts/care-instructions.html). This record template sorts the linked records into care label order and joins their US texts:

```plaintext frame="none"
{{ care = export.load_custom_entities(record, 'product_care') | array.sort 'care_label_position' }}
{{ texts = [] }}
{{ for c in care }}
  {{ if c.us_text && c.us_text != '' }}{{ texts = texts | array.add c.us_text }}{{ end }}
{{ end }}
{{ if texts.size > 0 }}
  <care>{{ texts | array.join '. ' | export.xmlize }}</care>
{{ end }}
```

For a product linked to *Do not wring*, *Do not bleach* and *Machine wash, 30 °C, mild*, in that order, it writes:

```xml frame="none"
<care>Machine wash cold, permanent press. No bleach. Do not wring</care>
```

- **`array.sort`** orders the records by their number in `care_label_position`. Without it, they come in the order they were linked. Give every record of your own a position: a record without one comes first.
- **The loop** collects one attribute's text from each record. Its `if` leaves out the records that have no text there: the first check covers a text that is absent, the second one that is empty. For another market, replace each `us_text` with its attribute, such as `australia_text`. Most of the texts in `japan_text` end with a full stop of their own, so join them with another separator, such as `' / '`.
- **The last `if`** writes no `<care>` element for a product without care instructions, or whose care instructions have no text for that market.

To write the care symbols you uploaded, loop over the same sorted records. A symbol attribute is an [asset attribute](/en/channels/templates/assets.html), so take its first file:

```plaintext frame="none"
{{ care = export.load_custom_entities(record, 'product_care') | array.sort 'care_label_position' }}
{{ for c in care }}
  {{ if c.us_symbol }}
    <symbol>{{ c.us_symbol[0] | asset.url 'original' | export.xmlize }}</symbol>
  {{ end }}
{{ end }}
```

The inner `if` skips a record whose symbol you haven't uploaded, or have removed.

### Example: a product's collections

A product's reference attribute `product_collections` links to records of the ready-made custom entity [Collections](/en/concepts/custom-entities.html#collections). This record template writes the name, text, main image and lookbook images of each collection the product is in:

```plaintext frame="none"
{{ for c in export.load_custom_entities(record, 'product_collections') }}
  <collection>
    <name>{{ c._meta.name | export.xmlize }}</name>
    {{ text = c.description | i18n.t 'en-US' }}
    {{ if text != '' }}<text>{{ text | export.xmlize }}</text>{{ end }}
    {{ if c.main_image }}
      <image>{{ c.main_image[0] | asset.url 'original' | export.xmlize }}</image>
    {{ end }}
    {{ for look in c.lookbook }}
      <look>{{ look | asset.url 'original' | export.xmlize }}</look>
    {{ end }}
  </collection>
{{ end }}
```

For a product in the collection *Riviera*, which has two lookbook images, it writes this (blank lines removed, URLs shortened):

```xml frame="none"
<collection>
  <name>Riviera</name>
  <text>Light linen &amp; soft blues for long days by the sea.</text>
  <image>https://…/riviera-main.png</image>
  <look>https://…/riviera-look-1.png</look>
  <look>https://…/riviera-look-2.png</look>
</collection>
```

- **A product in several collections** gets one `<collection>` element for each, in the order they were linked. A product in none gets no element.
- **`i18n.t`** reads the description in one language, because the attribute is translatable. Replace `en-US` with a language of your channel: a code that [finds nothing](/en/channels/templates/translations.html#which-code-finds-what) writes no `<text>`, and no error.
- **`c.main_image[0]`** is the only file of **Main image**. **Lookbook** holds any number of files, so the template loops over it.
- **Keep the `if` around the main image.** Without it, a collection that has no main image stops the run. The loop over **Lookbook** needs none: without images, it writes nothing.

## Reading one linked record you already have a reference for

If a template loops `record.<attribute>` itself — to read `target_name`, or to keep the link order alongside other work — `export.custom_entity(key).get` accepts the reference directly, instead of picking `target_id` and the lookup field apart by hand:

```plaintext frame="none"
{{ for r in record.certificates }}
  {{ cert = export.custom_entity('certificates').get(r) }}
  {{ if cert }}
    <certificate number="{{ cert.certificate_number }}">{{ r.target_name }}</certificate>
  {{ end }}
{{ end }}
```

`get(r)` is equivalent to `get('id.entityid', r.target_id)`, and it exists so a template never has to know that. The long form is a trap: `id.entityid` pairs with `r.target_id`, `meta.identifier` with `r.target_identifier.value` — and mixing them up, or dropping the `.value`, silently finds nothing.

:::caution
**`get` returns nothing for a reference whose target has since been deleted** — an account's data can always drift out of sync with what a product still links to. `get(r)` returns null in that case, same as any other unmatched lookup; the `if` above guards against it. Without it the template stops with `Cannot get the member ... for a null object` — see [reading errors](/en/channels/templates/testing.html#reading-errors). `export.load_custom_entities` (above) does not need this guard — it skips a deleted target and reports it in the run's log files instead of leaving a gap in the list.
:::

## Looking up by any text attribute

For a lookup that is not reference-driven — every manufacturer in Germany, say, rather than the one(s) a product links to — use `export.custom_entity(key).get` or `.find` with any attribute code, passing the custom entity's key from **Settings → Custom entities**:

```plaintext frame="none"
{{ for m in export.custom_entity('manufacturer').find('country_code', 'DE') }}
  {{ m._meta.name }}
{{ end }}
```

`get` returns the first match, `find` returns all of them.

:::note[Performance]
The first lookup on a custom entity loads **all** of its records and keeps them for the rest of the run — including every record `export.load_custom_entities` resolves, since it shares this same cache. A second lookup **attribute** adds an index over those same records rather than loading them again, so looking up by several attributes of the same custom entity is cheap.
:::

## `export.custom_entity` — reference

| | |
| --- | --- |
| `.get` *attribute*, *value* | The first matching record. Also accepts a reference directly: `.get(r)`. |
| `.find` *attribute*, *value*, *limit* | **All** matching records, optionally capped. |
| `.key` | The custom entity's key, as stored. |

For both, the value must match exactly — case sensitive, no partial matching.

## The old `<attribute>.data.<attribute>` fields

Older templates may read a linked record through keys like `record.manufacturer.data.support_url`. Those keys are gone; replace them with `export.load_custom_entities` (above).

## What to read next

- [The data in a template](/en/channels/templates/data.html) — `record`, `variants`, and plain attributes
- [Template function reference](/en/channels/templates/functions.html) — everything callable
- [Testing and debugging templates](/en/channels/templates/testing.html) — reading the errors a lookup can raise
