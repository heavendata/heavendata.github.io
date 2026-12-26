---
title: "Assets & media"
description: "How to find out that a file wasn't uploaded and why, how folders in the cloud drive are named and moved, and how images are made into the sizes your channels need."
sidebar:
  order: 0
  label: "Overview"
---

Assets are the files you keep in heavendata: images, PDFs and any other file. They
are assigned to products, [added to custom entity records](/en/concepts/custom-entities.html#add-files-to-a-record)
or kept in the cloud drive.

| Topic | What it covers |
|--|--|
| [Check your uploads](#check-your-uploads) | How to see that a file wasn't uploaded, why, and what to do next. |
| [Folders in the cloud drive](#folders-in-the-cloud-drive) | How folders are named, and what happens when a name is taken or a move is refused. |
| [Image variants](/en/assets/asset-variants.html) | How images are made into the sizes and file formats your channels need. |

## Check your uploads

**Show uploads**, the cloud icon in the page header, opens the **Uploads** list. The
list shows the files you upload to the cloud drive, on a product, on a custom entity
record or in the **Upload** step of an import. The icon is there only while the list
has a file in it.

| The icon shows | What it means |
|--|--|
| A number | So many files are still uploading. |
| An error mark | At least one file wasn't uploaded, and you haven't opened the list since. Other files may still be uploading. |
| Neither | Nothing is uploading. The list still has a file that wasn't uploaded, or one that has just finished. |

An uploaded file leaves the list after a few seconds. A file that wasn't uploaded
stays in it, also when you open another page, until you remove it with
**Remove from list** (×) or reload the page in your browser.

To upload a file that failed:

1. Select **Show uploads**. A file that wasn't uploaded has an error icon, and the line
   under its name says why and what to do, for example *Couldn't upload the file. Check
   your connection, then upload it again.*
2. Do what the line says.
3. Add the file again where you added it before: in the same cloud drive folder, asset
   field or import. The list has no button to send it again, and the failed file is
   no longer in the folder or field.

## Folders in the cloud drive

The cloud drive keeps the files you upload to it, at its top level or in folders
you create. Files you upload on a product or on a custom entity record aren't
listed there. Open it from the sidebar: **Catalog** > **Cloud drive**.

**A folder name is used once in each folder.** Two folders in the same folder, or
both at the top level of the cloud drive, can't have the same name. Case matters:
`Photos` and `photos` are two different names and can sit side by side. Files can
share a name.

| What you do | What happens when the name is taken |
|--|--|
| Create a folder with **New folder**, or rename one with **Rename** | The folder isn't created or renamed, and a message names the folder that already exists. Choose a different name. |
| Move a folder with **Move to folder** into a folder that already has a folder of that name | The whole move is refused and nothing is moved, including the other files and folders you selected. Rename one of the two folders and try again. |
| Upload with **Add folders** | Nothing is refused. Files go into the folder of that name that is already there, and a missing folder is created. |

**A folder can't be moved into itself or into a folder inside it.** In **Move to
folder**, the folders you are moving are grayed out, and you can't open them to
choose a folder inside. A move can still reach such a folder when someone else
moves folders at the same time: if you move one folder into a second while a
colleague moves the second into the first, the move made first goes through and the
other is refused. A refused move says why, and nothing is moved. Choose another
folder.

A move can also fail with *Couldn't move the assets. Try again, and contact support
if it fails again.* when it waits too long for another move that is still running.
Then nothing was moved; try again in a moment.
