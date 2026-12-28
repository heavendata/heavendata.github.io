---
title: "Languages"
description: "The languages your account keeps product data in — how to add one, what the default language, fallback languages and requirement levels do, which language an import puts a value in, and how your working language differs from all of them."
sidebar:
  order: 8
---
Your account's languages are the languages a translatable attribute can hold a value in. Manage them under **Settings → Languages**: each language has a [requirement level](#requirement-levels) and can have a [fallback language](#fallback-languages).

**Set up your languages before you create your first ready-made product type.** With a default language, or only one language, it creates the attributes Name and Description [translatable](./product-types.html#whether-name-and-description-are-translatable).

**When you add a second language, turn on Default language for one of the two.** With several languages and no default, an import can't store a value [without a language](#values-without-a-language-in-an-import), so a file with a single *Name* column that worked with one language no longer brings in the names.

## The Languages list

**Settings → Languages** lists your account's languages, sorted by name. **New language** adds one; a row's menu has **Edit** and **Delete**.

| Column | What it shows |
| --- | --- |
| **Name** | The language's name, followed by *(default)* for the default language. |
| **Language code** | The language's code, such as `en-GB`. |
| **Custom language codes** | The extra codes an import accepts for it — see [Language codes in an import](#language-codes-in-an-import). |
| **Fallback language** | Its fallback language, if it has one. |
| **Requirement level** | **Required**, **Recommended** or **Optional** — see [Requirement levels](#requirement-levels). |
| **Created**, **Last updated** | When the language was added and last changed. |

**Export**, in the **More actions** menu (⋯), writes all, the filtered or the selected languages to an Excel or a CSV file. The same data is available as a feed: see [Export settings and prices](/en/channels/settings-and-prices.html#languages).

## A language's settings

A language's page groups its settings in three sections.

| Section | Field | What it does |
| --- | --- | --- |
| **Language** | **Language** | The language itself, chosen from a list. It can't be changed after you save, because its translations are stored under it. To use another language, add a new language. |
| **Language** | **Default language** | Values without a language are taken to be in this language, for example when an attribute is made translatable, or when [an import reads one](#values-without-a-language-in-an-import). One language at most is the default: turning it on for one language turns it off for the one that was the default before. Turning it off leaves your account with no default language. |
| **Missing translations** | **Fallback language** | Optional. The language whose value is used for this one where a translatable attribute has no value in it — see [Fallback languages](#fallback-languages). It is chosen from your account's languages. |
| **Missing translations** | **Requirement level** | How strongly a value in this language is asked for: **Required**, **Recommended** or **Optional**. A new language starts as **Optional**. See [Requirement levels](#requirement-levels). |
| **Imports** | **Custom language codes** | Optional. Codes your import files use for this language, if the accepted codes don't include them. Enter one per line. |
| **Imports** | **Accepted language codes** | Not a field you fill in: the codes an import accepts for this language, worked out from **Language** and **Custom language codes** as you edit them. |

Click **Save** — **Add language** on a new language — to keep your changes, or **Cancel** to leave without saving. A saved language also has **Delete**.

## Fallback languages

A fallback language lets one language reuse another's values, so you write only the values that differ.

| Language | Fallback language |
| --- | --- |
| English (United Kingdom) | — |
| English (United States) | English (United Kingdom) |

With these settings, you write a product's text once in British English and add an American English value only where the two differ, for example *color* where British English has *colour*.

**Where the fallback language is used.** When a translatable attribute has no value in a language, these use its value in the fallback language:

- a CSV export,
- a template,
- the picture and the subtitle of a custom entity record, [where people pick records](./custom-entities.html#how-people-pick-records).

An Excel export and a JSON export leave the value empty. The product editor and the product list show a product's own value in your working language, or nothing; they never show the fallback language's value in its place.

**A fallback chains.** If the fallback language has no value either, its own fallback language is used next, and so on until a language has no fallback language, or its fallback language is one already tried.

## Requirement levels

A language's requirement level says how strongly translatable attributes ask for a value in it. Attributes have a [requirement level](/en/concepts/product-types.html#requirement-levels) of their own in each product type. In each language, the weaker of the two levels counts; **Required** is the strongest level and **Optional** the weakest:

| The attribute is | In a language set to **Required** | In a language set to **Recommended** | In a language set to **Optional** |
| --- | --- | --- | --- |
| **Required** | Required | Recommended | Not asked for |
| **Recommended** | Recommended | Recommended | Not asked for |
| **Optional** | Not asked for | Not asked for | Not asked for |

- **Required:** a product variant can't be published without a value in this language.
- **Recommended:** the product editor marks the field `(recommended)` while this is your working language. A missing value never blocks publishing.

The table applies while at least one of your languages is as strong as the attribute; otherwise, see [No language as strong as the attribute](#no-language-as-strong-as-the-attribute). A translatable **Option list** holds the same options in every language, so languages' levels don't apply to it. [Which fields the product editor marks](/en/products.html#which-fields-the-product-editor-marks) describes the marks in full.

A changed requirement level applies from the next publish on, and so does deleting a language.

### Required languages

A required language is a language set to **Required**. Several languages can be required at once. For a **Required** translatable attribute, a publish checks every required language and no other. [What refuses a publish](/en/products.html#what-refuses-a-publish) shows the message you get when a value is missing.

**A value in the fallback language doesn't count.** In the [example above](#fallback-languages), set English (United Kingdom) to **Required** and English (United States) to **Optional**: a product variant can't be published without a British English name, and a CSV export or a template still fills the American English name from the British one. If you set English (United States) to **Required** instead, or as well, every product variant needs an American English value of its own, even where it would be the same text.

### No language as strong as the attribute

While none of your languages is at the attribute's level or a stronger one, the attribute asks for one value, in any language:

| The attribute is | While | What it asks for |
| --- | --- | --- |
| **Required** | No language is set to **Required** | A value in at least one language, or the product variant can't be published |
| **Recommended** | Every language is set to **Optional** | A value in any one language; a missing one never blocks publishing |

### Which level to choose

Use **Required** only where a missing value breaks an integration or is hard to add later, or where the law asks for product information in that language. Use **Recommended** for a language whose texts can follow after the launch. For example, set German and English to **Required** and French to **Recommended**: products can go out as soon as the German and English texts are there.

## Language codes in an import

A product import puts a row's values into a language, for the columns mapped to an attribute [without a language](#values-without-a-language-in-an-import), when the column mapped to **Language code** holds one of that language's accepted codes. Upper and lower case don't matter. The accepted codes come from the language itself — for English (United Kingdom) they are `eng`, `en`, `en-GB`, `en_GB`, `English (United Kingdom)`, `GB` and `English`. If your files use a code that isn't among them, add it to **Custom language codes**, one per line.

## Values without a language in an import

**An import stores a value without a language in your account's default language.** If no language is the default and your account has only one language, it uses that one. So this file is enough to import product names into a translatable attribute *Name*:

```csv
sku;name
SHIRT-1;Leinenhemd
SHIRT-2;Wollpullover
```

With German (Germany) as the default language and `name` mapped to **Name**, both names are stored in German. An empty cell would clear the German name. Names the products have in other languages stay as they are.

The field you map the column to, and **Language code**, decide the language of a value:

| The column is mapped to | A column is mapped to **Language code** | The value is stored in |
| --- | --- | --- |
| **Name (de-DE)** | Yes or no | German (Germany) |
| **Name** | Yes | The language the row's code stands for |
| **Name** | No | The default language, or your account's only language |

If a column is mapped to **Language code** but the file has no such column, or a record of an XML file leaves the element out, the last row of the table applies: the value goes into the default language, or your account's only language.

**Don't map one column to Name and another to Name (en-US).** The import then takes only the columns with a language and leaves out the values for **Name**, without a line in the run's log file. You can't choose both yourself, but the mapping suggested for a file you import yourself can hold both, so check it.

This applies to products and custom entity records, in a file you import yourself and in a [data source](/en/import/data-sources.html). A custom entity import has no **Language code** field, so a column mapped to **Name** always follows the last row of the table. A translatable **Option list** holds the same options in every language, so a column of codes needs no language, and a column of labels is mapped per language, such as **Color (label, en-US)**.

### When the import finds no language

The import can't store the value in these cases:

- A column is mapped to **Language code**, but the row's cell in that column is empty or holds a code that none of your languages accepts. The default language isn't used then.
- The row has no **Language code** at all, and your account has no languages, or has several and none is the default.

| The import is for | What happens to the row |
| --- | --- |
| Products | It is imported without the value. What the product had stays as it is. |
| A custom entity | It isn't imported. A row whose cell for the attribute is empty is imported, and clears nothing. |

The run's log file names the row and the attribute, and says: *This field is translatable, so its value needs a language.* What to do depends on the mapping and on your account's languages:

- If your account has no languages, add one under **Settings → Languages** first.
- If a column is mapped to **Language code**, correct the code in the file or fill the empty cell. If your files always use that code, add it to the language's **Custom language codes** instead.
- If none is, and your account has several languages, turn on **Default language** for one of them.
- With or without a **Language code** column, you can instead map the column to the field of one language, such as **Name (de-DE)**, if all its values are in that language.

Then import the file again.

## Working language

Your **working language** is the one of these languages you see and edit product data in. It decides which value of a translatable attribute you see, which [label](/en/concepts/attributes.html#name-and-labels) each attribute is shown by — in **Settings** too — and which [help text](/en/concepts/attributes.html#help-text) its **?** button shows. On the products list it is also the language a [filter](/en/products/product-list.html#what-a-condition-matches) on a translatable attribute is tested in. It is your own choice, kept in your browser, and it is not the [language of the app itself](/en/organization-settings/user-management.html#user-interface-language). Choosing it changes no language's requirement level, but it decides [which fields the product editor marks](/en/products.html#which-fields-the-product-editor-marks).

Choose it with the language picker — the globe button showing a code such as `en-US` — on the products list, in the product editor and on custom entity pages. **Settings** has no language picker of its own and follows your working language. Until you choose one, the app uses the first language in the language picker's list.

## Related articles

- [Product types](/en/concepts/product-types.html#requirement-levels) — set an attribute's requirement level
- [Products](/en/products.html#what-refuses-a-publish) — what refuses a publish, and which fields the product editor marks
- [Attributes & sections](/en/concepts/attributes.html) — make an attribute translatable or required
- [Translatable attributes in templates](/en/channels/templates/translations.html) — reading a value in a language, with its fallback
