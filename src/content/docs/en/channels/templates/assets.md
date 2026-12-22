---
title: "Assets in a template"
description: "Output an image, PDF or file from an asset attribute — its public URL, an image variant, and the dates that move when its file is replaced or it is renamed."
sidebar:
  label: "Assets"
---

An asset attribute holds a **list** of assets, even when there is only one file, and an asset becomes a URL through **`asset.url`**. This page covers the attribute itself, `asset.url`, `asset.updated` for cache-busting, and `asset.metadata_updated` for a renamed asset.

## The asset attribute

Loop over it rather than indexing into it unless the attribute is required — `[0]` on an absent attribute stops the run (see [reading errors](/en/channels/templates/testing.html#reading-errors)).

```plaintext frame="none"
{{ for a in record.my_images }}
  <image>{{ a | asset.url }}</image>
{{ end }}
```

Each asset carries:

| Property | Description |
| --- | --- |
| `id` | The internal asset id |
| `filename` | The asset's current file name |
| `mime_type` | Content type of the file, for example `image/png` |
| `name` | The asset's name, which is not its file name |
| `description` | The asset's description |
| `updated` | The date of the asset's file, which moves when the file is replaced. Empty when no date is recorded — [`asset.updated`](#assetupdated) gives a date for every asset |
| `metadata_updated` | The date of the asset's name and file name. It does not always mean a rename, and can be empty — [`asset.metadata_updated`](#assetmetadata_updated) says which date it is, and gives one for every asset |
| `stored` | `true` when the asset's file is stored, otherwise `false` |

## `asset.url`

The full public URL of an asset.

```plaintext frame="none"
{{ for a in record.my_images }}
  {{ a | asset.url }}
  {{ a | asset.url 'original' }}
  {{ a | asset.url 'shop-thumb' }}
  {{ a | asset.url 'shop-thumb' 'thumb.png' }}
  {{ a | asset.url 'shop-thumb' 'thumb.png' true }}
{{ end }}
```

:::caution[Only `'original'` keeps the file extension]
With no image variant, `asset.url` gives the **`default`** image variant, not the uploaded original. Every image variant other than `'original'` may be stored in a different format, so its URL is built without an extension — `picture.png` becomes `…/picture`. If the system consuming your feed requires an image URL ending in `.png` or `.jpg`, either pass `'original'` or set the *filename* argument yourself.
:::

| Argument | Description |
| --- | --- |
| *variant* | An [image variant](/en/assets/asset-variants.html) key, or `'original'`; omit for `default`. |
| *filename* | Force a file name in the URL instead of the stored one. |
| *sanitize* | `true` replaces characters that are not safe in a file name with underscores. |

## `asset.updated`

The date of the asset's file. **Replacing the file moves the date** to that upload, on every product and custom entity record that uses the asset — published products included, without publishing them again. Renaming an asset that is already on the product or record does not move it; that is [`asset.metadata_updated`](#assetmetadata_updated). Until the file is replaced, it is a date set when the asset was added to the product or record, which can be later than the file's last change. Writing the asset again through the heavendata API or an import can set it anew. Assets with no recorded date — everything from before that field was introduced — return **27 September 2022**.

Takes an optional *variant*: with one, you get the later of the asset's own date and that image variant's last settings change — for an asset with no recorded date, that settings change alone — which is what you want for cache-busting an image variant URL.

```plaintext frame="none"
{{ for a in record.my_images }}
  {{ a | asset.updated }}
  {{ a | asset.updated 'shop-thumb' }}
  {{ a | asset.updated | date.to_string '%F' }}
{{ end }}
```

`date.to_string` is a Scriban built-in — see the [function reference](/en/channels/templates/functions.html#scriban-built-ins).

## `asset.metadata_updated`

The date of the asset's name and file name, which moves with every rename — so a receiving system can tell it has to read the asset's name again, not only its file. Takes no image variant.

```plaintext frame="none"
{{ for a in record.my_images }}
  <image id="{{ a.id }}" name="{{ a.name | export.xmlize }}" file-changed="{{ a | asset.updated | date.to_string '%FT%TZ' }}" name-changed="{{ a | asset.metadata_updated | date.to_string '%FT%TZ' }}">{{ a | asset.url 'original' }}</image>
{{ end }}
```

When an asset on a product or custom entity record is renamed, the date moves to that rename. Until then, it depends on whether the asset was added with a date, which `a.metadata_updated` shows:

| `a.metadata_updated` | Usually an asset that was | `asset.metadata_updated` returns | When the file is replaced |
| --- | --- | --- | --- |
| Has a date | Added from the cloud drive, by an inbox rule or through the heavendata API, or uploaded on a custom entity record | The date the asset itself was last changed before it was added, which can be earlier than `asset.updated` | The date stays |
| Empty | Uploaded on a product, downloaded from a URL by an import, or added before 4 November 2026 | The same date as `asset.updated`, including that function's fallback date | The date moves with `asset.updated` |

**The date alone does not prove a rename.** Writing the asset again through the heavendata API or an import can change it too. To catch every rename, store the date you last read for each asset, by its `id`, and read the name again whenever the date is different, not only when it is later. Output the time as well, as above: with the day alone, a rename on the same day goes unnoticed. The name you read again may be unchanged.

The members `a.updated` and `a.metadata_updated` have no fallback, and `date.to_string` doesn't take them — it stops the run. To output a date only when one is recorded, test the member and format the function's result:

```plaintext frame="none"
{{ for a in record.my_images }}
  {{ if a.metadata_updated }}{{ a | asset.metadata_updated | date.to_string '%FT%TZ' }}{{ end }}
{{ end }}
```

A JSON channel writes the same two dates on each asset as `updated` and `metadataUpdated`, `null` when none is recorded.

## What to read next

- [The data in a template](/en/channels/templates/data.html) — `record`, `variants`, and plain attributes
- [Template function reference](/en/channels/templates/functions.html) — everything callable
- [Testing and debugging templates](/en/channels/templates/testing.html)
