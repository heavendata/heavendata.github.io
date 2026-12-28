---
title: "Image variants"
reviewed: true
sidebar:
  order: 1
---
An image variant is an image made from an asset, with the dimensions, file format and background you set. A channel links to it by its key. It is made when an image is first requested under its key, and the result is reused for later requests.

To create an image variant, go to **Settings** > **Assets** > **Image variants** and select **New image variant**. Enter a **Name** and a [**Key**](#the-key-in-the-asset-url), then fill in the [image variant settings](#image-variant-settings).

**Export**, in the **More actions** menu (⋯) of the same page, writes all, the filtered or the selected image variants to an Excel or a CSV file. The same data is available as a feed: see [Export settings and prices](/en/channels/settings-and-prices.html#image-variants).

## Supported file types

Only these files have image variants: JPEG, PNG, GIF, TIFF, WebP, AVIF, JPEG XL, BMP and PSD images, PDFs, and Illustrator (`.ai`) files. A PDF or Illustrator file is rendered to an image from its first page. Any other file, such as an SVG, HEIC or EPS file, has no image variant. The images can come from asset attributes or from the cloud drive.

## The key in the asset URL

You specify which image variant to use by providing the key as part of the asset URL: the public URL of an asset is made of your account, the key and the asset ID. The URL does not change when you change the settings of an image variant. Open an asset in the cloud drive and select **Details** > **URLs** to see its URL for each image variant. With `original` or `default` in place of the key, the URL gives the uploaded file itself.

A file name can follow the asset ID, and heavendata ignores it. A receiving system may need a file name of a certain pattern, so your channel can end the URL in any file name. In a template, you set it with [`asset.url`](/en/channels/templates/assets.html#asseturl).

A key can contain only the letters a to z and A to Z, digits and the characters `_`, `-` and `.`, and no two image variants can have the same key. If you enter any other character, such as a percent sign (%) or `ö`, the app says so under **Key**, and nothing is saved.

Don't change the key of an image variant, or delete it, while a channel uses it. The stored images under the old key are removed in the background, and once that is done, every URL that holds the old key stops returning an image.

## When a file is replaced

You can ask [Claude](/en/ai-clients/connect-claude.html#replace-a-file) or [ChatGPT](/en/ai-clients/connect-chatgpt.html#replace-a-file) to replace a file in the cloud drive. The asset ID stays the same, so the URLs you already use still lead to the file:

- **The URL of the file itself** gives the new file, even if it is of another file type. For example, a URL that ends in `logo.jpg` gives a PNG after a PNG has replaced the JPEG.
- **The URLs of its image variants** give images made from the new file. If the new file type has no image variants, such as SVG, these URLs stop returning an image until you replace the file with one of a [supported type](#supported-file-types).

The URLs already in use don't show a receiving system that the file is a new one. In a template, [`asset.updated`](/en/channels/templates/assets.html#assetupdated) gives a date that moves when the file is replaced.

## Image variant settings

|Field|Description |
|--|-- |
|Width, height|Output size. Leave both empty if you don't want to resize the image. If you fill in only one, the image is scaled to that size and keeps its proportions, and nothing is cut. An image that is smaller than the size in both width and height keeps its own size. A PDF or Illustrator file is always rendered at the size you set.
|Resize mode| Defines if width x height should be filled (**Cover**, but the image might be cropped) or if it should fit within these dimensions (**Contain**, and in most cases, one side will be smaller than defined). Both keep the proportions of the image. When **Cover** crops the image, the cut falls around the center of the image unless you choose a crop position. With **Cover**, an image that is smaller than the size in only one direction is scaled up to fill it. New image variants use **Contain**.
|Crop position| Which part of the image to keep when **Cover** cuts it: **Top left**, **Top**, **Top right**, **Left**, **Center**, **Right**, **Bottom left**, **Bottom** or **Bottom right**. **Center** is the default. The field appears only while the resize mode is **Cover**; **Contain** never cuts an image, so it ignores the crop position. It only matters when you fill in both width and height. See [Crop position](#crop-position).
|File format|Output file format: **PNG** (the default), **JPEG** or **GIF**. JPEG has no transparent areas, so choose PNG or GIF if your images need them.

### Crop position

**Cover** scales the image until it fills the width x height box, then cuts off what sticks out. The image is either taller or wider than the box in proportion, so the cut falls on one pair of edges only: the top and bottom, or the left and right. The crop position decides which part is kept on that pair. On the other pair there is nothing to cut, so the image stays centered. An image with exactly the proportions of the box isn't cut, and every crop position gives the same result.

Two kinds of asset are never cut, so the crop position leaves them as they are. An image smaller than the box in both width and height is kept at its own size. A PDF or Illustrator file is rendered large enough to fill the box, and the whole page is kept.

|Crop position|Image taller than the box: top and bottom are cut|Image wider than the box: left and right are cut|
|--|--|--|
|Top left|Keeps the top|Keeps the left
|Top|Keeps the top|Centered
|Top right|Keeps the top|Keeps the right
|Left|Centered|Keeps the left
|Center|Centered|Centered
|Right|Centered|Keeps the right
|Bottom left|Keeps the bottom|Keeps the left
|Bottom|Keeps the bottom|Centered
|Bottom right|Keeps the bottom|Keeps the right

"Keeps the top" means the image is aligned to the top edge of the box and the excess is cut from the bottom. The same goes for the other edges.

Choose a corner when your images come in both shapes and the subject sits in the same place in each. For a square image variant fed with portrait product shots and landscape lifestyle shots that both show the subject at the top left, **Top left** keeps the top of every portrait image and the left of every landscape image.

### Transformations
Transformations change the look of the image after it is resized and converted to the file format. They run in the order they are listed.

|Transformation|Description |
|--|-- |
|Remove background color| It's typically used to remove white backgrounds if you need an image with transparent backgrounds. Choose the **Color to replace** (white by default) and a **Tolerance**. Only the background that touches the edge of the image is removed, so the same color inside the object stays. Choose PNG or GIF as the file format, because JPEG cannot be transparent. If the result is poor, adjust the **Tolerance**, or remove the background in another tool and upload that file.
|Add background color| Adds a background color to images with transparent background.
|Transform color space| Converts the image to **SRGB**, **CMYK** or **Gray**. For CMYK, choose JPEG as the file format, because PNG and GIF images cannot be CMYK.
|Optimize file size| Makes the file smaller, so that it loads faster. An image that is still larger than 2 MB after it is resized and converted is not optimized.

## Change an image variant

Changing the settings of an image variant changes the images served under its key, including images that were already made. Saving clears the stored images in the background, and each image is made again with the new settings on its next request. Clearing takes longer the more assets your account has, so for a while some requests may still return the old image. A shop or marketplace that has already copied an image keeps its copy.

To try a change first, create a second image variant with a new key and the settings you want to compare. Then look at a few of your images under that key: select them in the cloud drive and download them as that image variant from the actions menu. Only when the result looks right, change the settings of the image variant your channels use, or switch your channels to the new key.
