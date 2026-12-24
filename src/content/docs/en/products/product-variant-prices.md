---
title: "Edit a product variant's prices"
description: "See, add, change and delete the prices of a product variant in the product editor: what Valid today and Valid on mean, how to create a price list by naming it, and what to do when a change is refused."
sidebar:
  order: 3
---

The **Prices** section of the product editor shows every price of a product variant, one row per price, and you edit them right in the table. Each price belongs to one [price list](/en/concepts/price-lists.html) and can have a sale price and dates it is valid from and until. A product without product variants has its prices on the product itself.

heavendata doesn't pick the price a shop charges. A [channel](/en/channels.html) gets every price, and what it does with them is decided there.

## Find the prices

1. Open the product from the [product list](/en/products/product-list.html).
2. If the product has product variants, select the **Levels** bar at the top of the product editor and choose the product variant. For a size below a color, select the arrow beside the color first.
3. Scroll to **Prices**, the last section of the page.

| The product | Where its prices are |
| --- | --- |
| Has no product variants | On the product itself |
| Has product variants | On each product variant. The levels above them, such as the whole product or a color split by size, have no **Prices** section |

When you add the first product variant to a product that has prices, the prices move to that product variant. Product variants you add after it start without prices.

A product may also keep a selling price in a money attribute. That is an ordinary attribute in one of the product editor's other sections; see [Money attributes and prices](/en/concepts/money-attributes.html#money-attributes-and-prices).

## What each row shows

In a narrow window, scroll the table sideways to see the dates.

| Column | What it holds |
| --- | --- |
| **Price list** | The price list's name, currency and, if it has one, type, such as `Retail DE · EUR · retail`. Required |
| *(no header)* | When the price is valid, compared with today: **Valid today**, **Starts** with a date, or **Ended** with a date |
| **Price** | The amount, in the price list's currency. Required |
| **Sale price** | Optional. The amount the price is sold for instead. It has no dates of its own: **Valid from** and **Valid until** apply to both amounts |
| **Valid from** | The first day the price is valid. Empty, it reads **No start** |
| **Valid until** | The last day the price is valid, that day included. Empty, it reads **No end** |

**Valid today** says only that today is within the price's dates. A price with neither date is valid every day, and several prices can be valid today.

**An export carries each date you set here as the start of that day, in UTC.** In a product feed as JSON, a **Valid until** of April 8 reads `2026-04-08T00:00:00+00:00`, although the price is valid until the end of that day. A template or a shop that compares the time as well must count the whole last day. The keys are in [Record keys](/en/reference/record-keys.html#prices).

## Search and sort

- **Search price lists** shows only the prices whose price list has the text in its name.
- **Valid on** shows only the prices valid on the day you choose, in the past or the future. While it reads **Any day**, prices show whatever their dates.
- **A column header** sorts by that column: once for ascending, again for descending, and a third time for the starting order, which is by price list name and then by **Valid from**. In the starting order, a price you just added stands last until you open the product variant again.

The count beside the section's title then says how many prices show, such as *3 of 12 prices shown*. The × button at the end of the search row, **Show all prices**, clears the search and the day.

## Before you edit

- **You need the permission Edit products.** The prices of an archived product can be read but not changed.
- **There is no Save button.** Each change is saved when you leave its cell.
- **Your channels get a change when you publish it,** as with every other change in the product editor.

:::caution[An import with prices replaces all prices of a product variant]
That includes the prices you added or changed here. An import that brings no prices for the product variant leaves them as they are.
:::

## Add a price

1. Select **Add price** at the end of the section. A new row opens with its **Price list** cell ready to fill in.
2. Choose the price list, or type a new name to [create one](#create-a-price-list-by-naming-it).
3. Enter the **Price**.
4. Optionally, set **Sale price**, **Valid from** and **Valid until**.

The row is saved once it has a price list and a price. If you leave the row with only one of the two, it isn't saved, and the empty cell says *Choose a price list.* or *Enter a price.*

**To replace a price on a set date,** give the current price a **Valid until**, and add a second price in the same price list that starts the day after.

## Change or delete a price

- **To change a value,** select its cell, enter the new value, and press Enter or select another cell. Press Escape instead to keep the old value.
- **To delete a price,** select **Delete price**, the trash button at the end of its row. The price is deleted at once, without a question.

## Create a price list by naming it

A price can name a price list that doesn't exist yet, for example one for a single customer.

1. In the **Price list** cell, type the new name.
2. Choose **Create price list "‹name›"**, the last item of the list.
3. Choose its **Currency**.
4. Enter the **Price**. The price list is created when the row is saved.

Until then the cell says **New price list**. The price list is created for your whole account, so every product can use it. You don't need the permission **Manage price lists** for this.

The new price list has a name and a currency, but no type and no external IDs. Add those under [**Settings → Price lists**](/en/concepts/price-lists.html#create-or-edit-a-price-list), and read first [how an import finds a price list](/en/concepts/price-lists.html#how-an-import-finds-a-price-list) if an import is to use it. **Settings → Price lists** needs the permission **Manage price lists**.

**Create price list** is offered only for a name no price list has yet, whatever its currency. To create a second price list with the same name in another currency, use **Settings → Price lists**.

## When a change is not saved

What you entered stays in its cell, and a line under it or under the row says why.

| Message | What to do |
| --- | --- |
| *Couldn't save this change. These prices were changed after you opened them. Reload prices to see what changed, then make your change again.* | An import, another person or another browser tab changed this product variant's prices meanwhile. Select **Reload prices** |
| *Couldn't save this change. The connection was lost. Reload prices to see what was saved, then make your change again if it's missing.* | Select **Reload prices** and check first: the change may have been saved |
| *Couldn't save this change. This price list no longer exists. Choose another price list.* | The price list was deleted. Choose another one |
| *Enter a date on or after ‹date›.* · *Enter a date on or before ‹date›.* | The price would end before it starts. Change one of the two dates; both can be the same day |
| *Choose a currency.* | The new price list has no currency yet. Select the cell, choose the new price list's name again, and then choose its **Currency** |

**Reload prices** shows the prices as they are stored now. It discards every price change of this product variant that isn't saved, and keeps your other changes on the page.

## Two prices of one price list on the same day

When two prices in the same price list are valid on the same day, each of the two rows says so, for example:

*Another price in "Retail DE" is also valid from 11/20/2026 to 11/23/2026. Exports send both prices to your channels.*

This is a warning, and both prices are saved. If you meant one price to follow the other, change the dates so that the first ends the day before the second starts.

## Related articles

- [Price lists](/en/concepts/price-lists.html): what a price list has, and how imports find and create them
- [Money attributes](/en/concepts/money-attributes.html): the other way to keep a selling price
- [Record keys](/en/reference/record-keys.html#prices): what an exported price carries
- [Export settings and prices](/en/channels/settings-and-prices.html#product-variant-prices): a file with one row for each price
