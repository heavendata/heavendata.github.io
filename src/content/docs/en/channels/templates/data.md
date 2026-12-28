---
title: "The data in a template"
description: "What record and variants contain, how to read an attribute by its code, a measurement set and its unit, the codes of an Option list or a Country list, a product's categories and tags, and which page covers each of the other value types."
---

What a template can read, and how to read a plain attribute. For the syntax see [template language basics](/en/channels/templates/language.html); for the functions, the [function reference](/en/channels/templates/functions.html).

Not sure what is available in your account? [`debug.dump`](/en/channels/templates/testing.html#see-everything-that-is-available) prints the whole data structure.

## The three variables

| | |
| --- | --- |
| **`record`** | The current record — a product, or one custom entity record for a custom entity feed. In the **record template** and in the *Text template* node. |
| **`variants`** | Every variant of the current product. Only in the **record template**. |
| **`sources`** | The inputs of a field processing pipeline. Only inside the *Text template* node, not in a channel template. |

**Header and footer templates can use only the [Scriban built-ins](/en/channels/templates/functions.html#scriban-built-ins).** The three variables above and the heavendata functions — `export.*`, `asset.*`, `i18n.*` and `debug.*` — are not available there.

:::caution[A *Text template* node has no channel context]
`record` and `sources` work in the node, but the channel data behind the `export.*` functions is not loaded there. What that means per page:

| Page | In a *Text template* node |
| --- | --- |
| This page | `record` and the Scriban built-ins work. `export.attribute` is empty, and `record._categories` is not available; `record._tags` is. |
| [Assets](/en/channels/templates/assets.html) | Works |
| [Translatable attributes](/en/channels/templates/translations.html) | `i18n.t` always returns its fallback; `export.culture_codes` and `export.language_codes` are empty; `export.attr_label` and `export.xml_attr_labels` return an empty string |
| [Custom entities](/en/channels/templates/custom-entities.html) | `export.custom_entity` and `export.load_custom_entities` **throw** — *"custom entity data is not available in mapper field templates"* |
:::

## Attribute values

Read any attribute by its **code**:

```plaintext frame="none"
{{ record.product_name }}
```

The codes are under **Settings → Attributes & sections**, or use **Insert field** in the record template's toolbar ([the three templates](/en/channels/templates.html#the-three-templates)). A code containing a hyphen needs index syntax:

```plaintext frame="none"
{{ record['my-attribute'] }}
```

## Variants

```plaintext frame="none"
{{ for variant in variants }}
  <variant>
    <ean>{{ variant.ean }}</ean>
    <color>{{ variant.color_code }}</color>
  </variant>
{{ end }}
```

Inside the loop, `variant` holds that variant's values while `record` still refers to the product. In the record template's editor, inside a `{{ for v in variants }}` loop, typing `v.` completes the feed's fields, and **Insert field** inserts `v.‹code›` there instead of `record.‹code›`.

:::tip
**For a product with no variants, `variants` contains one item — the product itself.** So a template written as a loop over `variants` works for both, and you never need to handle the two cases separately.
:::

To group variants — the usual case being color, with sizes underneath — use [`export.variants_by`](/en/channels/templates/functions.html#exportvariants_by).

## Categories

Products and their variants can belong in categories. The categories a product is in are in a list on **`record._categories`**, and per variant as **`variant._categories`**. If the product has no categories, the list is empty. What a category key and the sort index are, and how products get their categories: [Categories](/en/concepts/categories.html).

```plaintext frame="none" try model='{"record":{"_categories":[{"key":"shirts","name":"Shirts","sort_index":2,"parent_key":"clothing","path":[{"key":"clothing","name":"Clothing","sort_index":1},{"key":"shirts","name":"Shirts","sort_index":2}]},{"key":"sale","name":"Sale","sort_index":3,"path":[{"key":"sale","name":"Sale","sort_index":3}]}]}}'
{{ for c in record._categories }}
  <category key="{{ c.key }}" sort="{{ c.sort_index }}">{{ c.name }}</category>
{{ end }}
```

**The underscore is important,** it exists to differentiate the product's categories from a possible attribute named `categories`.

Each entry is one category:

| Property | Description |
| --- | --- |
| `key` | The category key — the identifier the category is known by for data exchange. It's set under **Settings → Categories** or by an import; see [Setting a category key](/en/concepts/categories.html#setting-a-category-key). **Missing** when the category has no key. |
| `name` | The category name |
| `sort_index` | The category's place among all your categories, read from top to bottom, counted from 1. No two categories share a number. |
| `parent_key` | The parent category's key. **Missing** for a category tree's own top-level category, and when the parent has no key. |
| `path` | The category and every category above it, the category tree's top-level category first — each with `key`, `name` and `sort_index`, and nothing else |

`key` and `parent_key` are left out rather than set to an empty text, so you can test using `{{ if c.key }}`.

**Only the categories a product is actually assigned to are listed**, each once. The parent categories don't appear unless the product is directly assigned to the parent categories as well. Use the `path` field to walk through a category's parents.

A category deleted after a product was assigned to it is simply absent from the list; it is not an error and not an empty entry.

The examples below are deliberately bare, because the **Try it** links run them in Scriban's own playground, which has none of our functions. A category can be called *Shoes & Boots*, so in a real template pass every value through [`export.xmlize`](/en/channels/templates/functions.html#exportxmlize).

### A variant's own categories

`variant._categories` is the variant's own categories **plus** everything it inherits from the product and from any variant above it, in the same tree order. `record._categories` is the product's:

```plaintext frame="none" try model='{"record":{"_categories":[{"key":"sale","name":"Sale","sort_index":3,"path":[{"key":"sale","name":"Sale","sort_index":3}]}]},"variants":[{"ean":"4006381333931","_categories":[{"key":"shirts","name":"Shirts","sort_index":2,"parent_key":"clothing","path":[{"key":"clothing","name":"Clothing","sort_index":1},{"key":"shirts","name":"Shirts","sort_index":2}]},{"key":"sale","name":"Sale","sort_index":3,"path":[{"key":"sale","name":"Sale","sort_index":3}]}]}]}'
{{ for variant in variants }}
  <variant ean="{{ variant.ean }}">
    {{- for c in variant._categories }}
    <category key="{{ c.key }}">{{ c.name }}</category>
    {{- end }}
  </variant>
{{ end }}
```

The product is in *Sale*; the variant adds *Shirts*, and its list carries both.

### The full path, as one string

Most receiving systems want a breadcrumb rather than a single name. Map the `path` to its names and join them:

```plaintext frame="none" try model='{"record":{"_categories":[{"key":"shirts","name":"Shirts","sort_index":2,"parent_key":"clothing","path":[{"key":"clothing","name":"Clothing","sort_index":1},{"key":"shirts","name":"Shirts","sort_index":2}]},{"key":"sale","name":"Sale","sort_index":3,"path":[{"key":"sale","name":"Sale","sort_index":3}]}]}}'
{{ for c in record._categories }}
  <category>{{ c.path | array.map "name" | array.join "//" }}</category>
{{ end }}
```

A product assigned to *Shirts* under *Clothing* gives `Clothing//Shirts`. Use `array.map "key"` instead for a path of keys, and any separator you like as the second argument of `array.join`. **A category with no key is left out of a path of keys, not left empty,** so the result has fewer levels than the path, and nothing in it shows which one is missing: *Shirts* with the key `shirts`, under a *Clothing* that has no key, gives just `shirts`.

### Order, and the sort index

The entries already come in the order the app shows: a category before its subcategories, sibling categories in the order they sit in. That is ascending `sort_index` order all the way down, so writing `sort_index` out, as the first example does, is all a receiving system needs to reproduce it.

`sort_index` is the category's place across **all** your category trees, read from top to bottom, counted from 1 — and no two categories share a number. So a receiving system that holds categories as a flat list can sort them by it and get the order the app shows back — a category before its subcategories. (To rebuild the nesting itself, rather than just the order, use `parent_key` or `path`.) In the example above *Clothing* is 1, *Shirts* — under it — is 2, and *Sale*, another category tree that comes after *Clothing*, is 3.

**The numbers are positions the PIM maintains, not the numbering a source system sent.** An import applies the order it is given and then keeps its own, so a category dragged in the app gets a new `sort_index` and an imported one will not match the number in the source.

**Sort indexes shift when a category tree changes.** Inserting a category renumbers every category after it in reading order, because the numbers have to stay in that order. They order categories; they do not identify them — that is what `key` is for.

### Is the product in one particular category?

```plaintext frame="none" try model='{"record":{"_categories":[{"key":"shirts","name":"Shirts","sort_index":2,"parent_key":"clothing","path":[{"key":"clothing","name":"Clothing","sort_index":1},{"key":"shirts","name":"Shirts","sort_index":2}]},{"key":"sale","name":"Sale","sort_index":3,"path":[{"key":"sale","name":"Sale","sort_index":3}]}]}}'
{{ if record._categories | array.map "key" | array.contains "sale" }}
  <sale>true</sale>
{{ end }}
```

This tests the categories the product is **assigned** to. To match a category anywhere above it as well, test the `path` of each entry instead.

## Tags

The [tags](/en/concepts/tags.html) of the product are in a list on **`record._tags`**, in alphabetical order. A product without tags has an empty list. Tags belong to the whole product, so `variant._tags` holds the same list.

```plaintext frame="none" try model='{"record":{"_tags":[{"name":"New season"},{"name":"Sale","color":"cranberry"}]}}'
{{ for t in record._tags }}
  <tag>{{ t.name }}</tag>
{{ end }}
```

| Property | Description |
| --- | --- |
| `name` | The tag's name, as it is now |
| `color` | The tag's color, by its English name in small letters, such as `cranberry`. **Missing** when the tag has no color. |

The underscore keeps the product's tags apart from an attribute with the code `tags`, which is `record.tags`. To write something only when the product has tags, test `{{ if record._tags.size > 0 }}`. As with categories, pass every name through [`export.xmlize`](/en/channels/templates/functions.html#exportxmlize) in a real template.

To write something only for products with a certain tag, test the names. Capital and small letters count as different here:

```plaintext frame="none" try model='{"record":{"_tags":[{"name":"New season"},{"name":"Sale","color":"cranberry"}]}}'
{{ if record._tags | array.map "name" | array.contains "Sale" }}
  <sale>true</sale>
{{ end }}
```

If someone renames the tag, this test no longer finds it: change the name in the template too. To leave products out of the output altogether, [filter the channel by tag](/en/channels/setup-custom-product-feed.html#choose-products-by-tag) instead; a filter keeps working after a rename.

## Measurement sets

A **Measurement set** attribute holds two to four measurements in one unit — a product's or a package's dimensions, for example length, width and height in cm ([Measurements and units](/en/concepts/measurements.html)). In a template it is an object with **one member per measurement code**, each a number in the attribute's unit. Printed whole, `record.‹code›` gives the text the CSV and Excel formats write, the unit once at the end: `20 x 10 x 5 cm`.

```plaintext frame="none"
{{ if record.package_size }}
  <dimensions>{{ record.package_size }}</dimensions>
  <length>{{ record.package_size.length }}</length>
  <width>{{ record.package_size.width }}</width>
  <height>{{ record.package_size.height }}</height>
{{ end }}
```

The `if` matters: on a product with no value, `record.package_size` does not exist and reading `.length` from it stops the run (see [reading errors](/en/channels/templates/testing.html#reading-errors)). A measurement left empty is simply missing from the object, so its member renders nothing, and printed whole the set keeps its place empty — `20 x  x 5 cm`.

**The unit and the measurements are on the attribute, not on the value.** Read them from [`export.attribute`](#attribute-metadata):

| Expression | Gives |
| --- | --- |
| `export.attribute.package_size.configuration.unit` | The unit every measurement is in, by its name in the unit list — `Length.Centimeter`, not `cm`. [`export.convert_unit`](/en/channels/templates/functions.html#exportconvert_unit) accepts it as a unit. |
| `export.attribute.package_size.configuration.measurements` | The measurements, in the attribute's order, each with a `code` and the `label` the app shows |

`configuration.unit` is a name, not a symbol, so it is not what a receiving system wants to read. To write a unit, convert to that unit and write its symbol yourself — the output stays in that unit even if the attribute's unit is changed later. Changing an attribute's unit converts none of its stored values, though: after such a change, the numbers already entered are read in the new unit. Each measurement with its label, in millimeters:

```plaintext frame="none"
{{ if record.package_size }}
  {{ for m in export.attribute.package_size.configuration.measurements }}
    <dimension name="{{ m.label | export.xmlize }}" unit="mm">{{ export.convert_unit(record.package_size[m.code], export.attribute.package_size.configuration.unit, 'mm') }}</dimension>
  {{ end }}
{{ end }}
```

For a set of 20 x – x 5.5 cm this gives `200` for *Length*, an empty *Width* and `55` for *Height*.

An **Integer number** or **Number with decimals** attribute with a unit is still a plain number in a template, in that unit, and its unit is read the same way: `export.attribute.weight.configuration.unit`.

## Option lists

An [**Option list**](/en/concepts/option-lists.html) attribute is a list of the chosen options' **codes**, also when a product can hold only one. The value holds no labels: to write labels, use a [feed in a standard format](/en/channels/setup-custom-product-feed.html#option-lists-and-country-lists-in-a-feed). Write a loop to print each code:

```plaintext frame="none" try model='{"record":{"color":["red","navy"]}}'
{{ for code in record.color }}
  <color>{{ code }}</color>
{{ end }}
```

For one text, join the codes:

```plaintext frame="none" try model='{"record":{"color":["red","navy"]}}'
<colors>{{ record.color | array.join ", " }}</colors>
```

This gives `<colors>red, navy</colors>`. A product that holds no option gives `<colors></colors>`, and the loop above writes nothing for it.

To write something only for products that hold a certain option, test whether the list contains its code. A comparison such as `record.color == "red"` never matches, because the value is a list:

```plaintext frame="none" try model='{"record":{"color":["red","navy"]}}'
{{ if record.color | array.contains "red" }}
  <red>true</red>
{{ end }}
```

The **Options in exports** setting on the attribute has no effect on a template.

## Country lists

A [**Country list**](/en/concepts/country-lists.html) attribute is a list of the countries' **ISO codes**, also when a product can hold only one. The value holds no names: to write names, use a [feed in a standard format](/en/channels/setup-custom-product-feed.html#option-lists-and-country-lists-in-a-feed). Join the codes for one text:

```plaintext frame="none" try model='{"record":{"markets":["DE","CH"]}}'
<countries>{{ record.markets | array.join ", " }}</countries>
```

This gives `<countries>DE, CH</countries>`. A product that holds no country gives `<countries></countries>`, and the loop below writes nothing for it. Use a loop to write an element per country:

```plaintext frame="none" try model='{"record":{"markets":["DE","CH"]}}'
{{ for code in record.markets }}
  <country>{{ code }}</country>
{{ end }}
```

To write something only for products that hold a certain country, test whether the list contains its code, in capitals. A comparison such as `record.markets == "DE"` never matches, because the value is a list:

```plaintext frame="none" try model='{"record":{"markets":["DE","CH"]}}'
{{ if record.markets | array.contains "DE" }}
  <germany>true</germany>
{{ end }}
```

The **Countries in exports** setting on the attribute has no effect on a template.

## The other value types

Each needs a function to read, and each has its own page covering the attribute and the functions together:

| Attribute type | Read it with | Page |
| --- | --- | --- |
| **Translatable** text | `i18n.t` | [Translatable attributes in a template](/en/channels/templates/translations.html) |
| **Assets** — images, PDFs, files | `asset.url` | [Assets in a template](/en/channels/templates/assets.html) |
| **References** to custom entity records | `export.load_custom_entities` | [Custom entities in a template](/en/channels/templates/custom-entities.html) |

## Attribute metadata

`export.attribute` gives access to every configured attribute. (The channel's languages — `export.culture_codes` — are on the [translatable attributes](/en/channels/templates/translations.html#the-channels-languages--exportculture_codes) page.)

| Property | Description |
| --- | --- |
| `id` | Internal attribute id |
| `name` | Attribute name, as shown in the app |
| `required` | True if a value is required |
| `translatable` | True if the value is language-specific |
| `labels` | Label translations, keyed by language code |
| `configuration` | The settings of the attribute's type. For a measurement set, `unit` and `measurements`; for a number with a unit, `unit` — see [Measurement sets](#measurement-sets) |

```plaintext frame="none"
{{ export.attribute.product_name.name }}
{{ export.attribute['my-attribute'].name }}
```

For a translated label use [`export.attr_label`](/en/channels/templates/translations.html#exportattr_label).

## What to read next

- [Record keys](/en/reference/record-keys.html) — the keys a record carries besides its attributes, such as `_meta.created` and `_id.entityid`
- [Template language basics](/en/channels/templates/language.html) — the syntax, and what the **Try it** links on this page run
- [Template function reference](/en/channels/templates/functions.html) — everything callable, including `export.xmlize`
- [Testing and debugging templates](/en/channels/templates/testing.html) — the preview, `debug.dump`, and the errors a missing value raises
