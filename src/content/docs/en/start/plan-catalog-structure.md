---
title: "Plan your catalog structure"
description: "How to decide, before the first import, how many product types your catalog needs, what is a product variant and what is a separate product, which type each attribute has, and whether it is translatable or required."
sidebar:
  order: 1.5
---

Plan your catalog structure in this order: the languages you will sell in, one product type for each set of attributes your products need, how each kind of product splits into product variants, and then the attributes. Do it before the first import, because you can't change an attribute's type after you save it. Nor can you change whether it is **Translatable**, except on an Option list.

A finished plan says, for each product type: its name, which products it covers, how they split into product variants or that they don't, and the attributes it needs beyond those every product has. [An example](#an-example) is at the end of this page.

## Decide the languages first

Think of the languages and markets you plan to sell in, not only the ones your data has today.

| Your catalog will be in | What to do |
| --- | --- |
| Several languages | Add all of them under **Settings → Languages** and turn on **Default language** for one. |
| One language for now, perhaps more later | Add that language, and make the attributes whose values will need a translation **Translatable** from the start. They take a second language later without being replaced. |
| One language for good | Add that language. |

Add your languages before you create the first ready-made product type: it then creates Name and Description [translatable](/en/concepts/product-types.html#whether-name-and-description-are-translatable). [Standard setup](./setup-options.html#standard-setup) in a new account creates both as not translatable.

## Decide the product types

A [product type](/en/concepts/product-types.html) is the set of attributes one kind of product is described by. **Products with the same attributes share a product type; products with different attributes get different ones.**

Start from a list of what you sell, such as your product groups or your shop's categories. The list isn't the answer yet: entries that need the same attributes become one product type.

| Example | Product types |
| --- | --- |
| A shoe and a television | Two |
| Fishing rods and hiking boots | Two |
| Wine and wine glasses | Two |
| A women's and a men's shirt | One, with an attribute for the target gender |
| A short-sleeve and a long-sleeve shirt | One, with an attribute for the sleeve length |
| A bar stool and a dining chair | One, such as *Chairs & stools* |
| Mountain bikes and e-bikes | One, such as *Bicycles* |

- **When in doubt, choose fewer.** With every product type you add, there is one more that an import has to name correctly.
- **Stop merging when most attributes would apply to only some of the products.** A missing value and a value that doesn't apply then look the same, and you can no longer see what is missing.
- **Use the ready-made product types as a guide.** Kinds of product that [one ready-made product type](./ready-made-product-types.html) covers can share it.
- **Categories, brands, suppliers and seasons are not product types.** They say where a product is filed, who makes it or when it is sold. Keep them as [categories](/en/concepts/categories.html), attributes or [custom entities](/en/concepts/custom-entities.html).

## Decide what is a product variant

[Product variants](/en/concepts/product-variants.html) are the versions of one product, each with its own SKU, such as the sizes of a shirt. You enter what they share once, and your shop can show the versions together. If you made each size a product of its own, you would enter the same images and texts for every size, and your shop couldn't tell that the sizes belong together.

1. **If your ERP or shop already has article numbers and SKUs, use its grouping.** Each article number becomes one product and each SKU one product variant: `ABC` is the product, and `ABC-BL-S` its product variant in blue, size S.
2. **If not, picture the product page in your shop.** The SKUs a shopper should see together on that page are one product.
3. **When both seem possible, prefer several products with few product variants** over one product with many.

| The versions differ by | Usually |
| --- | --- |
| Size | Product variants of one product |
| Color, and are otherwise the same | Product variants of one product. If they also come in sizes, split by color first, then by size, unless your shop needs another order. |
| Material, such as a cotton and a linen shirt | Separate products |

A product type's [variant configuration](/en/concepts/product-variants.html#set-up-a-variant-configuration) says how its products split, level by level. Put each attribute on the level where its value changes:

| The value is | Level | Examples |
| --- | --- | --- |
| The same for every version | **Whole product** | Name, material |
| Different for each color | The color level | Images |
| Different for each SKU | The last level | SKU, GTIN, stock, a money attribute such as an MSRP |

## Decide the attributes

An [attribute](/en/concepts/attributes.html) holds one fact about a product. Give each fact its own attribute instead of collecting several in one text. Attributes every product has, such as a name or a brand, can be [common attributes](/en/concepts/common-attributes.html), which are in every product type.

### Which type

| The value is | Attribute type |
| --- | --- |
| One of a fixed set, such as a material, a fit or a target gender | [**Option list**](/en/concepts/option-lists.html), with **Maximum count** set to 1 where only one can be right |
| Text that differs from product to product, such as a name | **Text** |
| A description with formatting | **HTML formatted text**. A ready-made product type creates *Description* as **Text**: while it is marked **New**, you can delete it from the page and add your own with the [role](/en/concepts/attribute-roles.html#other-roles) `product.description`, which later ready-made product types reuse. |
| A yes-or-no fact | **Yes/no** |
| A count, such as stock | **Integer number** (choose **Number with decimals** for the new attribute, then change **Type** on its **Settings** tab) |
| One measurement, such as a weight | **Number with decimals** or **Integer number**, with a [unit](/en/concepts/measurements.html) |
| Dimensions, such as length × width × height | [**Measurement set**](/en/concepts/measurements.html) |
| An amount of money, such as an MSRP | [**Money**](/en/concepts/money-attributes.html). For several prices per product variant, see [Money attributes and prices](/en/concepts/money-attributes.html#money-attributes-and-prices). |
| A date | **Date** |
| A country, such as the country of origin | [**Country list**](/en/concepts/country-lists.html) |
| Images, manuals or other files | **Assets** |
| A record with facts of its own, such as a manufacturer | **Object reference** to a [custom entity](/en/concepts/custom-entities.html) |

**Look twice before you choose Text.** People type *navy*, *Navy* and *dark blue* for one color, so a filter shows three values for it, and each has to be translated on its own. An Option list defines each value once, with its translations.

**A ready-made product type creates such attributes, *Color* and *Fabric* among them, as Text** with values to pick from, which also accepts any other value. To have an Option list instead, replace the attribute on the product type's page before you choose **Create**:

- **If the attribute is marked New,** [delete it from the page](/en/concepts/product-types.html#choose-its-attributes) and add your own with **New attribute**. An attribute without **New** is already in your account, for example *Color* after Standard setup. Its type is fixed, and you would have to [replace it](/en/concepts/attributes.html#change-attribute-type-or-translatable-settings-later).
- **If a variant configuration splits by it,** as *Color, then size* does by *Color*, delete that variant configuration first. Then [set up a new one](/en/concepts/product-variants.html#set-up-a-variant-configuration) that splits by your attribute, and drag each attribute, such as the SKU, to its level again.
- **On every later ready-made product type that brings the attribute,** delete the one marked **New** again and choose a requirement level on your own. The ready-made one is not recognized as the same attribute, so you would end up with two.

If products will split by the attribute, choose one of the types [that can split a product](/en/concepts/product-variants.html#which-attributes-can-split-a-product): an Option list, or a Text or number attribute that isn't translatable. With an Option list, add every option before you import: an import never creates one, and a new product whose color isn't an option [isn't split by color](/en/import/import-products.html#products-split-by-an-option-list), or its row isn't imported.

### Translatable or not

Make an attribute **Translatable** when its value is written differently in each language. In a catalog with several languages, that is at least the name and the description. Create one translatable attribute, not one attribute per language: the file columns *Description* and *Beschreibung* both belong to the attribute *Description*.

On an Option list, **Translatable** gives each option a label per language. It is the one type where you can [turn it on or off later](/en/concepts/option-lists.html#labels-in-several-languages). For any other attribute, you would have to [replace the attribute](/en/concepts/attributes.html#change-attribute-type-or-translatable-settings-later).

### Required or not

**Make an attribute required only when a product must never go out without it**, for example because a system that receives your data refuses the product. A product variant can't be published while a required attribute is empty, so if everything is required, nothing goes out until everything is filled in.

For a value a product should have but can go out without, choose the [requirement level](/en/concepts/product-types.html#requirement-levels) **Recommended**. The product editor marks the field, and publishing is never blocked.

Set the level on the product type's page, or on **Common attributes** for a [common attribute](/en/concepts/common-attributes.html), where it applies to every product type. **Required** in the attribute's own window applies to [every product type that includes the attribute](/en/concepts/attributes.html#required-attributes).

## An example

A shop sells women's shirts, men's shirts, sneakers, sandals and televisions, in English and German. Its five categories become three product types, each made from the ready-made one of the same name:

| Product type | Covers | Splits into product variants by | Attributes of its own |
| --- | --- | --- | --- |
| *Tops & shirts* | Women's and men's shirts | Color, then size | Size, target gender, fabric, neckline, sleeve length type |
| *Shoes* | Sneakers and sandals | Color, then shoe size | Shoe size, target gender, footwear material |
| *TVs, monitors & projectors* | Televisions | Screen size, if the shop shows all sizes on one page; otherwise no product variants | Screen size, and an operating system attribute the shop adds itself |

Name and Description are translatable. Only the SKU is required.

## Next steps

1. Create the product types: from the [ready-made list](./first-steps.html#create-a-product-type-from-the-ready-made-list), or [from a blank one](/en/concepts/product-types.html#create-a-product-type-from-a-blank-one). If you create the SKU, article number, name and image attributes by hand, give them their [required roles](/en/concepts/attribute-roles.html#required-roles): without the role `system.basecode` on the article number, an import makes each new SKU a product of its own.
2. [Add one product by hand](./first-steps.html#add-your-first-product) and check that every value has its place.
3. [Import your products](/en/import/import-products.html).
