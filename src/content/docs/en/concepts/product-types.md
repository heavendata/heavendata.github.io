---
title: "Product types"
description: "What a product type is, how to create one from a ready-made product type or from a blank one, and how to create, change, move and delete its attributes and sections on its page."
sidebar:
  order: 3
---

A product type describes what data is stored for one kind of product and how it is organized: which attributes a product of that kind has, and which variant configurations it can be split into product variants by. Every product has exactly one product type. You create one either from a [ready-made product type](#create-a-product-type-from-a-ready-made-one), which brings its attributes with it, or from a [blank one](#create-a-product-type-from-a-blank-one), where you create attributes and sections on the page as you go and include those you already have.

## Why product types

Most catalogs hold different kinds of products, and many attributes make no sense for some of them. A retailer who sells shoes and televisions needs *Shoe size* for the shoes and *Screen size* and *Operating system* for the televisions. Without product types every shoe would have an operating system. With a product type *Shoes* that includes *Shoe size* and a product type *Televisions* that includes *Screen size* and *Operating system*, each product shows only what describes it.

## Create a product type from a ready-made one

heavendata offers 149 ready-made product types in 18 groups, each with the attributes and variant configurations its kind of product needs. The full list is on [Ready-made product types](/en/start/ready-made-product-types.html). Creating one creates its attributes and sections in your account and reuses the ones you already have.

### Find it

If you want product names and descriptions in several languages, [set up your languages](#whether-name-and-description-are-translatable) before you create the first one.

1. In the sidebar, open **Settings → Product types** and choose **New product type**.
2. The **New product type** page shows **Blank product type** first, then the ready-made product types as cards in their groups. Each card shows the name, how many attributes and variant configurations it brings, and the kinds of product it covers, such as *T-shirts, blouses, shirts, polo shirts*.
3. Type into **Search product types** to filter. The search matches a product type's name, its group, and every kind of product it covers. A card that matches only by a covered product shows which one, as *Covers "Sneakers"*. One search often finds several cards: `sneaker` finds *Shoes* (*Covers "Sneakers"*) and *Socks & hosiery* (*Covers "Sneaker Socks"*). While a search is typed, *Blank product type* is hidden and the count beside the title shows how many cards match.
4. Select the card. The product type's page opens with everything the ready-made product type brings, and nothing is created yet. To choose another card instead, choose **Cancel**.

If nothing matches, the page says *No product types match "‹your search›"* and offers **Clear search**.

<!-- Screenshot: the New product type page with `sneaker` typed, showing Shoes with Covers "Sneakers" and Socks & hosiery with Covers "Sneaker Socks". -->

### Choose its attributes

The page that opens is the page every product type has ([Change a product type](#change-a-product-type)), for a product type not yet created: it has **Create** and **Cancel** at the bottom and no **Delete product type**. **Name** and **Key** are filled in, **Attribute sections** shows every attribute the product type brings, included, among all the sections of your account, and **Variant configurations** shows its variant configurations. Change any of it before you create the product type: rename it, leave out an attribute, add one of your own, or change a variant configuration.

| What you see | What it means |
| --- | --- |
| **New** on a section or attribute | Your account does not have it yet. **Create** creates it. |
| An included attribute without **New** | Your account already has this attribute. It is reused as it is, not created again, and shown under the section of yours that holds it, whatever that section is called. Set it to **Not included** to leave it out, unless it is a [common attribute](./common-attributes.html), which every product type includes. |
| **Not included** on an attribute without **New** | An attribute of yours that the ready-made product type does not bring. Choose another [requirement level](#requirement-levels) to include it. |
| *Your account already has every attribute this product type needs. Create adds only the product type.* | Nothing new is created; **Create** adds the product type alone. |

**To keep a New attribute out of your account, delete it from the page** with the trash icon on its row. Setting it to **Not included** leaves it out of this product type only: **Create** still creates it. Two things to know when you delete:

- **An attribute a variant configuration splits by**, such as *Color* in *Color, then size*, can't be deleted or set to **Not included**. Change that [variant configuration](#variant-configurations) first.
- **A New section stays when you delete all of its attributes**, and **Create** creates it empty. To keep it out too, choose ⋯ **More actions → Delete section** on it.

Reuse works by the attribute's [role](./attribute-roles.html#a-ready-made-product-type-assigns-the-required-roles), not its name: an attribute an earlier ready-made product type created is reused even after you renamed it, while an attribute you built by hand is reused only if it holds the role. One that has the same name but not the role is not recognized, and the ready-made product type creates its own beside it.

<!-- Screenshot: the page of Wine, not yet created, in an account that already has General products: the Food & beverages section and its attributes marked New, the lines above the sections, and Bottle size with its line. -->

#### Use an attribute type of your own

A ready-made product type creates most of its attributes as **Text**, many with values to pick from. An attribute's type can't be changed once it is created. To have an [Option list](./option-lists.html), or an **HTML formatted text** for the description, swap the attribute on the page before you choose **Create**.

These steps are for an attribute marked **New**. One without **New** is already in your account, and deleting it would delete its values on every product: [replace it](./attributes.html#change-attribute-type-or-translatable-settings-later) instead.

1. If a variant configuration splits by the attribute (*Color, then size* splits by *Color*), delete every variant configuration that does.
2. Delete the attribute with the trash icon on its row.
3. Add your own attribute with **New attribute** and the type you want. If it is a description, give it the [role](./attribute-roles.html#other-roles) `product.description`: later ready-made product types then reuse it.
4. If you deleted a variant configuration, [set up a new one](./product-variants.html#set-up-a-variant-configuration) that splits by your attribute. It starts with every other attribute under **Whole product**, so drag the SKU, and any other attribute whose value differs between product variants, to its level.

**An Option list you create for a *Color* or a *Fabric* is not reused by later ready-made product types.** Each of them that has a *Color* or *Fabric* brings its own again, marked **New**. Repeat these steps there, but in step 3 choose a [requirement level](#requirement-levels) on your Option list instead of adding another.

**In a section that holds a [common attribute](./common-attributes.html), attributes can't be added or deleted on this page,** so steps 2 and 3 don't work in that section. Swap the attributes you want to change before you make an attribute in the same section common. On a ready-made product type you create after that, do step 1, then set its *Color* to **Not included** and choose a requirement level on your own, and go on with step 4. **Create** still creates that *Color* in your account, so later ready-made product types reuse it: there it is included and not marked **New**. Set it to **Not included** there too.

### Create it

Choose **Create**. The new attributes and sections are created, then the product type, and the message *Product type "Tops & shirts" created* confirms it. The **Product types** list opens with the new product type in it.

**Cancel** returns to the **New product type** page without creating anything. Once you have changed something, it first asks *Discard "Tops & shirts"?*, with **Discard product type** and **Keep editing**. Leaving the page any other way after a change, by the sidebar, the browser's back button or **Show pages above** (the icon before the page's title, which lists **Settings**, **Product types** and **New product type**), asks *Create "Tops & shirts"?* instead: **Create** creates the product type and goes on, **Discard** leaves without creating it, and **Cancel** stays on the page.

What **Create** creates:

| | What happens |
| --- | --- |
| Attributes | Each attribute marked **New** that is still on the page is created. Every attribute the ready-made product type brings is included as **Optional**, except these: the SKU is **Required** if it gets the role `system.identifier`; an attribute of yours that it reuses is **Required** if **Required** is turned on for it; a [common attribute](./common-attributes.html) keeps the level set on **Common attributes**. |
| Sections | Each section marked **New** that is still on the page is created, named after the ready-made section. Where a section of yours has exactly that name, the new attributes go into yours instead. |
| Roles | SKU, Article number, Name and Images get the [required roles](./attribute-roles.html#a-ready-made-product-type-assigns-the-required-roles), unless an attribute of yours already holds the role. |
| The product type | Created with the name, key, included attributes and variant configurations the page shows. Its key, such as `tops-and-shirts`, is in English whatever language the name is in ([A product type's key](#a-product-types-key)). |

**Create** is refused, and nothing is created, when an attribute a variant configuration splits by cannot split products; the message names the attribute ([which attributes can](./product-variants.html#which-attributes-can-split-a-product)).

### Create the same one twice

Creating a ready-made product type your account already has creates a second product type, with the same name unless you change it. Every attribute the first one created is reused, so only an attribute you deleted from the page the first time is marked **New**, and it is created now unless you delete it again. The second gets the key `tops-and-shirts-2`, the next `tops-and-shirts-3`. Change the **Name** before you choose **Create** so you can tell the two apart.

### Which language a ready-made product type is created in

The ready-made product types exist in English and German. The app shows and creates them in German when your account's languages include German and not English, and in English in every other case, including an account with both. The rule applies to the product type's name, its sections, its attributes and their values. Attribute codes and the product type's key are English in every account, so an import mapping works the same way in a German account. The app's own text on these pages stays English.

### Whether Name and Description are translatable

It depends on your account's [languages](./languages.html) when you create the product type:

| Your account has | Name and Description are created |
| --- | --- |
| A default language, or exactly one language | **Translatable**: they hold one value per language. A file with a single *Name* column [still imports](./languages.html#values-without-a-language-in-an-import). |
| No language, or several and none is the default | Not translatable: they hold one value for all languages. |

Every other attribute a ready-made product type creates holds one value for all languages.

**Set up your languages before you create your first ready-made product type,** because **Translatable** can't be changed once the attribute is created. Add them under **Settings → Languages**, and if there are several, turn on **Default language** for one. To decide it yourself, select Name or Description on the product type's page while it is still marked **New**, and turn **Translatable** on or off on the **General** tab.

**A Name or Description your account already has is reused as it is,** also after you add languages. The ones that [Standard setup](/en/start/setup-options.html#standard-setup) created in a new account are not translatable, and neither are those a ready-made product type created before December 20, 2026, unless **Translatable** was turned on by hand. To have them translatable, make sure your account has a default language, or only one language, and then [replace the attribute](./attributes.html#change-attribute-type-or-translatable-settings-later) with a translatable one that holds the same role.

## Create a product type from a blank one

**Blank product type**, the first card on the **New product type** page, opens the product type's page titled *Unnamed product type*, with every section of your account and none of its attributes included except the [common attributes](./common-attributes.html). You create the attributes it needs on the same page.

1. In the sidebar, open **Settings → Product types** and choose **New product type**, then **Blank product type**.
2. Give it a **Name**. The **Key** fills in from it as you type ([how the key is formed](#a-product-types-key)).
3. For each attribute your account already has and this product type needs, choose a [requirement level](#requirement-levels) on its row, such as **Optional**.
4. For each attribute your account does not have yet, choose **New attribute** in the section it belongs to, or choose **New section** first ([Create an attribute or a section](#create-an-attribute-or-a-section)).
5. Choose **Create**. The product type is created together with its new attributes and sections.

## A product type's key

The **Key** identifies a product type outside the app: a data source's import can name the product type of a new product by it ([which fields an import can set](/en/channels/setup-custom-product-feed.html#which-fields-an-import-can-set)), a channel can export it as [Product type key](/en/reference/record-keys.html#product-keys), and the heavendata API finds a product type by it. How a new product type gets its key depends on how you create it:

- **From a blank one,** the key follows the name as you type, until you change the key yourself. It is lowercase and keeps the letters a to z and digits; each run of other characters between them, such as spaces, `&` or `ö`, becomes one `_`: *Fishing rods* gets `fishing_rods`.
- **From a ready-made one,** the key comes with it, such as `tops-and-shirts`, and stays the same when you change the name.
- **With Duplicate** in a row's ⋮ menu on the **Product types** list, the key starts empty. Enter one, or change the name: the key then follows the name as for a blank one.

If another product type already has that key, the filled-in key gets a number: `fishing_rods-2`, then `fishing_rods-3`. The app adds no number to a key you enter yourself and does not tell you when it is taken. Make sure no other product type has it: an import that names a shared key uses only one of the two, and it does not tell upper from lower case, so `Shoes` and `shoes` are the same key to it. The API does tell them apart, and it refuses to look up a key that two product types share.

A key can't contain a percent sign (%). If you enter one, the app says so under **Key**, and nothing is saved.

Renaming a saved product type does not change its key. If you change the key itself, change it wherever it is used too: a data source's import that still names the old key skips the new products it would have created with it, an API call with the old key finds nothing, and channels export the new key.

## Change a product type

Open **Settings → Product types** and select the product type. It opens on the same page a new product type is created on, with **Save**, **Cancel** and **Delete product type** at the bottom. On a product type not yet created everything works the same, except that **Create** takes the place of **Save** and there is nothing to delete yet.

### General

| Form field | What it is |
| --- | --- |
| Name | The product type's name as the app shows it. |
| Key | What identifies the product type in imports, exports and the API ([A product type's key](#a-product-types-key)). |

### Attribute sections

**Attribute sections** lists every section of your account with all its attributes, whether this product type includes them or not. Here you choose which attributes the product type includes, and create, change, move and delete the attributes and sections themselves.

**Attributes and sections belong to your account, not to one product type.** A change to one reaches every product type that includes it, and deleting an attribute deletes its values on every product. Of what you set here, only the requirement levels and the order of the sections belong to this product type alone. To take an attribute out of this product type only, set it to **Not included**.

Each section's title says how many of its attributes the product type includes, such as *4 of 5 included* or *None of 5 included*. To see less, turn on **Show only sections with included attributes** above the sections. Each attribute is a row, as [A section's attributes](./attributes.html#a-sections-attributes) describes it, with its requirement level.

#### Requirement levels

The requirement level on an attribute's row says whether this product type includes the attribute, and how strongly it asks for a value.

| Requirement level | What it means |
| --- | --- |
| **Required** | Included. A product variant can't be published while the attribute has no value. |
| **Recommended** | Included. A value is asked for, but a missing one never blocks publishing. |
| **Optional** | Included. No value is asked for. |
| **Not included** | The product type does not have the attribute. The product editor does not show it on products of this type. |

The product editor [marks **Required** and **Recommended** fields](/en/products.html#which-fields-the-product-editor-marks). For a translatable attribute, the [requirement level of each language](./languages.html#requirement-levels) counts too.

To set a whole section at once, choose ⋯ **More actions → Set requirement level for all** on the section. An attribute that can't take the level you choose keeps its own.

Some rows offer fewer levels, and the line under the row or under the section's title says why:

| The attribute | Levels you can choose here |
| --- | --- |
| Marked **Common** | None. A [common attribute](./common-attributes.html) is in every product type, at the level set on **Common attributes**. |
| One that a [variant configuration](#variant-configurations) of this product type splits by | **Required**, **Recommended** and **Optional**. To leave it out, change the variant configuration first. |
| One it splits by that also has **Required** turned on in its own window | None. It is always **Required**. |
| With **Required** turned on in the attribute's own window | **Required** and **Not included**. **Required** on the attribute applies to every product type that includes it. |

#### Create an attribute or a section

- **An attribute:** in the section it belongs to, choose **New attribute** and its type, fill in the window and choose **Done**. The attribute is added at the end of the section, marked **New** and included as **Optional**, or as **Required** if you turned on **Required** in the window.
- **A copy of an attribute:** on its row, choose ⋯ **More actions → Duplicate**.
- **A section:** choose **New section** above the sections, enter its **Name** and choose **Done**. It is added after the last section on the page.

#### Change, move or delete

| To | Do this |
| --- | --- |
| Change an attribute | Select its name or ✎ **Edit attribute**, make the change and choose **Done**. |
| Rename a section | Choose ✎ **Rename section** on the section. |
| Move an attribute | Drag its row by the handle, within the section or into another one. Or choose ⋯ **More actions**, then **Move up** or **Move down** to move it one place, or **Move to section**, which asks for the **Section** and the **Position** in it: **At the start**, after an attribute you choose, or **At the end**, which is already chosen. The attribute keeps its values, and its new place applies in every product type that includes it. |
| Move a section | Drag it by its handle. Or choose ⋯ **More actions**, then **Move up** or **Move down** to move it one place, or **Move after** to move it any distance: in its list, choose the section it should follow, or **Move to top** to put it first. A section with no included attribute does not keep its new place after **Save**. |
| Delete an attribute | Choose ⋯ **More actions → Delete** on its row. While a variant configuration splits by it, the delete is refused: change the variant configuration first. |
| Delete a section and all its attributes | Choose ⋯ **More actions → Delete section** on the section. While a variant configuration splits by one of its attributes, the delete is refused: change the variant configuration first. |

A section that holds a common attribute can't be changed here, and neither can its attributes: it has no **New attribute** and its rows have no ✎ or ⋯. You can still set the level of its other attributes and move the section. Attributes from other sections can't be moved into it either. Make those changes on [Common attributes](./common-attributes.html).

### Variant configurations

A product type's variant configurations are listed under **Variant configurations**, each with the attributes that split it, level by level. **New variant configuration** adds one, and **Allow products without product variants** lets products of this type also be created without them. See [Product variants](./product-variants.html).

### What Save saves

Apart from **Delete product type**, nothing you do on the page is saved until you choose **Save**, which saves everything on it or, if something is refused, nothing. **Cancel** drops every change. Until then, each attribute and section shows what **Save** will do to it:

| Mark | What **Save** does |
| --- | --- |
| **New** | Creates it, also when it is **Not included**. |
| **Changed** | Changes it, in every product type that includes it. |
| **Will be deleted** | Deletes it. It stays on the page, struck through, and **Undo delete** brings it back. |

While anything is marked **Will be deleted**, **Save** first asks, for example, *Save and delete 1 attribute and 1 section?* and lists each one with the number of product types it is removed from. **Save and delete** saves the page and deletes them, with their values on every product. This can't be undone.

If **Save** is refused, your changes stay on the page, and a message at the top says why and links to the attribute or section it concerns. If somebody else changed the product type, or a section that you changed too, while you had the page open, the message offers two ways on instead of a link:

- **Reload page** shows the other person's changes and drops yours.
- **Save anyway** saves your page over theirs, after asking you to confirm. An attribute they added to a section you overwrite is deleted from it and from every product type. **Save anyway** goes away once you change the page again; choose **Save** then. On a product type not yet created, **Save anyway** is called **Create anyway**.

Unlike a normal delete, **Save anyway** does not delete the values of the attributes it deletes from an overwritten section, whether somebody else added them or you deleted them. Each product keeps them until it is next saved, by hand, by an import or by a bulk edit. To get them back, do both of these before the products are saved: create an attribute with the same code and type, and include it in every product type that had it.

### Delete a product type

Choose **Delete product type** at the bottom of its page and confirm with **Delete record**. The product type is deleted at once, without **Save**, and this can't be undone. Its attributes and sections stay in your account.

A product type that products still use can't be deleted. Change those products to another product type first. Archived products count too: unarchive them to change their product type.

## Related articles

- [Ready-made product types](/en/start/ready-made-product-types.html) — the 149 product types you can create from
- [Attribute roles](./attribute-roles.html) — which roles a ready-made product type assigns
- [Common attributes](./common-attributes.html) — attributes every product has
- [Attributes & sections](./attributes.html) — what an attribute and a section are, and where else you can change them
- [Product variants](./product-variants.html) — variant configurations
- [Optimize catalog structure](/en/start/optimize-catalog-structure.html) — attributes and product types in a growing catalog
