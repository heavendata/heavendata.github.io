---
title: "Assets & media"
description: "How to find a file that wasn't uploaded and upload it again, how folders in the cloud drive are named and moved, and how images are made into the sizes your channels need."
sidebar:
  order: 0
  label: "Overview"
---

Assets are the files you keep in heavendata: images, PDFs and any other file. They
are assigned to products, [added to custom entity records](/en/concepts/custom-entities.html#add-files-to-a-record)
or kept in the cloud drive.

| Topic | What it covers |
|--|--|
| [Check your uploads](#check-your-uploads) | How to see that an upload failed, and how to upload the file again. |
| [Folders in the cloud drive](#folders-in-the-cloud-drive) | How folders are named, and what happens when a name is taken or a move is refused. |
| [Image variants](/en/assets/asset-variants.html) | How images are made into the sizes and file formats your channels need. |

## Check your uploads

**Show uploads**, the cloud icon in the page header, opens the **Uploads** list. It
shows the files you upload to the cloud drive, on a product or a custom entity record, or
in the **Upload** step of an import. It doesn't show files you give a data source with
**Upload and import**. The icon is there only while the list has a file in it.

| The icon shows | What it means |
|--|--|
| A number | That many files are still uploading. |
| An error mark | At least one upload has failed since you last opened the list. Other files may still be uploading. |
| Only the cloud | Nothing is uploading, but the list still has a file in it. |

A file that was uploaded or canceled leaves the list after a few seconds. A failed file
stays, so you can still find it later; to take it off, choose **Remove from list** (×).
Reloading the page in your browser empties the list and stops the files still uploading.

A failed file isn't added to the cloud drive folder, or to the field of the **Assets**
attribute. If an empty file is left there anyway, a message asks you to delete it. Do that
before you add the file again.

To upload a failed file again:

1. Select **Show uploads**. A failed file has an error icon, and the line under its name
   says what to do, or which files are accepted. For example: *Couldn't upload the file.
   Check your connection, then upload it again.*
2. Do what the line says. To upload the file again, add it where you added it before; the
   list has no button to send it again. If the file was in a folder you uploaded to the
   cloud drive with **Add folders**, open the folder it belongs in and add only that file
   there. In the **Upload** step of an import, first choose **Remove file** (×) in the step
   itself.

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
