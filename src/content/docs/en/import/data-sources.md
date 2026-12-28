---
title: "Data sources"
description: "Import files that arrive again and again — set up a data source, check it can reach the server, run all of it or part of it, and read what a run did."
reviewed: true
sidebar:
  order: 2
---

A data source imports the same kind of file again and again: it knows where the files
come from, which files to take, and how to map their columns. A source that fetches its
files runs on a schedule; an **FTP push** source runs when its files arrive. Set one up
under **Integrations → Data sources**. You can also start one yourself, or run it on a
file you upload — see [running a data source](#running-a-data-source).

Each file a data source imports is a **dataset**: one file and the mapping that
turns its columns into product data, so a source with a product file and a price file has
two datasets. The fields a mapping can fill are in
[Fields an import can set](/en/import/import-fields.html).

For a one-off file, use the product list's **Import** menu instead —
[Import or delete products from a file](/en/import/import-products.html).

## Connections

A data source's connection says how its files arrive:

| Connection | Direction | What it is for |
| --- | --- | --- |
| **SFTP pull** | We fetch | A file on an SFTP server, such as a supplier's |
| **HTTP pull** | We fetch | A file served over HTTP or HTTPS |
| **FTP push** | You send | You upload to the [heavendata FTP server](/en/import/ftp-pull.html#upload-files-for-a-data-source) and we import what arrives |

The controls a source offers depend on its connection:

| | SFTP pull | HTTP pull | FTP push |
| --- | --- | --- | --- |
| **Test connection** | Yes, once a host name and username are set | Yes, once a base URL is set | No |
| **Browse** | Yes, once a host name and username are saved | No — a URL has no folders to list | No |
| **Download file** | Yes, once a host name and username are saved | Yes | No |
| **Load fields** | Yes, once a host name and username are saved | Yes | No |
| **Run now**, **Run selected datasets** | Yes | Yes | No — there is nothing to fetch |
| **Upload and import** | Yes | Yes | **Yes** — besides **Run stored files** on a past run, the one way to run a push source on demand |

You can save an **SFTP pull** source before you know its server details. Until it has
a host name and a username, it is saved disabled: its schedule does not run it, and
**Run now** and **Run selected datasets** say what is missing instead of running.
A message says so when you choose **Create** on a new source:

> Data source created as disabled. Enter a host name and a username under Connection and
> format to enable this data source.

When you choose **Save** on an existing source, the message starts with
*Data source saved as disabled.*

**Enabled** stays locked, with a sentence beside it saying what is still missing, until
both are entered under **Connection and format**. Then tick **Enabled** and save.

### Setting up an FTP push source

Choose **FTP push** under **Connection and format**, enter a **Username** and a **Password**
under **FTP credentials**, and give each dataset the file name the uploaded file will have.
These are the data source's FTP credentials on the
[heavendata FTP server](/en/import/ftp-pull.html#upload-files-for-a-data-source). Some
usernames are refused — [choosing a username](/en/import/ftp-pull.html#choosing-a-username).

**Enable the source before anyone uploads to it.** A data source is created with
**Enabled** unchecked, and until it is first saved enabled, the server refuses its FTP
credentials. The password you entered while it was disabled is kept, so you need not type
it again in the save that enables it. Disabling the source later works differently: the
server still accepts uploads, but does not import them —
[when the data source is disabled](/en/import/ftp-pull.html#when-the-data-source-is-disabled).

**To change the username, save the source with Enabled checked.** If you save the new
username while the source is disabled, the server keeps the old one until the next save
with **Enabled** checked, and no other channel or data source can take the old one until then.

## Publish settings

Publish settings decide what an import makes visible in the published catalog. A data
source has three, under **Publish settings** in its editor, and each **product dataset**
imports with them — unless the dataset sets its own.

| Option | What it does |
| --- | --- |
| **Publish new products** | Publishes the products and product variants the import created. |
| **Apply changes to published products** | Updates product variants that are already published. Nothing new becomes visible. |
| **Publish modified products** | Publishes each product variant the import finds by a row's identifier attribute value, including one that was never published before. |

A row without a SKU publishes less: see
[what a row without a SKU publishes](/en/import/import-products.html#what-a-row-without-a-sku-publishes).

A product variant the import doesn't publish never stops the others from being published,
even when it lacks a required value.

The settings apply to product datasets only; a custom entity dataset has none.

### Giving a dataset its own settings

A data source with several files often needs them to publish differently. Take a
source with two product datasets:

| Dataset | What the file carries | Settings it needs |
| --- | --- | --- |
| `variants.csv` | New and changed products, ready to go live | **Publish new products** and **Publish modified products** |
| `prices.csv` | Price changes only — each price finds or creates its [price list](/en/concepts/price-lists.html) | **Apply changes to published products** only — a price change should reach what is live, but must not publish a product nobody has finished |

Set the data source's settings for the variant file, then give the price file its own:

1. In the data source's **Datasets**, edit the dataset with the pencil button.
2. On its **General** tab, under **Publish settings**, turn off **Use the data
   source's publish settings**. The three options start from the data source's values.
3. Set the three options for this dataset and close the window with the ✕ at its top right.
4. Choose **Save**, or **Create** for a new data source.

While **Use the data source's publish settings** is on, the three options are grayed out
and show the data source's current settings, saved or not. Turning it back on and saving
drops the dataset's own settings.

A dataset with settings of its own shows **Custom publish settings** on its card in
**Datasets**.

Actions on products not in the file — existing products that no row of the file
matches — follow the same split:

| Actions | Set under | Settings they use |
| --- | --- | --- |
| A dataset's own | the dataset's **Products not in the file** tab | the settings that dataset imports with |
| The data source's, on products that **no** file of its datasets matches | the data source's **Products not in any file** section | always the data source's, because those products belong to no dataset |

A run that leaves out a product file holds the data source's actions back —
[products not in any file](#products-not-in-any-file).

Each product dataset's log file names the settings it ran with —
[which publish settings a dataset used](#which-publish-settings-a-dataset-used).

## Connection settings

### Test connection

Under **Connection and format**, **Test connection** checks, from our servers,
that the server can be reached and that the credentials are accepted. The result appears
on the same line: **Connection works**, or the reason it did not.

The reason names the cause the way a failed run does: no server found at the host, a
connection that failed on a port, or a sign-in the server refused. An **HTTP pull** source
with no sign-in whose server answers that it needs one is told so, and pointed at its
authentication settings, where you can choose [a token sign-in](#signing-in-with-a-token).
The causes, and which end each points at, are in
[when a run can't reach a server](/en/troubleshooting/background-jobs.html#when-a-run-cant-reach-a-server).

It tests **what is on the screen**, not only what was saved — so you can change a host
name or a username and check the new value before saving it.

On an **SFTP pull** source, an empty password field means the saved password, as long as the
host name is the saved one. With a new host name, the test uses only the password you type —
see [a new host name needs the password again](#a-new-host-name-needs-the-password-again).

On an **HTTP pull** source that [signs in with a token](#signing-in-with-a-token), an empty
**Request body** field means the saved request body in the same way, as long as the host name in
**Authentication URL** is the saved one — see
[keeping or replacing the saved request body](#keeping-or-replacing-the-saved-request-body).

### The SFTP port

Leave **Port (optional)** empty and an **SFTP pull** source connects on port 22, the
SFTP default. Enter a port only when the server listens on a different one; the field
takes a whole number from 1 to 65535.

Port 21 belongs to FTP, and an FTP server cannot answer an SFTP request — so 21
usually means the supplier gave you FTP details. The field warns about 21, and about
989 and 990, the FTPS ports:

> SFTP servers usually listen on port 22 — 21 is the FTP port.

The warning still lets you save, because an SFTP server can listen on any port.

A data source cannot fetch over FTP. When a supplier offers only FTP:

- ask them for SFTP access instead;
- if they can publish the file at a web address, use an **HTTP pull** source;
- or have them upload the files to the [heavendata FTP server](/en/import/ftp-pull.html),
  with an **FTP push** source.

### Changing an SFTP password

To change the password of a saved **SFTP pull** source, type the new one and save. The field is
empty because a saved password is never shown. While one is saved, the line under the field says
*Leave empty to keep the saved password.*

To stop a source from running on its own, disable or delete it. Emptying the password field
doesn't do that: the saved password stays.

#### A new host name needs the password again

**A saved password is only sent to the host it was entered for.** After you change **Host name**,
type the password for the new host before you save. Until you do, the line under the password
field says:

> The saved password isn't used with a new host name, so enter the password for this host,
> or leave empty if it needs none.

If you save with the field empty, the saved password is deleted, and changing the host name back
later doesn't bring it back.

Changing the port, the base path or the username keeps the saved password.

### Signing in with a token

An **HTTP pull** source can fetch files from a server that asks for a token. Under
**Connection and format**, set **Authentication** to **Token from a JSON response** and fill in
all four fields:

| Field | What to enter |
| --- | --- |
| **Authentication URL** | The address that gives out the token, starting with `https://` or `http://` |
| **Request body** | The JSON that the server expects for a sign-in, usually with a username and password or a key in it |
| **JSON path to the token** | Where the token is in the server's JSON response, such as `access_token` or `data.token` |
| **URL parameter for the token** | The name of the URL parameter in which the server expects the token |

To fetch a file, heavendata sends the request body to the authentication URL in a POST request,
reads the token from the response, and adds it to the file's URL as that parameter. The token
is not sent in a header.

#### Keeping or replacing the saved request body

A saved request body is never shown, so the **Request body** field is empty when you open the
source again. While one is saved, the line under the field says *Leave empty to keep the saved
request body.* You can then change other settings and save without entering it again. To replace
it, type the whole new request body and save.

**A saved request body is kept only for the host it was entered for.** After you change the host
name in **Authentication URL**, you can't save the source until you enter the request body for
the new host. Until then, the line under the field says:

> The saved request body isn't used with a new host name in the authentication URL, so enter the
> request body for this host.

Changing only the path or the port of the authentication URL keeps the saved request body.

### If the server's certificate is not trusted

An **HTTP pull** source connects over HTTPS by verifying the server's certificate. If
that certificate is expired, self-signed, or issued for a different host name, the
connection fails.

Fix the certificate on the server where you can. Where that is not in your hands, the
source has an **Accept untrusted certificates** option, which connects
anyway:

> Connects even when the server's certificate is expired, self-signed, or does not
> match its host name.

Turn it on only for a server you already trust by other means, and treat it as
temporary: it disables the check that would tell you the connection had been
tampered with. On a source that [signs in with a token](#signing-in-with-a-token), it also
disables that check for the server in **Authentication URL**, which receives the request body.

The option is specific to HTTP sources. An SFTP server proves its identity by host key
rather than by certificate, so the setting does not apply to **SFTP pull**.

## Data format

**Data format**, under **Connection and format**, says how the source's files write dates,
numbers and several values in one cell: **Date format**, the decimal and thousands separators
for numbers and for prices, and **Value separator**. It applies to every
dataset of the source. These are the settings a one-off import offers on its
[Map columns](/en/import/import-products.html#2--map-columns) step, and they mean the same
thing here. The choices of [Date format](/en/import/import-products.html#date-format), and
how to write a custom pattern, are explained there.

Unlike that step, a data source does not set its separators from a file: set them to what
the source's files use.

**Value separator** also separates the URLs in a column of images or documents. The import
downloads the files into an **Assets** attribute, for products and custom entity records
alike — see [Columns that hold file URLs](/en/import/import-products.html#columns-that-hold-file-urls).

### A custom Date format needs a pattern

With **Date format** set to **Custom format** and **Pattern** left empty, the field
turns red and says:

> Enter a pattern.

**Save** is then refused:

> Couldn't save. Fix the fields marked in red and try again.

For a new source, **Create** is refused, and the message starts with *Couldn't create the
data source.*

Enter the pattern the files use — `dd.MM.yyyy` for dates such as `03.04.2026` — or choose
one of the other formats, then choose **Save** or **Create** again.

## Choosing the file for a dataset

Each dataset names the file it imports, relative to the source's base path. Three
controls sit beside that field.

All three read the file using the saved source's credentials, so on a new source they are
inactive, and the hint beside them says *Create the data source first.* Close the dataset's
window and choose **Create**, which takes you back to the list of data sources. Then open
the source and its dataset again. Which of the three you can use then depends on the
[connection](#connections): an **FTP push** source has none of them.

| Control | What it does |
| --- | --- |
| **Load fields** | Reads the file's column names, so you can map them without typing them |
| **Download file** | Saves the file the dataset points at, without running an import |
| **Browse** | Opens the source's folders so you can pick the file instead of typing its path |

### Browse

**Browse** opens *Choose a file* on the source's own server. Open a folder to go into
it, **Up** to go back, and select a file to choose it. A long folder loads in pages,
with **Show more files** at the end.

Picking a file writes its path **relative to the source's base path**. A file chosen
two folders down is stored as `pub/example/products.csv`, not as `products.csv` — the
folders are part of where the file is, so the import can find it again.

Browsing never leaves the source's base path, so it shows you exactly what an import of
this source could read.

### Download file

**Download file** fetches the file the dataset is configured for and saves it to your
computer. Nothing is imported and nothing is changed.

Use it to answer "what is actually on the server right now" — for example when an
import produced something you did not expect and you want to see the file the supplier
left, without running an import to find out.

### Load fields

**Load fields** reads the file and offers its column names for mapping, so setting up a
new dataset does not start with typing them by hand.

The column names come from the file itself, so the file has to have them where the
dataset's format settings say they are. When nothing usable is found, the result says:

> Couldn't read the fields. No column names were found — check that the file has a
> header row, then try again.

When the file cannot be read at all — it is not there, or it is not a format we can
read — the message says that instead:

> Couldn't read the fields. Check that the file is on the server, then try again.

Either way the mapping you have already done is left alone: loading fields replaces the
list of columns the file offers, not what you have mapped them to.

## Merging rows into one record

**Aggregate by field** merges the rows of a file that belong to one record, such as a file with
one row per image:

```csv
sku;name;image
LAMP-1;Desk lamp;https://img.example.com/lamp-1-front.jpg
LAMP-1;Desk lamp;https://img.example.com/lamp-1-side.jpg
LAMP-2;Floor lamp;https://img.example.com/lamp-2.jpg
```

Without merging, each row is imported on its own, and the image of the last `LAMP-1` row replaces
the image of the first. With **Aggregate by field** set to the SKU, the two rows are merged into
one record before the import, and `LAMP-1` gets both images. The name can hold only one value, so
[a second dataset](#two-datasets-for-one-file) imports it.

**Rows are merged only when they have the same value in the field**, with the same
capitalization: `LAMP-1` and `lamp-1` stay two records.

**A row with no value in the field is never merged with another row.** If you merge by the
[identifier attribute](/en/import/import-products.html#before-you-start-the-identifier-attribute),
such as the SKU, a row without a value for it isn't imported. Import
[rows without a SKU](/en/import/import-products.html#rows-without-a-sku) with a dataset that
doesn't merge rows.

### What to map in a dataset that merges rows

Map only the field you merge by and attributes that can hold several values. Import every other
attribute with a dataset that doesn't merge rows, the article number included. A merged record
holds the values of all its rows, each different value once:

| Attribute type | What the merged record writes | When some of its rows have an empty cell |
| --- | --- | --- |
| **Assets** | The files of all its rows, in the order of the file | The attribute stays as it was |
| **Option list**, **Country list** | The options or countries of all its rows | The values of the other rows are written |
| **Object reference** | The references of all its rows | The values of the other rows are written |

When the cells of all its rows are empty, the attribute is emptied.

For **Assets**, one URL that can't be downloaded also leaves the whole attribute as it was, with
the files of the other rows left out — see
[When a file can't be downloaded](/en/import/import-products.html#when-a-file-cant-be-downloaded).

Other attributes aren't imported correctly, even when only one row has a value:

- A text is stored in square brackets, such as `[Desk lamp]`.
- A number, a **Yes/no** value or an amount of money isn't imported.

### Two datasets for one file

Two datasets can read the same file. For the file above, create two product datasets, both with
the file name `lamps.csv`:

| Dataset | Aggregate by field | Mapping |
| --- | --- | --- |
| First | Empty | `sku` to the SKU, `name` to the name |
| Second | The SKU | `sku` to the SKU, `image` to your **Assets** attribute |

A run imports the datasets in the order the data source lists them: the first creates and updates
the products, the second adds the images to them. The second can't create the products itself,
because merged records don't use the dataset's **Default product type**.

The two always run together. **Run selected datasets** and **Upload and import** list the file once
for each dataset, but ticking it, or giving it a file, for one does the same for the other.

**Only the log file of the second dataset is kept.** Each dataset has its own step with its own counts,
but both log files have the same name, so the second replaces the first. When the step of the first
dataset counts skipped or refused records, the log file doesn't name them.

**Check the publish settings of the second dataset.** The products exist by the time it runs, so
**Publish new products** doesn't publish the images. Turn on **Apply changes to published
products** to add them to products that are already published — see
[Giving a dataset its own settings](#giving-a-dataset-its-own-settings).

### Setting the field

1. In the data source's **Datasets**, edit the dataset with the pencil button.
2. On the **Mapping** tab, map a column to the field you want to merge by, usually the identifier
   attribute.
3. On the **General** tab, under **Aggregation**, choose that field in **Aggregate by field**. In a
   custom entity dataset, enter the field's key instead, such as `data.code`.
4. Close the window with the ✕ at its top right, and choose **Save**, or **Create** for a new data
   source.

To stop merging rows, empty **Aggregate by field** and save.

**A field that no mapping fills is refused.** In a product dataset, the line under the field says:

> No mapping fills this field, so no rows would be merged: choose a field a mapping fills, or map
> a column to this one under Mapping.

In a custom entity dataset, it asks you to enter the key of a field a mapping fills. You can't
save the data source until a mapping fills the field or you empty **Aggregate by field**. The
heavendata API refuses such a dataset too, and names the field `aggregateByField`.

## Matching custom entity records

A dataset for a [custom entity](/en/concepts/custom-entities.html) updates the record that has the
same value as the row in the custom entity's
[identifier attribute](/en/concepts/custom-entities.html#general). When the file doesn't have that
value, choose another attribute in **Match by**, such as the number your supplier uses for the
record.

Only custom entity datasets have **Match by**. A product dataset finds products by their
[identifier attribute](/en/import/import-products.html#before-you-start-the-identifier-attribute),
such as the SKU, or by their [article number](/en/import/import-products.html#rows-without-a-sku).

### Setting Match by

1. In the data source's **Datasets**, edit the custom entity dataset with the pencil button.
2. On the **Mapping** tab, map a column to the attribute you want to match by. If the attribute is
   translatable, map the column to its field for the language of the file, such as
   **Title (de-DE)**.
3. On the **General** tab, choose the attribute in **Match by**. Attributes that link to other
   records aren't in the list.
4. If the attribute is translatable, choose the same language in **Language**, which appears beside
   **Match by**. If your account has only one language, it is filled in.
5. Close the window with the ✕ at its top right, and choose **Save**, or **Create** for a new data
   source.

**Choose an attribute whose value is different for every record.** If several records have the same
value, a row updates only one of them, and you can't choose which.

To match by no other attribute, choose the first option in the list. What it says depends on the
custom entity:

| First option | Shown when the custom entity | What a row does |
| --- | --- | --- |
| **Use the identifier attribute** | Has an identifier attribute | Updates the record with the same identifier |
| **No attribute** | Has no identifier attribute | Never updates an existing record |

A dataset with **Default operation** set to **Delete records in the file** doesn't use **Match by**.
It finds the records to delete by their identifier.

In the heavendata API, the setting is `matchBy`. It takes the attribute's key, such as
`data.color_code`, and for a translatable attribute also a dot and the language code, such as
`data.title.de-DE`.

### Which record a row updates

A text matches only when it is the same, with the same capitalization: `Summer` doesn't find
`summer`. For a translatable attribute, only the text in the chosen language is compared. The file
doesn't need the other languages, and the record keeps its texts in them.

With **Match by** set to an attribute other than the identifier attribute:

| The row's value for the attribute | What happens |
| --- | --- |
| Is the value of an existing record | The row updates that record. The file needs no column for the identifier attribute, but if you map one, its cell can't be empty. |
| Isn't the value of any record | With **Create new records and update existing ones**, the row creates a record, even if another record already has the row's identifier. It then needs a value for the label attribute, for the identifier attribute if there is one, and for every other **Required** attribute. With **Update existing records only**, the row changes nothing. It counts as skipped, or as an error if it lacks one of those values. |
| Is the same as in an earlier row | The later row is usually skipped. In a file with many rows, it can update the same record again. Keep one row for each record. |
| Is empty, or missing in the chosen language | The row isn't imported. |

For a row without a value, the log file names the attribute by its key:

> Couldn't import the record. This record has no value for "data.color_code", which Match by is set
> to. Add one in the file and import again.

**Such a row doesn't protect its record from the actions on the dataset's Records not in the file
tab.** If the dataset
[deletes the records that aren't in the file](/en/concepts/custom-entities.html#records-a-data-source-deletes),
it also deletes the record the row was meant for, unless the row has the record's identifier. If every
row of the file is refused this way and none has an identifier, the actions don't run.

### When Match by no longer works

When you open a dataset whose **Match by** can't work, the field to correct is marked in red, and the
line under it says why:

| Marked in red | The reason |
| --- | --- |
| **Match by** | The attribute was deleted, isn't an attribute of the custom entity, or links to other records |
| **Language** | No language is chosen for a translatable attribute, or the language isn't one of your account's |

You can't save the data source until you correct it. Until then, an import refuses every row that
would create or update a record, and the log file gives the reason for each. The actions for records
not in the file don't run either.

With **Default operation** set to **Delete records in the file**, the import doesn't use **Match by**. It
still deletes the records in the file, and the actions for records not in the file still run.

If the line under **Match by** says *Couldn't load the attributes.*, the setting itself isn't the
problem. Choose **Try again** under it.

The heavendata API saves a `matchBy` that can't work without an error, and the import then refuses the
rows.

## Running a data source

An **SFTP pull** or **HTTP pull** source runs on its schedule, and an **FTP push** source
when the last file it expects arrives on the
[heavendata FTP server](/en/import/ftp-pull.html#upload-files-for-a-data-source). You can
also start one yourself from the row menu (⋮) in **Integrations → Data sources**.

| Action | What runs |
| --- | --- |
| **Run now** | Every dataset the source has, fetching each file from the server |
| **Run selected datasets** | Only the datasets you tick, each fetched from the server |
| **Upload and import** | Only the datasets you give a file to, using the file you upload |

A disabled data source doesn't run on its schedule or when a file arrives by FTP push, but
you can still run it by hand — with the actions its connection offers, once it has the
details they need, or with **Run stored files** on a past run. You can use that to try a
new data source before you enable it — but it is not a trial run: it imports for real,
with the source's publish settings.

### Setting the schedule

An **SFTP pull** or **HTTP pull** source's schedule is under **Automatic runs** in its editor. An
**FTP push** source has no schedule fields there, because it runs when its files arrive.

**Frequency** is **Never (manual only)**, **Daily** or **Hourly**, and the editor shows only the
fields that apply to it:

| Field | Shown for | What it sets |
| --- | --- | --- |
| **Days** | **Daily**, **Hourly** | The days the source runs on, one checkbox for each day from **Mon** to **Sun**. |
| **Run at a set time** | **Daily**, **Hourly** | Whether you choose the time yourself. |
| **Hour** | **Daily** at a set time | The hour it runs at, from 0 to 23. Required. |
| **Minute** | **Daily** and **Hourly** at a set time | The minute it runs at, from 0 to 59. Required. An hourly source runs at this minute of every hour. |
| **Time zone** | **Daily** and **Hourly** at a set time | The time zone that the days and the time are in. For a new source it starts as your browser's. It does not change how dates in the files are read. |

With **Run at a set time** unchecked, heavendata picks the time: a daily source runs at the same
time each day, an hourly one at the same minute of each hour. Both the time and the days are in
UTC, so a daily run moves by an hour on your clock when daylight saving time starts or ends. Set
a time when the schedule has to follow your own time zone.

With no day checked, the editor says *Choose at least one day.* and the source cannot be saved.
To stop the schedule, choose **Never (manual only)** or clear **Enabled**.

The **Schedule** column of the data sources list sums the schedule up:

| The source runs | What the column shows |
| --- | --- |
| Daily at 06:00, every day | `Daily (06:00)` |
| Daily at 06:00, on some days | `Every Mon, Wed, Fri (06:00)` |
| Hourly at minute 15, every day | `Hourly (minute 15)` |
| Hourly at minute 15, Monday to Friday | `Hourly on Mon–Fri (minute 15)` |
| No set time | The same without the parentheses: `Daily`, `Every Mon, Wed, Fri`, `Hourly on Mon–Fri` |
| **Never (manual only)**, or **FTP push** | Nothing |

### When its runs keep failing

**heavendata disables a data source whose runs have all failed for 7 days**, also one that has never worked. It takes at
least two failed runs, 7 days apart. To let it run on its own again, fix the cause and turn **Enabled** back on, which
gives the data source a fresh 7 days. More is in
[When a channel or data source is disabled](/en/troubleshooting/failure-notifications.html#when-a-channel-or-data-source-is-disabled).

[Failure notifications](/en/troubleshooting/failure-notifications.html) tell the users you choose by email when the
data source starts failing and when it is disabled.

### Unchanged files

A run the data source starts on its own — on its schedule, or for files uploaded by FTP
push — does not import an **unchanged file**: a file identical, byte for byte, to the one its
dataset last imported. The run imports the other files. When every file is unchanged, the
run imports nothing and ends **Skipped**.

Only the content is compared, not the time the file was written. A file that is written
again every hour with the same content is unchanged; a file with a new date inside it has
changed.

An unchanged file is still imported when one of these is true:

| Reason | What happens |
| --- | --- |
| You start the run yourself, with **Run now**, **Run selected datasets**, **Upload and import** or **Run stored files**, or an API client starts it through the heavendata API | The run imports every file it is given |
| The data source's settings have changed since that import — any setting, including a dataset's mapping, actions or publish settings | The next run imports every file once. Saving without a change does not count, and neither does changing only a password |
| The result can depend on the day of the import — for example, the mapping has a **Text template** or **JavaScript** node that works with dates, or the custom **Date format** has no year | Every run imports the file |
| The file was last imported more than 30 days ago | The next run imports it |
| The last run that imported the file failed, or its dataset has never imported a file | The next run imports it |
| **Import unchanged files** is on | [Every run imports every file](#importing-unchanged-files-on-every-run) |

An import that completed counts as the file's last import even when some of its records
were refused, or when a file behind one of its URLs
[couldn't be downloaded](/en/import/import-products.html#when-a-file-cant-be-downloaded).
To try those records again without a new file, use
[**Run stored files**](#running-a-past-import-again).

#### What stays as it is

Until the file is imported again:

- a value you changed by hand keeps your change, even if the file has another value;
- a product you deleted by hand stays deleted, even if the file lists it;
- an image the supplier replaced behind the same URL is not picked up, because the run doesn't
  look at the [URLs in the file](/en/import/import-products.html#columns-that-hold-file-urls);
- the dataset's own actions for **Products not in the file** do not run.

#### Importing unchanged files on every run

Turn on **Import unchanged files** under **Automatic runs** in the data source's editor, and
save. From then on, the runs the source starts on its own import every file, too.

The setting is off by default and not recommended: every run takes longer, and your other
imports wait for it, because only one import into an account runs at a time. Use it only
where the file has to overwrite changes made by hand on every run, or where a supplier
replaces images behind the same URLs.

### Products not in any file

The data source's actions for **Products not in any file** need the products of every
product file. A run holds them back when it

- left out a product file because it was [unchanged](#unchanged-files);
- was started for only some of the product datasets;
- imported a product file with rows that couldn't be read.

The products in those files and rows would otherwise count as in no file, and could be
unpublished or deleted by mistake. The actions wait for a run that imports every product file
with all its rows read. The file of a custom entity dataset does not hold them back.

If one file lists all your products, set the actions on that dataset's **Products not in the
file** tab instead. They then run when that file is imported with all its rows
read, even if the run left out another file because it was unchanged.

### Deleting and unpublishing products

Two settings of a data source can delete products, and the second can unpublish them instead:

| Setting | What happens |
| --- | --- |
| A dataset's **Default operation**, set to **Delete products in the file** | Deletes the products and product variants whose identifiers the file lists |
| The actions for **Products not in the file** or **Products not in any file** | Deletes or unpublishes the published product variants that no row matches. A row without a SKU [can keep several](#which-product-variants-a-row-without-a-sku-keeps). A product variant that isn't published is left alone |

The two are separate settings. A dataset that has both deletes the products its file lists and also
runs its actions on the products the file doesn't list.

**Deleting can't be undone,** and it can remove more than the product variants themselves. When
the last product variant of a level is deleted, such as the last size of the color green, the
level is deleted too. When a product's last product variant is deleted, so is the product. See
[what is deleted](/en/import/import-products.html#delete-products).

Unpublishing keeps the product variants, their levels and the product in heavendata, with their own
data. **But it removes them from every field that refers to them,** on products and on records of a
[custom entity](/en/concepts/custom-entities.html), just as deleting does.
[Publishing them again](/en/products/publish-product-variants.html) doesn't bring those references
back.

**A product or product variant that a published product or a custom entity record uses in a
required field is kept.** The log file lists it as skipped and, where it can, says whether products or
records use it. The others are still deleted or unpublished. Where to look depends on the setting:

| Kept by | Log file | Counted in a step |
| --- | --- | --- |
| **Delete products in the file** | The dataset's | Yes, as skipped in the dataset's step |
| The actions for **Products not in the file** | The dataset's | No |
| The actions for **Products not in any file** | The run's own, `run.log.json` | No |

Products that the same setting deletes or unpublishes in the run don't count: if only they use it,
it is deleted or unpublished too, whatever the order of the rows in the file. Across the two
settings the order matters, because a dataset deletes the products in its file first. A product in
the file that is used only by a product *not* in the file is kept, even if the actions then delete
or unpublish that other product. To delete it, import the file again yourself: a scheduled run leaves
out an [unchanged file](#unchanged-files).

For the records of a custom entity, see
[records a data source deletes](/en/concepts/custom-entities.html#records-a-data-source-deletes).

### Which product variants a row without a SKU keeps

A row keeps a product variant when the actions for **Products not in the file** and **Products not in
any file** leave it alone, whether they delete, unpublish or update. A row with a SKU keeps the
product variant that has the SKU. A
[row without a SKU](/en/import/import-products.html#rows-without-a-sku) finds its product by the
article number and can keep several. Which ones depends on the dataset's **Default operation**. For a
product split by color, then size:

| **Default operation** | What the row names | What it keeps |
| --- | --- | --- |
| **Update existing products only** | The product, with or without a color or a size | The whole product: all its product variants |
| **Create new products and update existing ones** | Only the product, only a size, or only a color the product doesn't have | The whole product |
| **Create new products and update existing ones** | One of the product's colors | That color in all its sizes |
| **Create new products and update existing ones** | A color and a size | That one product variant |

**If several products have the same article number, the row keeps product variants of only one of
them.** The actions treat the other products as not in the file. To keep product variants of each
product, use rows with the SKUs of those product variants.

**A more specific row for the same product narrows what is kept.** If one row names the
whole product and other rows name some of its colors or product variants, the actions leave alone only
what those other rows keep.
Likewise, a row for red in M narrows a row for red to red in M. With **Update existing products
only**, a color or a size doesn't make a row more specific; only a SKU does.

For example, a shirt with the article number `LINEN` is published in red in M and L, and in blue in M.
A row has a SKU only where the table says so:

| Rows for the shirt in the file | **Create new products and update existing ones** keeps | **Update existing products only** keeps |
| --- | --- | --- |
| `LINEN` | Red M, red L, blue M | Red M, red L, blue M |
| `LINEN` with the color red | Red M, red L | Red M, red L, blue M |
| `LINEN`, and a row with the SKU of red M | Red M | Red M |
| `LINEN` with the color red, and a row with the SKU of blue M | Red M, red L, blue M | **Blue M only** |

**Don't mix rows with and without a SKU for one product.** To keep all of it, use one row with its
article number and no SKU, color or size. In that row, fill in every mapped column that holds a
value the whole product shares, such as the name: [an empty cell clears the value](/en/import/import-products.html#rows-without-a-sku).
To keep only some of its product variants, use one row with the SKU of each.

For **Products not in any file**, the rows of all the files that create or update products count
together, each by its own dataset's **Default operation**. A row with a SKU in one file also narrows
what a row without a SKU in another file keeps.

### Archived products

An import doesn't see [archived products](/en/products/archive-products.html): no row matches
one, and the actions for **Products not in the file** and **Products not in any file** leave
them alone. A row for an archived product or product variant can create it a second time; see
[Imports and archived products](/en/products/archive-products.html#imports-and-archived-products).

### Running only some datasets

**Run selected datasets** lists the source's datasets so you can choose which to
import:

> Choose the datasets to import. The others are not imported.

The run imports only the datasets you tick. Datasets that read the same file are
[ticked together](#two-datasets-for-one-file). The others are left out of it, with no error
and no step of their own. Use it when one supplier file is late, or when a
single file needs re-importing and the others are fine.

Leaving out a product dataset holds back the data source's actions for
[products not in any file](#products-not-in-any-file).

### Running files you have to hand

**Upload and import** runs **your** file through **the source's existing mapping**:

> Choose a file for each dataset you want to import. The others are not imported.

Give a file to one dataset or to several; datasets you leave empty are not part of the
run. Datasets that read the same file [get it together](#two-datasets-for-one-file). This is the way to correct a supplier file yourself — fix it locally, upload it,
and it is imported with the same mapping and options as a scheduled run, without
waiting for the supplier to send a new one.

To import a file with a mapping you set up just for it, without a data source, use the product
list's **Import** menu instead — [Import or delete products from a file](/en/import/import-products.html).

**Your file keeps its own name.** If you upload `preisliste-kw38.csv` for a dataset
configured as `artikel.csv`, the run history names both — the dataset, so you can see
which mapping it went through, and your file, so you can see what was actually
imported.

### Running a past import again

Open a past run and it offers **Run stored files**, which imports **the files that run
read** rather than fetching anything.
[Background jobs](/en/troubleshooting/background-jobs.html) covers finding a run.

This is for the case where the **mapping** was wrong, not the file. The new run uses
the files the old one read, together with the source's configuration **as it is now** —
so you fix the mapping, run it again, and the same input goes through the corrected
setup, even if the supplier has replaced the file since.

It is also how to import an [unchanged file](#unchanged-files) anyway. A run keeps its
unchanged files too: open the run that says the file was not imported, and choose **Run
stored files**.

The new run stores its own copy of those files, so it can itself be run again.

A run with no stored files shows this message where **Run stored files** would be:

> No files are stored for this import. Start a new run of the data source instead.

A run keeps its files for a while and not for ever, so an old run will eventually reach
this state —
[how long runs are kept](/en/troubleshooting/background-jobs.html#how-long-runs-are-kept).

## Reading what a run did

**Every dataset in the run gets its own step**: a panel under **Steps** in the run's details.
That step is where you find out what happened to its file. A run also leaves steps of its
own — a final status, and any error it hit — so a run of one dataset can still show more
than one step.

A dataset's step names its file. When that file was read, the step also carries the
dataset's counts, its own log file, and a copy of the file itself. Datasets that read the same
file [keep only one log file](#two-datasets-for-one-file). A step for a dataset
whose file could not be fetched says why, and what to change — see
[when a file could not be fetched](#when-a-file-could-not-be-fetched). One for a dataset
the run never reached says only that.

| The step says | What it means |
| --- | --- |
| *imported*, with counts of records created, updated, deleted and skipped — `products.csv: imported — 57 records created, 1,180 updated, and 3 skipped` | The file was read, and the counts say what became of its records. A count of none is left out. The step's log file names each skipped record |
| *imported — the file has no rows* | The file was read, but had no records in it |
| *imported — no records created, updated, deleted, or skipped — see the log file* | The file had rows, but none of them became a record, so nothing from it went in. The step's log file says why |
| The counts, and a count of records with values that couldn't be read | Some values in the file were not accepted. Read the step's log file before assuming the rest of those records went in — it names each one and what was wrong with it |
| *imported*, with the counts, then how many records couldn't be imported — `products.csv: imported — 57 records created; 3 couldn't be imported — see the log file` | Part of the file went in, as counted; the records that couldn't be imported were not written. The step's log file lists them |
| *couldn't be imported — its 20 records couldn't be imported — see the log file* | Every record in the file was refused, so nothing from it went in. The step's log file lists them |
| Couldn't be imported — a value for an attribute is already in use by another product | The run stopped at this dataset: the attribute, named by its code, holds unique values, and another product already has the one quoted. Records already imported are kept. Change the value in the file or in the other product, and import again |
| *not imported — the file hasn't changed since it was imported on* a date and time — `products.csv: not imported — the file hasn't changed since it was imported on 1 November 2026 at 06:00 UTC` | The file is [unchanged](#unchanged-files), so the run left it out. The date and time are those of the run that last imported it |
| Not imported, naming an earlier file | The run stopped at that earlier dataset, so this one never ran |

A step of the run's own that begins *Actions for products not in any file: not run* names the
files that [held the data source's actions back](#products-not-in-any-file), and why: a file
hasn't changed, so it wasn't imported, or some of its rows couldn't be read.

A run from before these counts existed reads differently: `products.csv: 1,180 records
imported` counts every row the file had, skipped ones too, and
`products.csv: 3 of 20 records couldn't be imported` says only how many were refused.

A run that stops part-way still has a step for every dataset **in it**, so you
can see where it stopped rather than finding the history simply ending.

A step for a file you uploaded names both the dataset and your file — for example
`artikel.csv (uploaded as preisliste-kw38.csv)` — so you can tell which mapping ran and
which file went through it.

### Which publish settings a dataset used

The log file of every product dataset the run imports says which
[publish settings](#publish-settings) it ran with, right after the *Importing dataset*
line and the *Type:* line under it:

```text
Info Publish settings configured on the data source — Publish new products: on; Apply changes to published products: on; Publish modified products: off
```

| The line says | When |
| --- | --- |
| **configured on the data source** | The dataset used the data source's settings |
| **configured on the dataset** | The dataset used settings of its own |
| **chosen for this import** | A manual import, which takes the options you pick while importing |

### When a file could not be fetched

A dataset whose file could not be fetched stops the run, and its step says why. The step
opens with *Couldn't import* and the file name, and ends with what to do next — for most
causes, what to check, then to run the data source again. What its message calls the
source's *connection settings* are under **Connection and format**. For example:

> Couldn't import stock.csv. The connection to sftp.example.com on port 22 failed — check
> that the host, port, and protocol in this data source's connection settings match the
> server, then run the data source again.

| The step goes on to say | What to change |
| --- | --- |
| No server was found at ‹host› | The host |
| The connection to ‹host› on port ‹port› failed | The host, port, and protocol, so that they match the server. With no port set, the step names the protocol's default port instead — *on the default SFTP port*, for example |
| The server at ‹host› refused the username and password | The username and password of an **SFTP pull** source |
| The server at ‹host› didn't accept this data source's sign-in | The [authentication settings](#signing-in-with-a-token) of an **HTTP pull** source |
| It isn't on the data source | The dataset's file name, and the source's **base path** (SFTP) or **base URL** (HTTP) |
| No host name is set, or no username is set | The missing one, on an **SFTP pull** source |
| This data source has no connection to fetch files from | The base URL of an **HTTP pull** source, written in full with `https://` or `http://` — or give the dataset's file name as a whole web address |
| An unexpected error stopped the connection to ‹host› | Nothing yet — run the data source again. If the import fails again, contact support, and quote the **Reference** the step gives |
| The download failed, or the data source reported an error | Nothing yet — read the step's log file first: its error entry quotes what the connection or the server reported |
| An error on our side stopped it | Nothing — contact support, and quote the reference the step gives |

What each case means, and when the fix is at the server's end rather than in the settings,
is in
[when a run can't reach a server](/en/troubleshooting/background-jobs.html#when-a-run-cant-reach-a-server).

### The files a run kept

Every run stores the files it fetched or was given, the unchanged ones it did not import
included — which is what makes running it again possible, and what to download when you need
the data an import actually worked from. A run that stops part-way has not fetched the files
of the datasets it never reached. The files hang off the run's steps:
[downloading what a step read](/en/troubleshooting/background-jobs.html#downloading-what-a-step-read-or-created).
