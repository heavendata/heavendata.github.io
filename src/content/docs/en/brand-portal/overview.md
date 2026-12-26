---
title: "Brand portal settings"
description: "Who can see your brand portal, which settings decide what it shares, how to set up its downloads, and which language it opens in."
sidebar:
  order: 1
  label: "Portal settings"
---

The brand portal's settings are under **Settings → Brand portal**. They decide the
portal's address and branding, the posts it shows under **News**, whether it shares
your product data and your cloud drive files, and what a visitor can download. A
visitor of the portal can browse your published products, read your posts and
contact details, and download:

- product data, for all products or for collections, with all attributes or with attribute sets;
- the images and files of a product;
- the files in your cloud drive.

## Who can see your brand portal

**The brand portal has no login.** Anyone who has its **Web address**, shown under
**General settings**, can open it and sees everything you share there.
What a visitor gets is decided by these settings:

| Setting | Where | What it controls |
|---|---|---|
| **Share product data** | **Settings → Brand portal**, section **Products** | On: visitors see your published products and their images and files, and can download product data. Off: the portal shows no products. |
| **Share cloud drive files** | **Settings → Brand portal**, section **Cloud drive** | On: the portal has a **Files** page with the files and folders of your cloud drive. Off: there is no **Files** page — see [Where files stay reachable](#where-files-stay-reachable). |
| **Internal**, on an attribute | The attribute's settings, under **Settings → Attributes & sections** | The attribute is never shown and never downloaded on the portal. Channels still export it. See [Attributes](/en/concepts/attributes.html). |
| **Make internal**, on a file or folder | The file's or folder's menu in the **Cloud drive** | The portal does not deliver the file, except in one download — see [Where files stay reachable](#where-files-stay-reachable). **Make public** undoes it. |

**Share product data** and **Share cloud drive files** are off when you enable the
brand portal. Turning one on or off is saved at once; it reaches visitors within a
minute, and a portal page that is already open changes when it is reloaded.

### Where files stay reachable

A file that is not internal stays downloadable to anyone who already has its link
while **Share product data** is on — also after you turn **Share cloud drive files**
off, which removes only the **Files** page. To keep a file away from visitors, make
it internal — and if it belongs to a product, remove it from the product too: a
product data download is the one download that still includes it (below).

Marking a folder internal hides the folder, not the files in it: each file keeps its
own setting, so make the files internal too.

A file marked internal is left out of every download but one:

| Download | Files marked internal |
|---|---|
| A ZIP from a product's page | Left out; the ZIP holds the product's other files. If every file asked for is internal, the download is refused. |
| A ZIP from the **Files** page | Left out. |
| **Download product data** with **Include files and download as ZIP** | **Included.** The ZIP holds the files in the downloaded attributes of the exported products, internal ones too. The option is offered only when those attributes include one that holds files. To keep such a file out, remove it from the product. |

## Settings

Before you share the portal's address, check that your attributes have the roles that give
the portal's product list [its columns](#columns-of-the-product-list). A list with no
column at all shows no products.

When the brand portal is disabled, **Settings → Brand portal** offers **Enable brand
portal**. It opens **General settings**, where **Web address**, **Public brand name**,
**Contact email**, **Contact name** and **Contact phone** are required. Of the brand
portal's web address, you enter only the first part, such as `example`; the rest is
shown after the field. After you save, the settings page shows these sections:

| Section | What you set |
|---|---|
| **General settings** | **Web address**, where visitors open the portal, such as `https://example.productdata.cloud`; **Public brand name**; **Description**, the text the portal's home page shows under **About**; **Contact**, the contact email, name and phone. **Edit** changes them. Under **Design**: the **Logo**, the **Header image** across the top of the portal's pages, and the **Primary design color**. |
| **News** | The posts the portal's home page shows. **New post** writes one. |
| **Products** | **Share product data**; the **Default sort order** of the portal's product list; under **Image variants**, which [image variants](/en/assets/asset-variants.html) a visitor can download; and under **Product data downloads**, the collections and attribute sets described [next](#product-data-downloads). |
| **Cloud drive** | **Share cloud drive files**. |
| **Danger zone** | **Disable brand portal** takes the portal offline and resets all its settings. This can't be undone. |

### Columns of the product list

The portal's product list has up to three columns, in this order. heavendata finds the
attribute for each by its [role](/en/concepts/attribute-roles.html); an attribute marked
**Internal** doesn't count. The column is headed by the attribute's name:

| What the column shows | Role | Used if no attribute holds that role |
|---|---|---|
| Article number | `articleNumber` | `system.basecode` |
| SKU | `product.sku` | `system.identifier` |
| Product name | `product.name` | — |

A list that is missing one or two of the columns shows the others. A list that has none of
the three shows no products: visitors see a message that the products can't be shown, with
your contact email.

Attributes with the [required roles](/en/concepts/attribute-roles.html#required-roles) give
the list all three columns. An attribute that gives two of them is shown once, in the first
place.

While **Share product data** is on, the **Products** section tells you which columns the
list is missing. For each it names the role in the table's second column; for the article
number and the SKU, the role in the last column works too. Give the role to an attribute
that isn't marked **Internal**, or turn **Internal** off on the attribute that holds it. **Go
to Attributes & sections** takes you there, if you have the permission **Manage attribute
settings**. If the section says that the columns can't be checked, open the page
again.

A product's page is headed by the same article number and product name.

### Product data downloads

A visitor's product data download holds the products they choose and the attributes
they choose. The two lists under **Product data downloads**, in the **Products**
section, give them something to choose from; a visitor can pick one or more of each:

| | What it is | Its fields |
|---|---|---|
| **Collections** | A named selection of products, defined by a filter — typically a season or a product line. It presets which products a download holds; it does not hide any product from visitors. **New collection** creates one. | **Name**, which visitors see; **Description**; and under **Filter settings**, the conditions that decide which products belong to it. |
| **Attribute sets** | A named selection of attributes, so a download holds only the attributes a visitor needs — for example "operational data", "media data" or "technical details". **New attribute set** creates one. | **Name**, which visitors see; **Description**; and under **Attributes**, the attributes the download holds. |

A visitor who picks no collection downloads all products, or
the products they filtered or selected on the **Products** page; a visitor who picks
no attribute set downloads all attributes that are not internal.

## Language

The portal has no language setting: each visitor chooses the language from the menu at
the top right, which shows the current language as its code. The language changes the
portal's own texts (its menus, buttons and messages), how it writes numbers and dates,
and which value of a [translatable attribute](#product-data-in-the-portals-language) it
shows. The menu lists:

| Language | Code |
|---|---|
| **Deutsch, Deutschland (German, Germany)** | `de-DE` |
| **English, United States** | `en-US` |
| **Français, Belgique (French, Belgium)** | `fr-BE` |
| **Nederlands, Nederland (Dutch, Netherlands)** | `nl-NL` |
| **Български (Bulgarian)** | `bg-BG` |

The portal opens in the first of these that applies:

1. The `lang` parameter in the address, with one of the codes above. To send a partner
   a link that opens in French, add `?lang=fr-BE` to the portal's address. Any other
   value, such as `fr` or `de-AT`, is ignored. While the address holds one of the codes,
   a choice from the menu has no effect: open another page of the portal first, then choose.
2. The language the visitor last chose in the browser they are using, from the menu
   or by opening a link with `?lang=`. The portal remembers it for a year.
3. The first language in the visitor's browser settings that the portal has. The region
   doesn't matter: a browser set to `en-GB` gets **English, United States**, and one set
   to `nl-BE` gets **Nederlands, Nederland (Dutch, Netherlands)**.
4. **English, United States**.

### Product data in the portal's language

The portal shows the value a translatable attribute has in the portal's language. It looks
for the value under the language's code, such as `fr-BE`, then under the code without the
region, `fr`. An Option list's or a Country list's field shows codes instead, in every
language.

Here the region matters: a product name you have only in French (France), `fr-FR`, isn't
shown in **Français, Belgique (French, Belgium)**. The product's page then leaves the
attribute out, and the product list leaves its cell empty. The portal doesn't use your
[fallback languages](/en/concepts/languages.html#fallback-languages).
