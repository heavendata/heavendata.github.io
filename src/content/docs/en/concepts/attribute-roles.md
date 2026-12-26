---
title: "Attribute roles"
description: "Roles tell heavendata which attribute holds the SKU, the base code, the name and the images. The five required roles, every other role by name and id, and how to read them through the heavendata API."
sidebar:
  order: 2
---

A role tells heavendata what an attribute holds. Your catalog structure is yours to define, so the app has to learn which of your attributes holds the product name, which one holds the SKU it should match imports on, and which one holds the images. You tell it by giving the attribute a role: the attribute that holds the name gets the role `product.name`.

Roles are set in the attribute's window, in the field **Roles** on the **General** tab. Open it from [any place that lists the attribute](./attributes.html#create-and-change-attributes), such as a product type's page. The field's list shows a role as its name with its id in parentheses, such as *selling price (offer.price)*. To find a role in the list, type its id, not its name. A [ready-made product type](#a-ready-made-product-type-assigns-the-required-roles) assigns the required roles for you.

## Required roles

The app relies on these five roles. Assign each to one attribute.

| Role | Name | What the attribute holds |
| --- | --- | --- |
| `system.identifier` | identifier | The value that identifies a product variant, in most cases the SKU. An import uses it to decide whether a row updates an existing product or creates a new one. |
| `system.basecode` | base code | The code a product's product variants share. Imported rows with the same base code are merged into one product with product variants. |
| `product.name` | product name | The product's name. The app shows it wherever it names a product. |
| `product.sku` | SKU | The stock keeping unit, the code that identifies a product variant for sale. The role doesn't make the SKU unique: heavendata doesn't refuse a second product variant with the same value because of it. |
| `product.image` | main image | An asset attribute's files. The first one is the product variant's main image. |

Only one product attribute in the account can hold `system.identifier`, and only one can hold `system.basecode`. The attribute that holds `system.identifier` is always **Required**.

## The identifier and base code roles need an attribute that isn't translatable

