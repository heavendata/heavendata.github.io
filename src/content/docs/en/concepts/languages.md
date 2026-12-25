---
title: "Languages"
description: "The languages your account keeps product data in — how to add one, what the default language, fallback languages and requirement levels do, which codes an import accepts for a language, and how your working language differs from all of them."
sidebar:
  order: 8
---
Your account's languages are the languages a translatable attribute can hold a value in. Manage them under **Settings → Languages**: each language has a [requirement level](#requirement-levels) and can have a [fallback language](#fallback-languages).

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
| **Language** | **Default language** | Values without a language are taken to be in this language, for example when an attribute is made translatable. One language at most is the default: turning it on for one language turns it off for the one that was the default before. Turning it off leaves your account with no default language. |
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
- copying values between attributes.

An Excel export and a JSON export leave the value empty. The product editor and the product list show the value of your working language, or nothing; they never show the fallback language's value in its place.

**A fallback chains.** If the fallback language has no value either, its own fallback language is used next, and so on until a language has no fallback language, or its fallback language is one already tried.

## Requirement levels

A language's requirement level says how strongly translatable attributes ask for a value in it. Attributes have a [requirement level](/en/concepts/product-types.html#requirement-levels) of their own in each product type. In each language, the weaker of the two levels counts, as long as at least one of your languages is [as strong as the attribute](#no-language-as-strong-as-the-attribute):

| The attribute is | In a **Required** language | In a **Recommended** language | In an **Optional** language |
| --- | --- | --- | --- |
| **Required** | Required | Recommended | Not asked for |
| **Recommended** | Recommended | Recommended | Not asked for |
| **Optional** | Not asked for | Not asked for | Not asked for |

- **Required:** a product variant can't be published without a value in this language.
- **Recommended:** the product editor marks the field `(recommended)` while this is your working language. A missing value never blocks publishing.

Only a value in the language itself counts, never one in its fallback language. A translatable **Option list** holds the same options in every language, so languages' levels don't apply to it. See [Which fields the product editor marks](/en/products.html#which-fields-the-product-editor-marks) for the marks in full.

### Which level to choose

Use **Required** only where a missing value breaks an integration or is hard to add later, or where the law asks for product information in that language. Use **Recommended** for a language whose texts can follow after the launch. For example, set German and English to **Required** and French to **Recommended**: products go out as soon as the German and English texts are there, and the product editor marks the French fields as recommended.

### No language as strong as the attribute

While none of your languages is at the attribute's level or a stronger one, the attribute asks for one value, in any language:

| The attribute is | While | What it asks for |
| --- | --- | --- |
| **Required** | No language is **Required** | A value in at least one language, or the product variant can't be published |
| **Recommended** | Every language is **Optional** | A value in any one language; a missing one never blocks publishing |

The product editor then marks the field with the attribute's own level in every language, also after one language has a value.

## Required languages

A required language is a language with the requirement level **Required**: one a product variant must have its own value in, for every **Required** translatable attribute, before it can be published. An attribute is **Required** when that is its [requirement level](/en/concepts/product-types.html#requirement-levels) in the product's product type.

Several languages can be required at once. A publish checks no other languages, unless [no language is required](#no-language-as-strong-as-the-attribute).

**A value in the fallback language doesn't count.** In the [example above](#fallback-languages), set English (United Kingdom) to **Required** and English (United States) to **Optional**: a product variant can't be published without a British English name, and a CSV export or a template still fills the American English name from the British one. If you set English (United States) to **Required** instead, or as well, every product variant needs an American English value of its own, even where it would be the same text.

While your working language is a required language, the product editor marks an empty **Required** translatable text field with `Required.` A refused publish names each language the value is missing in — see [Products → What refuses a publish](/en/products.html#what-refuses-a-publish) for the message and what else refuses a publish.

A changed requirement level applies from the next publish on, and so does deleting a required language.

## Language codes in an import

An import puts a row's values into a language when the column mapped to **Language code** holds one of that language's accepted codes. Upper and lower case don't matter. The accepted codes come from the language itself — for English (United Kingdom) they are `eng`, `en`, `en-GB`, `en_GB`, `English (United Kingdom)`, `GB` and `English`. If your files use a code that isn't among them, add it to **Custom language codes**, one per line.

## Working language

Your **working language** is the one of these languages you see and edit product data in. It decides which value of a translatable attribute you see, which [label](/en/concepts/attributes.html#name-and-labels) each attribute is shown by — in **Settings** too — and which [help text](/en/concepts/attributes.html#help-text) its **?** button shows. On the products list it is also the language a [filter](/en/products/product-list.html#what-a-condition-matches) on a translatable attribute is tested in. It is your own choice, kept in your browser, and it is not the [language of the app itself](/en/organization-settings/user-management.html#user-interface-language). It is not a required language either: choosing it checks nothing.

Choose it with the language picker — the globe button showing a code such as `en-US` — on the products list, in the product editor and on custom entity pages. **Settings** has no language picker of its own and follows your working language. Until you choose one, the app uses the first language in the language picker's list.

## Related articles

- [Attributes & sections](/en/concepts/attributes.html) — make an attribute translatable or required
- [Translatable attributes in templates](/en/channels/templates/translations.html) — reading a value in a language, with its fallback
