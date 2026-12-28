---
title: "Export only recent changes"
description: "Give a feed only the records that changed in the last hours or days, or only the products whose images changed."
sidebar:
  order: 3
---

**To export only recent changes, add a condition with Within the last to the feed's filter.** You can
keep [the records that are new or changed](#only-what-changed-recently), or
[the products whose images changed](#only-the-images-that-changed). How to open and build a filter is in
[Filter](/en/channels/setup-custom-product-feed.html#filter).

## Only what changed recently

**To export only the records that are new or changed, filter on a date with Within the last.** The condition keeps a record whose date lies in the last hours or days, counted back from the moment the channel runs. The feed stays current without anyone editing the date, so a receiving system can import a few changed products every hour instead of the whole catalog.

The condition is offered in the filter of every product feed and custom entity feed, and of a template channel, on these fields:

| Field | What the condition keeps |
| --- | --- |
| **Last updated** | Records changed within the period. What counts as a change is below, for [a product](#what-moves-a-products-last-updated) and for [a custom entity record](#what-moves-a-records-last-updated). |
| **Created** | Records created within the period. In a product feed, that is when the product was published for the first time, or for the first time since it was last unpublished. |
| A **Date** attribute of your own, such as a release date | Records whose date lies within the period, **or in the future**. In a product feed, a [translatable](/en/channels/setup-custom-product-feed.html#conditions-on-a-translatable-attribute) **Date** attribute makes the run fail. |

**Last updated** and **Created** belong to the whole product: the condition keeps every row of the product, even if only one product variant changed. A **Date** attribute that is set per product variant is checked for each product variant, so only the rows with a matching date are kept.

1. In the filter, choose **Add condition** and pick the field.
2. Choose the operator **Within the last**.
3. Enter a whole number and choose **hours** or **days**.

**A day is 24 hours, not a calendar day.** `7 days` in a channel that runs at 15:00 starts at 15:00 a week earlier. A **Date** attribute that holds a day without a time counts from 00:00 UTC on that day, so `30 days` keeps today and the 29 days before it, with today being the day in UTC. Use days for such an attribute: `6 hours` leaves out today's date in a run after 06:00 UTC.

**The condition works only in AND groups.** If its group, or any group around it, is set to OR, the row says so. Until you fix it, **Done** doesn't close the filter of a feed, and a template channel can't be saved. A group you add with **Add group** starts as OR.

### What moves a product's Last updated

A product feed contains published products, so the date is the published product's.

| What happened | Does it count? |
| --- | --- |
| The product, or one of its product variants, was published | Yes, unless there was nothing new to publish. |
| One of its product variants was unpublished | Yes. |
| The product was edited, and the change isn't published yet | No, not until it is published. |
| An import with any of the [publish settings](/en/import/data-sources.html#publish-settings) on read a row for the product | Only if the import changed the published product. |
| The file of an image was replaced, or its name or file name was changed | Yes, at once, without publishing the product again. |
| A custom entity record the product links to was deleted | Yes, at once, without publishing the product again. |
| A custom entity record the product links to got a new name or identifier | Yes, at once, without publishing the product again. The next publish of the product, by you or by an import, counts once more, even if nothing else changed. |
| Another product that the product links to got a new name or identifier | Yes, from the moment that other product is published again, without publishing this product. The next publish of this product counts once more, even if nothing else changed. If the other product wasn't published before, its new name counts only from the next publish of this product, by you or by an import. |
| Another product that the product links to was unpublished | Yes, at once, without publishing the product again. |
| An attribute the product had a value for was deleted | Yes, without publishing the product again. |
| A tag was added to the product or removed from it, also by merging or deleting the tag | Yes, at once, without publishing the product again. |
| A category, price list or tag was renamed | No. |

**An import of your whole catalog puts only the products it changes into the feed,** and, if it publishes them, once more those that link to a record or product with a new name or identifier. You can import all products every night with a publish setting on, and the feed stays small.

### What moves a record's Last updated

A custom entity record has no published version. Its **Last updated** moves when:

- a save or an import changes the record
- the file of an asset in it is replaced, or the asset's name or file name is changed
- a record it links to is deleted, or gets a new name or identifier
- a product it links to is unpublished, or is published again with a new name or identifier

### Use the feed for updates

**A product that is deleted or unpublished is missing from the feed, and nothing in the feed says so.** Check that the receiving system keeps products that a file doesn't contain. To have it remove products you no longer publish, also give it a feed of all products, for example once a day, and have it remove the products missing from that feed only.

**If the two feeds are in one channel, give the second one its own file name,** such as `changed-products.csv`: see [Feeds](/en/channels/setup-custom-product-feed.html#feeds). If they need different schedules, put them in separate channels.

### Choose the period

**The period has to cover the longest time between two runs of the channel plus the longest time between two fetches by the receiving system.** A channel that runs only from **Mon** to **Fri** has its longest gap over the weekend, even if it runs every hour on those days. To cover a failed run as well, add the longest time between two runs once more. If the channel publishes by **HTTP pull**, its **Dashboard** shows [when the feed was last fetched](/en/channels/manage-channels.html#when-a-feed-was-last-fetched).

| The channel runs | The feed is fetched | Shortest period | With one failed run covered |
| --- | --- | --- | --- |
| Every hour, every day of the week | Every hour | 2 hours | 3 hours |
| Every day | Every day | 2 days | 3 days |

A change is listed again in every run within the period, so a longer period is safe, but the receiving system gets the same changes more often.

**If the channel didn't run, or the feed wasn't fetched, for longer than the period,** set a longer period that covers the gap, save the channel and choose **Run now**. Set the period back once the receiving system has imported the feed.

## Only the images that changed

**To export only the products whose images changed recently, filter on the asset attribute's Last updated.** Some receiving systems download every image a feed lists, each time they import it, whether or not the file changed. With this condition, such a system downloads only the images of those products. A system that sends `If-None-Match` or `If-Modified-Since` when it requests an image already skips unchanged files, and doesn't need this.

The condition is offered in the filter of a product feed and of a template channel for products, not for custom entities.

1. In the filter, choose **Add condition** and pick your asset attribute, for example **Images**.
2. In the **Property** box next to it, or below it in a narrow window, choose **Last updated**. Until you do, the row says *This field can't be filtered. Choose another field.*
3. **Within the last** is already chosen. Beside it, enter a whole number and choose **hours** or **days**.

As with every **Within the last** condition, a day is 24 hours, and the condition [works only in AND groups](#only-what-changed-recently).

If you delete the asset attribute, its condition is ignored. A feed with no other condition then lists every product, so edit or remove the feed.

### What counts as a change

| What happened | Does it count? |
| --- | --- |
| An image was added to the product, taken off it or moved to another position | Yes, from the moment the product is published. How old the image file is makes no difference. |
| An image was deleted from the account | Yes. If an inbox with **Delete files** on deletes it during a sync, that counts at once on a published product, without publishing it again. In the cloud drive, you can't delete an image that a product uses: take it off the product and publish the product. |
| A product was published for the first time | Yes, for every asset attribute that holds images. |
| The file of an image was replaced | Yes, at once on a published product, without publishing it again. |
| The name or file name of an image was changed | Yes, at once on a published product, without publishing it again. |
| The settings of an [image variant](/en/assets/asset-variants.html) were changed | No. To send the new files, [send all images again](#send-all-images-again), but not right after the change: the stored images are cleared in the background, and until then a request can still [return the old image](/en/assets/asset-variants.html#change-an-image-variant). |
| Something else about the product changed, such as a price or a text | No. |

If the images of one product variant changed, the condition keeps every row of that product. The other conditions of your filter can still leave rows out.

### Set up two feeds

Use one feed for the product data of all products, and one for the changed images:

| Feed | Filter | Columns |
| --- | --- | --- |
| All products | None, or your usual filter | Everything except the images |
| Changed images | Your usual filter, and the asset attribute's **Last updated** within the period | The column that identifies the product, and the images |

[Choose the period](#choose-the-period) says how long it has to be.

**A product that starts to match your usual filter later isn't in the changed-images feed,** unless its images changed within the period too. With a filter on a season attribute, for example, a product joins the all-products feed when its season changes, but its images aren't sent until they change. To send them right away, [send all images again](#send-all-images-again).

**If your images are in more than one asset attribute, create a changed-images feed for each.** Two **Last updated** conditions in one feed keep only the products whose images changed in both attributes, because the condition doesn't work in an OR group.

**Give each changed-images feed its own file name,** such as `changed-images.csv`: see [Feeds](/en/channels/setup-custom-product-feed.html#feeds).

To move a receiving system over from one feed with everything, keep that feed as the all-products feed:

1. Check that the receiving system keeps its images when a feed has no image column, and when a product is missing from the changed-images feed.
2. Create the changed-images feed, run the channel, and have the receiving system import the feed on a schedule.
3. Let the receiving system import the all-products feed, still with all images, once more. An import from before November 18, 2026, isn't enough: heavendata records image changes only since November 17, 2026.
4. Remove the image column from the all-products feed. If **Add attributes the mapping doesn't use** is on under **Edit file settings**, turn it off and map the attributes you need, or the feed still contains the images.

### Send all images again

To have the receiving system import the images of every product once more, take the condition off the changed-images feed for one import:

1. Remove the **Last updated** condition from the feed's filter, save the channel and choose **Run now**.
2. Let the receiving system import the feed once.
3. Add the condition back, save the channel and choose **Run now** again. Until that run, the last file still lists all images.
