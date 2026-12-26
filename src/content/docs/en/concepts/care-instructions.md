---
title: "Care instructions"
description: "Keep textile care labeling data as records: 46 ready-made care instructions with texts and codes for the US, Australia, China and Japan, how to link products to them, and how to add the care symbols."
sidebar:
  order: 7.5
---

**Care instructions** is a ready-made [custom entity](./custom-entities.html) for textile care labeling. It brings 46 records, each for one care instruction, such as *Machine wash, 30 °C, mild* or *Do not tumble dry*. You link each product to the records that apply to it, and a channel writes the text or symbol its market needs.

The care texts and codes come filled in. The care symbols don't: you [upload the ones your company may use](#add-the-care-symbols).

## Set up care instructions

1. Go to **Settings → Custom entities**, choose **New custom entity**, then **Care instructions**.
2. Change the name or key if you like, and choose **Create**.
3. On the **Records** page, clear the records you don't need and choose **Create ‹n› records**. heavendata offers the ready-made records only on this page, right after **Create**.
4. [Link your products to the records](#link-products-to-care-instructions).

What you can change before you choose **Create**, and what happens if a record can't be created, is on [Custom entities](./custom-entities.html#start-from-a-ready-made-custom-entity).

## The records

| Care label position | Treatment | Records |
| --- | --- | --- |
| 1 | Washing | Machine wash at 95, 70, 60, 50, 40 and 30 °C; mild at 60, 50, 40 and 30 °C; very mild at 40 and 30 °C · Hand wash at 40 and 30 °C · Do not wash |
| 2 | Bleaching | Bleach · Bleach, non-chlorine · Do not bleach |
| 3 | Tumble drying | Tumble dry at 80 °C, at 60 °C and with no heat · Do not tumble dry |
| 4 | Natural drying | Line dry, drip line dry, dry flat and drip dry flat, each also in the shade · Do not wring |
| 5 | Ironing | Iron at 200, 150 and 110 °C · Iron at 110 °C, no steam · Do not iron |
| 6 | Professional textile care (dry cleaning) | Professional dry clean A, P and F · P and F, mild · Do not dry clean |
| 7 | Professional textile care (wet cleaning) | Professional wet clean, also mild and very mild · Do not wet clean |

**Care label position** is a number on each record. Sort a product's records by it to get the order in which the symbols stand on a care label. Give each record you add a position too.

## What a record holds

Each record has attributes for every market. This is *Machine wash, 30 °C, mild*:

| Attribute | Code | Value |
| --- | --- | --- |
| Name | `name` | `Machine wash, 30 °C, mild` |
| Code | `code` | `wash-30-mild`, the same in every account. An import matches records on it. |
| Treatment | `treatment` | `Washing` |
| Care label position | `care_label_position` | `1` |
| Description | `description` | `Machine wash at up to 30 °C, mild process.` This is the only **Translatable** attribute. |
| List picture | `list_picture` | A box with the words *wash 30°*, which shows the record in lists. It is the custom entity's **Picture attribute**. |
| US text | `us_text` | `Machine wash cold, permanent press` |
| Australia text | `australia_text` | `Cold wash, gentle cycle` |
| China text | `china_text` | `最高洗涤温度30℃，缓和程序` |
| Japan text | `japan_text` | `液温は、30°Cを限度とし、洗濯機で弱い洗濯処理ができる。` |
| Japan symbol number | `japan_symbol_number` | `131`, the symbol's number in the list of Japan's Consumer Affairs Agency |
| Shopify care instruction | `shopify_care_instruction` | `Machine washable`, a value of Shopify's *Care instructions* attribute |
| ISO symbol, GINETEX symbol, US symbol, Australia symbol, China symbol, Japan symbol | `iso_symbol`, `ginetex_symbol`, `us_symbol`, `australia_symbol`, `china_symbol`, `japan_symbol` | Empty, for [a file you upload](#add-the-care-symbols) |

:::caution[The list picture is not a care symbol]
It only helps people find a record in heavendata. Never use it on a care label or in a shop.
:::

**The language of the records.** Names and treatments are created in German when your account's languages include German and not English, and in English in every other case. The description is filled in for every English and German language of your account; write the others yourself. Each market's text is in that market's language, whatever your account's languages are.

**Some values are empty:**

| Attribute | Empty on |
| --- | --- |
| Australia text | Tumble dry, no heat · Drip dry flat · Drip dry flat, in the shade · Professional dry clean, A |
| China text | Hand wash, 30 °C · Tumble dry, no heat · Do not wring · Iron, 110 °C, no steam |
| Japan text, Japan symbol number | Tumble dry, no heat · Do not wring · Professional dry clean, A |
| Shopify care instruction | Every *Do not …* record, and all records for bleaching, natural drying and wet cleaning |

The records are your own to edit, delete and add to. heavendata doesn't update them when a standard changes.

## Which attributes a market needs

| Market or system | Standard | Use |
| --- | --- | --- |
| United States | The FTC's Care Labeling Rule. It asks for words, and the only symbols it accepts in their place are those of ASTM D5489-96c ([16 CFR part 423](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-423)). | US text or US symbol |
| Australia | The care labelling information standard. It accepts labels under AS/NZS 1957, in English words, or under ISO 3758:2012, in symbols ([Federal Register of Legislation](https://legislation.gov.au/F2023L01187/asmade/2023-09-04/text/original/epub/OEBPS/document_1/document_1.html)). | Australia text or Australia symbol |
| China | GB/T 8685 | China symbol, China text |
| Japan | JIS L 0001 ([Consumer Affairs Agency](https://www.caa.go.jp/policies/policy/representation/household_goods/guide/wash_02.html), in Japanese) | Japan symbol, Japan symbol number, Japan text |
| Countries that use the GINETEX system | GINETEX, with the symbols of ISO 3758 | GINETEX symbol or ISO symbol |
| Shopify | Shopify's *Care instructions* attribute | Shopify care instruction |

This table is a summary, not legal advice. heavendata doesn't check that a product's care instructions are complete or meet a market's rules. Check the rules of each market you sell in.

## Link products to care instructions

Products point to the records through an **Object reference** attribute. A ready-made product type can bring an attribute that is also called *Care instructions*, but that one doesn't point to these records, so create this one as well.

1. Go to **Settings → Attributes & sections** and open a section.
2. Choose **New attribute → Object reference (custom entity records)**. Name it, for example, *Product care* with the code `product_care`.
3. On the **Settings** tab, select *Care instructions* as its **Target** and choose **Checkbox list** under **Editor**. People then [tick the records](./custom-entities.html#how-people-pick-records) on the product's page.
4. Choose **Done**, then **Save** the section.
5. Include the attribute in the [product types](./product-types.html#attribute-sections) that need it.
6. On each product, tick the care instructions that apply, usually one per treatment.

## Add the care symbols

Upload the symbols yourself:

- **ISO symbol, GINETEX symbol and Australia symbol:** the ISO 3758 symbols are trademarks of GINETEX in most countries. Upload them only if your company is licensed to use them ([GINETEX](https://www.ginetex.net/article/GB/care-labelling)).
- **US symbol, China symbol and Japan symbol:** upload the symbols your care labels use.

To add a symbol, open the record, drop the file onto the attribute's field and choose **Save**. Each attribute holds one file. To add many at once, [import](./custom-entities.html#asset-attribute-columns-in-an-import-file) a file with the column `code` and a column of file URLs for each symbol attribute. An empty cell removes the file a record already has.

## Write the care text in a channel

A [template channel](/en/channels/templates.html) can write the texts of a product's care instructions. This record template writes the US text of a product, in care label order:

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

For a product with *Do not wring*, *Do not bleach* and *Machine wash, 30 °C, mild* it writes:

```xml frame="none"
<care>Machine wash cold, permanent press. No bleach. Do not wring</care>
```

For another market, replace each `us_text` with the code of that market's text. How the example works, and how to write the symbols, is on [Custom entities in a template](/en/channels/templates/custom-entities.html#example-care-label-texts-and-symbols).

## Related articles

- [Custom entities](./custom-entities.html) — settings, records, import and export
- [Custom entities in a template](/en/channels/templates/custom-entities.html) — read linked records in a channel