The attribute that holds `system.identifier` or `system.basecode` must not be **Translatable**: a product is matched by one value, not one per language. Give either role to an attribute that is not translatable. The message the app shows, and what to do, are in [A translatable attribute cannot be indexed or identify a product](./attributes.html#a-translatable-attribute-cannot-be-indexed-or-identify-a-product).

| Where the role is refused | Title of the refusal |
| --- | --- |
| A section's own page under **Settings → Attributes & sections**, when you choose **Save**, or **Create** for a new section | `Couldn't save the section`, or `Couldn't create the section` |
| A product type's page, when you choose **Save**, or **Create** for a new product type | `Couldn't save the product type.`, or `Couldn't create the product type.` |
| **Settings → Common attributes**, when you choose **Save** | `Couldn't save the changes.` |
| The **Assign attribute roles** dialog | `Couldn't assign the role` |

The **Assign attribute roles** dialog lists each role it asks for with its id, its name and a description of what the attribute holds, and you choose the attribute below it. Its button shows while a role the app needs is not assigned: in the product imports while no attribute holds `system.identifier`, in the product editor while no attribute holds `system.identifier` or `product.name`, and in the product list's search while no attribute holds any of `product.sku`, `system.basecode`, `product.gtin` and `product.name`. The product list can also open the dialog by itself, to find its [default columns](/en/products/product-list.html#default-columns).

## Roles that give the product list its default columns

The [product list](/en/products/product-list.html#default-columns) has default columns for users who haven't chosen their own. When it saves them, as a product view named "Default", it takes the attributes that hold these roles, in this order:

| Column | Role | Used if no attribute holds that role |
| --- | --- | --- |
| Main image | `product.image` | `product.images`, the role of the Images attribute of a ready-made product type |
| SKU | `product.sku` | `system.identifier` |
| Article number | `articleNumber` | `system.basecode` |
| Product name | `product.name` | — |
| Price | `offer.price` | — |
| Suggested retail price | `40three.msrp` | — |

An attribute that holds two of these roles is shown once.

## A ready-made product type assigns the required roles

When you create a [ready-made product type](/en/start/ready-made-product-types.html), its attributes get the required roles without you doing anything:

| Attribute | Roles it gets |
| --- | --- |
| SKU | `product.sku`, its own role, and `system.identifier` |
| Article number | `articleNumber`, its own role, and `system.basecode` |
| Name | `product.name` |
| Images | `product.images`, its own role, and `product.image` |

The roles `system.identifier`, `system.basecode` and `product.image` are added only when no attribute in your account holds them yet. If your own attribute already has `system.identifier`, the ready-made SKU attribute is created without it, and yours stays the identifier. `product.name` works the other way around: it is the Name attribute's own role, so an attribute of yours that holds it is reused as Name and no second Name is created.

Every attribute a ready-made product type creates carries a role of its own, such as `heavendata.net-weight` or `product.images`. That role is how a later ready-made product type finds the attributes it can reuse: it looks for the role, not for the name. A *Shoes* product type created after *Tops & shirts* finds the *Care instructions* attribute by its role and reuses it, even if you have renamed it to *Washing*. The Roles field shows these roles by their id and keeps them when you save the attribute. What reuse looks like when you create a ready-made product type is on [Product types](./product-types.html#choose-its-attributes).

## Other roles

On a product attribute, the **Roles** field offers 20 more roles. None of them is required. Any of them can be given to a product attribute of any type. Two more, `system.customEntityPicture` and `system.customEntitySubtitle`, are offered only on a custom entity's attributes: the first on **Assets** attributes, the second on **Text** attributes. The field also shows, by its id, any other role an attribute already holds, such as a ready-made product type's own role.

Where heavendata reads a role, the last column says what for. A dash means the role only says what the attribute holds. *Text search of an AI client*: a connected AI client such as Claude or ChatGPT finds products by the attribute when you [search for a text](/en/ai-clients/find-products.html#search-for-a-text), if it is a text attribute. The search also looks in the attributes that hold `system.identifier`, `system.basecode`, `product.sku` and `product.name`. *Reused by ready-made product types*: a ready-made product type that brings an attribute with this role uses yours — see [A ready-made product type assigns the required roles](#a-ready-made-product-type-assigns-the-required-roles).

| Role | Name | What the attribute holds | What heavendata does with it |
| --- | --- | --- | --- |
| `system.customEntityName` | custom entity name | The name a custom entity's record is shown under | Set for you when you choose the custom entity's **Label attribute** — see [Custom entities](./custom-entities.html#general) |
| `system.customEntityPicture` | custom entity picture | An **Assets** attribute's files. The first one is shown as a custom entity record's picture [where people pick records](./custom-entities.html#how-people-pick-records) | Set for you when you choose the custom entity's **Picture attribute** — see [Custom entities](./custom-entities.html#general) |
| `system.customEntitySubtitle` | custom entity subtitle | A **Text** attribute's value, shown under a custom entity record's name where people pick records | Set for you when you choose the custom entity's **Subtitle attribute** — see [Custom entities](./custom-entities.html#general) |
| `articleNumber` | article number | The article number shown to users. It doesn't group product variants into products: the role `system.basecode` does | One of the product list's [default columns](#roles-that-give-the-product-list-its-default-columns). The product list's search and product imports read the attribute that holds `system.basecode` instead. Text search of an AI client. Reused by ready-made product types |
| `product.gtin` | GTIN | The GTIN (Global Trade Item Number), the number of 8, 12, 13 or 14 digits a barcode carries | The product list's search looks in it. A product import suggests this attribute for a column of GTINs, EANs included, unless the column's name already matches another attribute. Text search of an AI client. Reused by ready-made product types |
| `product.ean` | EAN | The EAN (European Article Number), a GTIN of 13 or 8 digits | Text search of an AI client |
| `product.upc` | UPC | The UPC (Universal Product Code), a GTIN of 12 digits | — |
| `product.isbn` | ISBN | The ISBN (International Standard Book Number) of a book, 10 or 13 digits | — |
| `product.asin` | ASIN | The ASIN (Amazon Standard Identification Number), the code of 10 characters that identifies a product in Amazon's catalog | — |
| `product.mpn` | MPN | The MPN (Manufacturer Part Number), the code the manufacturer gives the product variant | Text search of an AI client. Reused by ready-made product types |
| `product.description` | product description | The text that describes the product to a buyer | Reused by ready-made product types |
| `product.brand` | brand name | The name of the product's brand | Reused by ready-made product types |
| `offer.url` | product landing page | The web address of the product variant's page in a shop | Reused by ready-made product types |
| `offer.mobileUrl` | product landing page for mobile devices | The web address of that page for mobile devices, where it is a different one | — |
| `offer.availability` | product availability | Whether the product variant can be ordered, such as in stock, out of stock or on preorder | — |
| `offer.availabilityStarts` | availability start date | The date the product variant becomes available | — |
| `offer.availabilityEnds` | availability end date | The date the product variant stops being available | — |
| `offer.price` | selling price | The selling price, kept in a money attribute — see [Money attributes and prices](./money-attributes.html#money-attributes-and-prices) | One of the product list's [default columns](#roles-that-give-the-product-list-its-default-columns). A connected AI client reads the selling price from it |
| `40three.msrp` | suggested retail price | The manufacturer's suggested retail price (MSRP), kept in a money attribute | One of the product list's [default columns](#roles-that-give-the-product-list-its-default-columns). A connected AI client reads the suggested retail price from it |
| `40three.stock` | stock | Stock: how many of the product variant can be sold | A connected AI client reads the stock from it |
| `offer.itemCondition` | item condition | Whether the product variant is new, used or refurbished | — |
| `40three.energyEfficiencyClass` | energy efficiency class | The product variant's class on the EU energy label, such as A or D | — |

## Attribute roles in the heavendata API

The [heavendata API](/en/api.html) lists the roles and finds product attributes by them, so a program can find the attribute that holds the GTIN, for example, whatever its code is in your account. These calls need the [scope](/en/api/api-clients.html#scopes) `catalog:setup:read`:

| Call | What it answers |
| --- | --- |
| `GET /catalog/v1/attribute-roles` | The 27 roles on this page that heavendata knows by name, each with its `id`, `name` and `description`. They are the same in every account. |
| `GET /catalog/v1/attribute-roles/{id}` | One of these roles, such as `/catalog/v1/attribute-roles/product.gtin`. |
| `GET /catalog/v1/attributes?role=product.gtin` | The product attributes that hold the role. Repeat `role` to get the attributes that hold any of several roles. |

Upper and lower case matter in a role's id. In a program, use the id and not the name: a name can change, an id doesn't.

Each attribute the API answers names all its roles in `roles`. These can include a role the list doesn't have, such as a ready-made product type's own role; `?role=` finds the attribute by that one too. A custom entity's attributes, with their roles, come with the custom entity: `GET /catalog/v1/custom-entities/{key}`.
