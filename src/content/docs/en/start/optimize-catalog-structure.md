---
title: "Optimize catalog structure"
reviewed: false
sidebar:
  order: 3
---
Different types of products need different attributes to describe them. That's why the heavendata platform is fully customizable. In this article, you'll learn about the basic building blocks to configure your product catalog to match your customers' product requirements perfectly.

<iframe width="560" height="315" src="https://www.youtube.com/embed/rzyqCF62f7o" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Define a product type and its attributes

Attributes are the data fields of your products. A product type says which attributes one kind of product has: televisions need a "display size", shoes don't. You define both on the product type's page.

1. In the sidebar, open **Settings → Product types** and choose **New product type**, then **Blank product type**, or a [ready-made product type](./ready-made-product-types.html), which brings its attributes with it.
2. Give it a **Name**, such as "TV".
3. Under **Attribute sections**, add each attribute the product type needs with **New attribute** in the section it belongs to, or choose **New section** first. To include an attribute your account already has, choose a requirement level on its row, such as **Optional**.
4. Choose **Create**. The product type is created with its new attributes and sections.

A minimal list of attributes could be:

* name (text)
* description (text)
* gtin (text)
* article_number (text)

The article [Product types](../concepts/product-types.html) describes the page in full, [Attributes & sections](../concepts/attributes.html) what an attribute is, and [Product variants](../concepts/product-variants.html) how a product type splits products into product variants.

A selling price can be kept in a [money attribute](../concepts/money-attributes.html) or as a price in a [price list](../concepts/price-lists.html) — see which fits when in [Money attributes and prices](../concepts/money-attributes.html#money-attributes-and-prices).

### Common attributes

Attributes every product has, such as a name or an SKU, are best set up once as common attributes, which every product type includes.

1. In the sidebar, open **Settings → Common attributes**.
2. Choose a requirement level on each attribute all your products share, or create it there with **New attribute**.
3. Choose **Save**.

See [Common attributes](../concepts/common-attributes.html).

## Done
After creating at least one product type with its attributes, you're ready to add or import your products.