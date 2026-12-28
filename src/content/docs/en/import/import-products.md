---
title: "Import or delete products from a file"
description: "Create or update products from a CSV, Excel or XML file, or delete the products a file lists, from the product list's Import menu — step by step, with what each option changes."
sidebar:
  order: 1
---

To import products from a file, open the [product list](/en/products/product-list.html) and select **Import** → **Products** in its header. To delete the products a file lists, select **Import** → **Products to delete** instead — see [Delete products](#delete-products). Both walk one file through a few steps, end on a **Review** step that says what the job will do, and then run in the background.

Use these for a one-off file. For a file that arrives again and again — from a supplier, or every night — set up a [data source](/en/import/data-sources.html), which keeps its mapping and runs on a schedule; a supplier can upload the files to the [heavendata FTP server](/en/import/ftp-pull.html). To run a file through a data source's existing mapping instead, use **Upload and import** on the data source — see [running files you have to hand](/en/import/data-sources.html#running-files-you-have-to-hand).

| You want to | Select | Steps | The button that starts it |
| --- | --- | --- | --- |
| Create products, or change products you already have | **Import** → **Products** | **Upload** · **Map columns** · **Import options** · **Review** | **Import products** |
| Delete products | **Import** → **Products to delete** | **Upload** · **Map columns** · **Review** | **Delete products** |

If you don't see **Import**, check that the list shows **Latest saved data**, not **Archived**. Otherwise you lack the permission to import products — ask an administrator for it. That one permission covers both menu items, deleting included.

Every step has the same footer: **Cancel** at the left, and the step's own button at the right — **Next** on every step before **Review** — with **Back** beside it from the second step on. Nothing is imported or deleted until you select the button on **Review**.

## Before you start: the identifier attribute

An import finds each product by its **identifier attribute** — the attribute that holds a unique code for every product, in most catalogs the SKU. Every row of a file you import needs a value for it, or for the article number — see [Rows without a SKU](#rows-without-a-sku). Every row of a file that deletes products needs the identifier.

If your account has no identifier attribute yet, the **Upload** step says so instead of offering the upload:

> Choose the identifier attribute before you import products. An import finds the product to update for each row by this attribute's value, usually the SKU.

The deletion steps say the same in their own words: *Choose the identifier attribute before you delete products from a file. The file names each product to delete by this attribute's value, usually the SKU.*

Select **Assign attribute roles** beside the message and choose which of your attributes is the identifier. [Attribute roles](/en/concepts/attribute-roles.html) explains the role.

## Import products

### 1 · Upload

Drop your file on the upload area, or select **Upload file** and choose it. One file per import; a second file replaces the first, and the mapping starts again from the new file.

| Accepted | Not accepted |
| --- | --- |
| `.csv`, `.xlsx`, `.xml` | Anything else, including `.json` — the file is refused with *Only CSV, XLSX, or XML files can be uploaded.* |

The file's format is detected for you. While it is read, the step says *Reading the file…*. Once it is, **File format** shows what was detected — for a CSV file, for example, the character encoding, the field separator and which row holds the column names. Correct anything that is wrong and select **Apply** to read the file again.

**Check the preview before you go on.** Under **Preview**, the step shows about the first 200 rows of the file as they were read. If columns are shifted or a value runs across two columns, the file format settings are wrong — fix them here.

If the step can't read the whole file, or one of these rows, it shows **Errors** instead of the preview, and **Next** stays disabled. Rows after the first 200 or so aren't checked here.

**If the preview is empty although your file has rows,** the file format settings usually don't fit the file. The step shows no **Errors** then, and you can still select **Next**, so correct the settings and select **Apply** first. For an Excel file, check **Work sheet** and **Start position**. For an XML file, see [XML files in a format of their own](#xml-files-in-a-format-of-their-own).

**If a row can't be read,** **Errors** names it and shows its **Row** and **Line** numbers, the **Columns found** and **Columns expected**, and the **Row as read**. If the message only says that the row couldn't be parsed, without column numbers, look for a stray quotation mark in the row. Reading stops at the first such row: fix it and upload the file again to see whether there are others.

**If the file can't be read in the format shown under File format,** **Errors** shows only this:

> Couldn't read the file. It may be damaged, or not saved in the format it's read as. Check that the file opens, and that it's saved in that format.

You see it, for example, if you change **File format** to **Excel file** for a CSV file. Choose the format the file is saved in and select **Apply**. If the format is right, check its settings, such as **Work sheet** for an Excel file. If they are right too, the file may be damaged: save it again from the program it comes from, and upload the new file.

**If a message appears above the file,** without the heading **Errors**, the format could not be detected or the request failed, for example because an Excel file is damaged or the connection is lost. The message starts with *Couldn't read the file* and says what to do next. If you had applied file format settings, they are kept for the next try, and **Next** stays disabled here too.

To start over with another file, remove this one with the **×** beside its name.

#### XML files in a format of their own

The names of the elements in such a file aren't detected, so the preview is usually empty at first.

1. Under **File format**, choose the kind of XML file you have.
2. For **Generic XML file (beta)**, enter the **Record element name** and the **Field configurations**. Each path starts at the record element: for records in `<product>` elements, `sku;/product/sku` reads the element `<sku>` into the column *sku*.
3. Select **Apply**.

### 2 · Map columns

Each row of this step is one column of your file, under **Columns of the file**. Under **Fields to import into**, choose the field it fills: one of your attributes, or another field of the product such as **Categories** or **Tags**.

**The step opens already filled in.** Most columns get a suggested field, and where its values need it, a conversion; a column nothing fits is left for you to map. Each suggestion carries a tag that says where it came from:

| Tag | Where the suggestion comes from |
| --- | --- |
| **Earlier import** | The last import your account started with a column of this name — see [what is remembered](#what-is-remembered-for-the-next-file). |
| **Name match** | The column's name matches an attribute's code or name, or the name of another field, such as **Categories**. |
| **Value match** | The column's values fit one attribute — every value is a GTIN, for example, or every value is one of an attribute's allowed values. It does not mean the values already exist in your catalog. |
| **AI suggestion** | A language model, for the columns the other three leave open. It sees the column names, up to 10 sample values of each, and your attributes — none of your stored products. It can also suggest [**Categories**](#columns-that-hold-category-keys), and isn't sent your categories for that. |

The icon at the start of each tag shows how sure the suggestion is — a green check for **high**, a yellow exclamation mark for **medium**, a red triangle for **low** — as a line above the rows repeats. **Check the low rows first.** A row you mapped or changed yourself has no tag.

**An empty column gets no suggestion**, even if its name matches a field or you mapped it in an earlier import. The step looks at about the first 200 rows of the file. If a column has values only further down, map it yourself; the empty cells above them can then clear values your products already have.

An empty column can still be mapped in these cases. Clear the mapping to keep the values your products already have:

- **An earlier mapping reads several columns**, and at least one of them holds a value.
- **The step got no suggestions at all.** It then maps by the column's name only, and the rows it mapped have no tag. If only the language model failed, as a note above the rows says, the empty column stays unmapped.
- **You use Auto map in the mapping of a [data source](/en/import/data-sources.html).** It goes by the column's name only.

If the values of a column do not fit the field it is suggested for, the row says so:

> The import misreads or rejects the value in 3 of the 10 rows checked for this field. Select Edit pipeline to change the conversion, or map the column to another field.

The warning does not stop the import. Change the conversion with the arrow between the column and the field, or map the column elsewhere. A row for **Categories** or **Tags** has a warning of its own: see [category keys](#columns-that-hold-category-keys) and [tag names](#columns-that-hold-tag-names). The nodes are described in [Field processing pipeline nodes](/en/reference/pipeline-nodes.html).

Suggestions take a moment on a large file. The step shows *Getting mapping suggestions…* while it waits, and **Next** waits too. If the language model failed or could not answer in time, a note above the rows says how many columns it could not suggest for — map those yourself, or select **Auto map** to ask again.

| Control | What it does |
| --- | --- |
| **Auto map** | Suggests again, for the rows that are empty. It never changes a row you set yourself. |
| **Clear all mappings** | Empties every row. If that would empty a row you set or changed, it asks first. |
| **+** beside a row | Maps the same column to one more field. |
| *Show only unmapped values* | Hides the rows that are already mapped. |

A column you do not map is not imported, so **leave a column unmapped to leave that attribute unchanged** on your products. Each field can be filled from one column only; choosing one that another row already fills is refused, and the row says which one is taken.

**Images and other files** come from a column of file URLs, mapped to an attribute of the type **Assets** — see [Columns that hold file URLs](#columns-that-hold-file-urls). To take only some of them, such as the first two JPEGs, [add nodes](#import-only-some-of-a-columns-files).

**Categories** come from a column of category keys, not of category names — see [Columns that hold category keys](#columns-that-hold-category-keys).

**Tags** come from a column of tag names — see [Columns that hold tag names](#columns-that-hold-tag-names).

**Option lists** can be filled from option codes, from labels in each language, or from one yes/no column per option. For a column named like the attribute, the step chooses between codes and labels [by the column's values](#columns-that-hold-codes-labels-or-names). It finds a yes/no column only by its name, such as `color.red`. An import adds no options to the list, so add new ones to the attribute first. See [Import values into an Option list](/en/concepts/option-lists.html#import-values-into-an-option-list).

**Country lists** can be filled from ISO codes such as `DE`, from names in each language, or from one yes/no column per country. A column of names, such as *Deutschland*, belongs on the field for names in that language, **Markets (name, de-DE)**. The step [suggests it](#columns-that-hold-codes-labels-or-names) if the names match more of the column's values than the codes do. A value that isn't a country, or a country the attribute doesn't offer, leaves the product's countries as they are. An empty codes cell removes them all. See [Import countries](/en/concepts/country-lists.html#import-countries).

**Translations:** a translatable attribute *Name* is offered as **Name** and, for each language of your account, as **Name (en-US)**, **Name (de-DE)** and so on. A translatable Option list is offered as **Color** for the codes and **Color (label, en-US)** for the labels in a language instead. Which field to choose depends on the file:

| The file has | Map |
| --- | --- |
| A column of names for each language | Each column to its language, the default language too. If the suggested mapping has a column on **Name** beside one on **Name (en-US)**, change it: the import [leaves out the values for **Name**](/en/concepts/languages.html#values-without-a-language-in-an-import). |
| One column of names, and a column that says which language each row is in | The names to **Name**, and the other column to **Language code**. See [Language codes in an import](/en/concepts/languages.html#language-codes-in-an-import). |
| One column of names, and nothing that says their language | The names to **Name**. The import stores them in your account's default language, or in its only language. See [Values without a language in an import](/en/concepts/languages.html#values-without-a-language-in-an-import). |

**A file with several kinds of product**, such as shirts and shoes, can give each kind its own product type — see [Several product types in one file](#several-product-types-in-one-file).

**Next** stays disabled until a column is mapped to the identifier attribute — or, if your account has one, to the article number attribute, the one with the [base code](/en/concepts/attribute-roles.html) role. The import finds a row without an identifier by it — see [Rows without a SKU](#rows-without-a-sku). Until then the step names the identifier attribute — for an identifier attribute called *SKU*: *Map a column to "SKU", the identifier attribute, before you continue.*

**Data format**, under the rows, sets how numbers, lists and dates in the file are read:

| Option | What it sets | Default |
| --- | --- | --- |
| **Date format** | How dates written as text in the file are read — see [Date format](#date-format) | **Date and time with offset** |
| **Decimal separator**, **Thousands separator** | How numbers in the file are written: the decimal point, and what groups thousands | `.` and `,` |
| **Currency decimal separator**, **Currency thousands separator** | The same, for prices | `.` and `,` |
| **Value separator** | What separates several values in one cell; for **Tags**, [split the cell with a node](#several-tags-in-one-cell) instead | `\|` |

When the step opens, both decimal separators are set to the one your file uses, and the thousands separators to the other character — a file that writes `12,50` opens with `,` and `.`.

#### Date format

**Date format** says how the dates the file writes as text are read. Choose the one your file uses:

| Choice | Reads dates written like |
| --- | --- |
| **Date with offset** | `2011-12-03+01:00` |
| **Date and time with offset** — the default | `2011-12-03T10:15:30+01:00` |
| **RFC 1123 date and time** | `Tue, 3 Jun 2008 11:05:30 GMT` |
| **Custom format** | the pattern you enter in **Pattern** |

A date with an offset is converted to UTC; one without keeps the time as written.

A **Pattern** is a .NET custom date and time format string: it spells a date out with letters, and with the `.`, `/`, `-`, `:` or space between them that the file writes. The letters most files need are these; the app lists them under the box too, all but `H`:

| Letters | Stand for | Example |
| --- | --- | --- |
| `d`, `dd` | day, `dd` with a leading zero | `3`, `03` |
| `M`, `MM` | month, `MM` with a leading zero | `4`, `04` |
| `yy`, `yyyy` | year, in two or four digits | `26`, `2026` |
| `H`, `HH` | hour, 0 to 23, `HH` with a leading zero | `9`, `09` |
| `hh` | hour, 1 to 12, with a leading zero — use it with `tt` | `09` |
| `mm` | minutes, with a leading zero | `05` |
| `ss` | seconds, with a leading zero | `07` |
| `tt` | `AM` or `PM` | `PM` |
| `zzz` | offset from UTC | `+01:00` |

So `dd.MM.yyyy` reads `03.04.2026`, `MM/dd/yyyy` reads `04/03/2026`, `yyyy-MM-dd HH:mm` reads `2026-04-03 09:05`, `MM/dd/yyyy hh:mm tt` reads `04/03/2026 09:05 PM`, and `yyyy-MM-dd HH:mm:sszzz` reads `2026-04-03 09:05:07+01:00`. Every other letter is in Microsoft's [custom date and time format strings](https://learn.microsoft.com/en-us/dotnet/standard/base-types/custom-date-and-time-format-strings), which the app links too; names of months and days are read in English.

A custom format needs a pattern: until you enter one, **Next** stays disabled and the step says `Enter a pattern for the date format first.`

| In the file | What happens |
| --- | --- |
| A date that does not match the format you chose | It is not read: the product is imported without that value, and the run's log file names the value as not recognized as a date. |
| A date written another way, while the Date format is still the default | It is still read where it can be, month before day — so choose a format whenever your file writes the day first. |
| An Excel cell formatted as a date | It is read as the date it is, whatever the Date format says. |

#### What is remembered for the next file

When the import starts, your account remembers each mapped column — its name, its attribute and its conversion, and the variant configurations you chose for [its values](#several-product-types-in-one-file). The next file with a column of the same name opens with it mapped and those choices filled in, tagged **Earlier import**, unless the column is [empty](#2--map-columns). Only an import that starts is remembered.

The **Data format** and the **Import options** are not remembered; set them for each file.

### 3 · Import options

The options decide whether the import may create products, and what it publishes — for new products, and for the existing products the file changes.

**Create new products** is **off** when the step opens. Off, the import only changes products you already have: a row whose identifier matches no product is skipped — counted as skipped, and logged as information rather than as a warning. **Turn it on if your file contains new products.**

| Option | What it does |
| --- | --- |
| **Create new products** | Lets a row whose identifier matches no product create one. If a row that creates a product lacks a value its variant configuration splits by, such as a size, the product gets another variant configuration of the same product type that fits it, such as **No product variants**. If none fits, the row is skipped. The option also decides how much a [row without a SKU](#rows-without-a-sku) can change. |
| **Default product type** | The [product type](/en/concepts/product-types.html) new products get. Required while **Create new products** is on — **Next** stays disabled until you choose one — unless you [give the values of a column their variant configurations](#several-product-types-in-one-file). |
| **Publish new products** | New products are published, so channels get them. |
| **Create drafts without publishing** | New products aren't published — channels get them only once you publish them. Selected by default. |

**Default product type**, **Publish new products** and **Create drafts without publishing** can be changed only while **Create new products** is on.

**The import doesn't see [archived products](/en/products/archive-products.html).** With **Create new products** off, a row for an archived product or product variant is skipped; with it on, the row [creates it a second time](/en/products/archive-products.html#imports-and-archived-products).

Under **Existing products**, choose what channels get when a row updates a product that already exists:

| Option | What it does |
| --- | --- |
| **Apply changes to published products** | Published products get the values from the file, so channels get them. Products never published stay unpublished. |
| **Publish modified products** | Each product variant the import finds by a row's identifier attribute value is published with all its changes, including one never published before. |
| **Save changes without publishing** | Published products change, but channels see the new values only once you publish the changes. Selected by default. |

If a row has no SKU, the publish options work differently from what these two tables say: see [What a row without a SKU publishes](#what-a-row-without-a-sku-publishes).

So to import existing products without publishing anything, keep the default, **Save changes without publishing**; the changed products show their unpublished changes until someone publishes them.

These are the [publish settings](/en/import/data-sources.html#publish-settings) a data source has, under the same names. Here you choose one of the three options for existing products, where a data source lets you tick **Apply changes to published products** and **Publish modified products** together:

| Here | On a data source |
| --- | --- |
| **Publish new products** | **Publish new products** ticked |
| **Create drafts without publishing** | **Publish new products** not ticked |
| **Apply changes to published products** | **Apply changes to published products** ticked |
| **Publish modified products** | **Publish modified products** ticked |
| **Save changes without publishing** | Neither of those two ticked |

### 4 · Review

**Review** says what the import will do before it starts, in sentences: which file it reads — and, for an Excel file, which sheet — what happens to a row that matches no product, what is published, every mapping under **Mappings**, and last a warning:

> Existing values in the attributes you map are replaced, and an empty cell clears the value. This can't be undone.

If something is not what you want, go **Back** and change it. Select **Import products** to start the import.

### After you start the import

The job then takes the place of the steps, and **the import runs in the background**: you can leave the page or close your browser, and it carries on. While it is queued or running you can have an email sent when it completes: select **Notify me** to be emailed at your own address, or enter another address first.

When it has ended, the page shows how it ended — **Completed**, with *Check the warnings below.* when the run logged warnings, or **Failed** with *Couldn't finish "Import default". Select View details to see why.* — and what became of your file's records, as one sentence:

> default (uploaded as products.csv): imported — 57 records created, 1,180 updated, and 3 skipped

An import from the product list always names its file *default*, with your file's name after it.
A count of none is left out. If some records could not be imported, the sentence counts them after the others, and if every record was refused, it says the file couldn't be imported. Every form the sentence takes, and what each means, is in [reading what a run did](/en/import/data-sources.html#reading-what-a-run-did).

**Download** followed by your file's name — **Download products.csv** — under the sentence gives you back the file the import read, **View details** opens the run with its log file, which names each skipped record and the publish options the import ran with, as *chosen for this import*, and **Continue to product list** takes you back. To find the run again later, see [background jobs](/en/troubleshooting/background-jobs.html). **The run is listed as *Import default*** — for every import and deletion from this menu.

## Several product types in one file

If a column of your file says what kind of product each row is, one import can create products of several [product types](/en/concepts/product-types.html). You choose a [variant configuration](/en/concepts/product-variants.html) for each value of that column, and with it the product type. This applies to new products only: a product the file updates keeps its product type and variant configuration.

For example, the column `kind` of this file tells shirts from fishing rods:

```csv
sku;article;name;kind;color;size
LINEN-RED-M;LINEN;Linen shirt;Shirts;red;M
LINEN-BLUE-L;LINEN;Linen shirt;Shirts;blue;L
ROD-1;ROD-1;Travel rod;Rods;;
```

It creates two products: a shirt with two product variants, and a fishing rod. The two shirt rows become one product because they have the same article number; without that column, each row would create a product of its own.

1. On **Map columns**, map the columns as usual: `sku` to the identifier attribute, `name` to the product name, `article` to the attribute with the [base code](/en/concepts/attribute-roles.html) role, and `color` and `size` to the attributes that split the shirts into product variants. The product type of the shirts has to include the base code attribute, or each shirt row creates a product of its own.
2. Under **Variant configuration from a column**, choose the column in **Column** — here `kind`. Its row under **Columns of the file** now shows it mapped to **Variant configuration**.
3. The values of the column are listed with the number of rows that hold each, counted over the whole file. For each value, choose the variant configuration its new products get, for example **Tops & shirts (Color, then size)** for `Shirts` and **Fishing rods (No product variants)** for `Rods`. The list names the product type first and, where the product type has more than one variant configuration, the variant configuration in parentheses.
4. On [Import options](#3--import-options), turn on **Create new products**. You can leave **Default product type** empty.

What a row that creates a new product gets:

| The row's value in the column | With a **Default product type** | Without one |
| --- | --- | --- |
| Has a variant configuration | That variant configuration | That variant configuration |
| Is left at **No variant configuration** | The default product type | The row is skipped |
| Is empty — the list doesn't show empty cells | The default product type | The row is skipped |

If such a row lacks a value its variant configuration splits by, the product gets another one of the same product type or the row is skipped, as [Import options](#3--import-options) explains.

**A row with a new identifier joins an existing product** if its article number is that of a product with product variants, one created earlier in the same import included. It becomes a product variant of that product, so it needs a value for every attribute that splits it: a third `LINEN` row without a size isn't imported.

To create no products of one kind, leave its value at **No variant configuration** and choose no **Default product type**. **Review** says whether those rows are skipped or get the default product type.

**In a column with more than 50 different values**, you can't set variant configurations: the values aren't listed, and the import reads each one as an ID or key, as described next. If the column holds names, choose another one that names the kind of product.

**If your file already names the product type**, by a product type's ID or key or by a variant configuration's ID, map that column to **Variant configuration** under **Columns of the file**, and leave its values under **Variant configuration from a column** as they are. The import then reads each value as that ID or key. To create new products this way, you have to choose a **Default product type**, but a row whose cell is empty or holds no such ID or key doesn't get it: the row is skipped. In an XML file, a record without the element gets the default; one with an empty element is skipped.

## Rows without a SKU

A row without a SKU finds its product by the **article number**. Here, *SKU* means the value of the [identifier attribute](#before-you-start-the-identifier-attribute), and *article number* the value of the attribute with the [base code](/en/concepts/attribute-roles.html) role.

How much of the product the row can change depends on **Create new products**. On a [data source](/en/import/data-sources.html), the dataset's **Default operation** decides instead: **Create new products and update existing ones** is the same as on, **Update existing products only** the same as off.

| **Create new products** | What the row changes | What the row creates |
| --- | --- | --- |
| Off | The values the product variants share, such as the name | Nothing. If no product has the article number, the row is skipped. |
| On | Also the values of one color, or of one product variant, if the row names it | The product variant it names, if the product doesn't have it. If no product has the article number, a new product, as under [Import options](#3--import-options). |

On a data source with actions for **Products not in the file** or **Products not in any file**, the row also decides which product variants those actions leave alone: see [which product variants a row without a SKU keeps](/en/import/data-sources.html#which-product-variants-a-row-without-a-sku-keeps).

A row names a product variant by its values for the attributes that split the product, such as its color and its size. If the color is a text attribute, a misspelled color together with a size creates a product variant, so check these values before you turn the option on. For a color that is an Option list, see [Products split by an Option list](#products-split-by-an-option-list).

If the product has no product variants, the row changes all its values, whichever way the option is set. **If several products without product variants have the same article number, the row changes only one of them**, and the run's log file has no warning. If they have SKUs, put the SKU in each row; if not, [add the SKUs](#adding-the-skus-later) first.

**For a new product, put the complete rows first.** If the first row of a new article number has no color or no size, the import can create a product without product variants, as [Import options](#3--import-options) explains. The rows after it then overwrite each other's values on that product, and the run's log file has no warning.

For example, the shirt `LINEN` is split by color, then size. It exists in red in M and L, and in blue in M. The season is stored for each color and the weight for each size. `article` is mapped to the attribute with the base code role, and `color` and `size` to the attributes that split the shirt:

```csv
article;name;color;size;season;weight
LINEN;Linen shirt;blue;L;Winter;200
LINEN;Linen shirt;red;M;Summer;180
LINEN;Linen shirt;red;;Summer;
LINEN;Linen shirt;green;;Winter;190
LINEN;Linen shirt;;;;
```

With **Create new products** off, every row changes only the name. With it on, every row changes the name too, and:

| Row | What else it does |
| --- | --- |
| `blue`, `L` | Creates blue in L, without a SKU, and sets the season of blue, for M and L alike, and the weight of the new product variant |
| `red`, `M` | Sets the season of red, for M and L alike, and the weight of red in M |
| `red` | Sets the season of red, for M and L alike |
| `green` | Nothing. The shirt has no green, and without a size the row can't create it. |
| No color, no size | Nothing |

The `red`, `M` row holds the season because **an empty cell clears the value** wherever the row reaches: without `Summer` there, it would clear the season of red. To leave an attribute alone, don't map its column.

Importing the same file again creates nothing a second time: the row for blue in L then finds the product variant it created.

### Values the import leaves out

A value that belongs to a color or a product variant the row didn't reach is left out, and the rest of the row is imported. The row counts as updated. The run's log file has one warning for each such value, with its row and field — for the `green` row, on the color, the season and the weight:

| **Create new products** | The warning | What to do |
| --- | --- | --- |
| Off | *The record was imported without this field's value. This record has no SKU, and an import that doesn't create new products finds a product variant only by its SKU.* | Add the SKU to the row, or turn on **Create new products**, and import again. |
| On | *The record was imported without this field's value. This record has no SKU and doesn't have a value for every field that splits the product into product variants, so the import couldn't tell which product variants this value is for.* | Add the missing values, here the size, and import again. |

### What a row without a SKU publishes

| Option | What the row publishes |
| --- | --- |
| **Publish new products** | Nothing. The identifier attribute is always **Required**, so what the row creates can't be published until it has a SKU. The run's log file has a warning. |
| **Apply changes to published products** | Its changes, on the product variants that are already published. If the row creates a product variant, that one stays unpublished; the row's other changes, such as a new name, still reach the published product variants. With **Publish new products** or **Publish modified products** as well, see below the table. |
| **Publish modified products** | The product variant it names, if that has a SKU and the import may create products. A row that names only the product or a color publishes nothing, and neither does a row for a product without product variants. |

In two combinations, a row publishes less than the table says, and the run's log file has a warning:

- **Publish new products** with **Apply changes to published products**: a row that creates a product variant publishes nothing, not even a new name.
- **Apply changes to published products** with **Publish modified products**, which only a data source can combine: with **Create new products** on, a row that names an existing product variant that has no SKU publishes nothing, not even a new name.

### Adding the SKUs later

To give a product variant its SKU with a later import, put the SKU, the article number and every value that splits the product in the row, and turn on **Create new products**. The import finds the product variant by those values and adds the SKU. With the option off, the row is skipped, because no product has that SKU yet.

**For a product without product variants, add the SKU on the product's page instead.** An import row with a new SKU doesn't find it by the article number and creates a second product.

## Rows whose SKU is refused

If the identifier attribute has a [value format](/en/concepts/attributes.html#value-formats), the import can refuse a row's SKU, for example a mistyped GTIN. **Such a row isn't treated as a row without a SKU**, and it never creates a new product:

| The refused SKU | What happens to the row |
| --- | --- |
| A product already has it, stored before you chose the format | It changes that product and leaves the SKU as it is. |
| No product has it | It isn't imported, and the log file says why. Correct the SKU and import again. |

One row with a SKU no product has is still imported, with **Create new products** on: a row with the article number of a product split by color can add a product variant in a color the product doesn't have yet. That product variant has no SKU, and the row's shared values, such as the name, change the product.

## Products split by an Option list

If an [Option list](/en/concepts/option-lists.html) such as *Color* splits a product into product variants, a row names the color by its options' codes or labels, as in [any column for an Option list](/en/concepts/option-lists.html#import-values-into-an-option-list). Separate several options with the **Value separator**, `|` by default. Their order makes no difference: `red|blue` and `blue|red` find the same color.

**Yes/no columns, one per option, don't name a color.** A row that has only those can't create a product variant, so map the codes or the labels. In a row with the SKU of an existing product variant, they change the options of its color, for every size in that color.

If a row's color can't be read, for example because `teal` is no option of the attribute or [two label columns name different options](/en/concepts/option-lists.html#a-cell-that-names-no-option), the result depends on what the row is for:

| The row | What happens |
| --- | --- |
| Has the SKU of an existing product variant | The color stays as it is, and the row's other values are imported. |
| Has a new SKU and the article number of a product split by color | The row isn't imported. |
| Creates a new product | The product gets another variant configuration that fits, so it isn't split by color. If none fits, the row is skipped. See [Import options](#3--import-options). |
| Has no SKU, but the article number of a product whose first level is the color | Only the values of the whole product are imported. See [Values the import leaves out](#values-the-import-leaves-out). |

The run's log file names the problem with the value. In the second case, if **Create new products** is on, it also says: `This field splits the product into product variants, so every product variant needs a value for it.`

**A new product that isn't split by color stays that way.** An import never changes the variant configuration of an existing product. Delete the product before you import the corrected file.

**In a row with an existing SKU, another color changes the color itself.** It doesn't move the product variant: if the row of red in M says `blue`, red becomes blue for every size. The import doesn't check whether the product already has blue, so the product can end up with blue twice.

**An empty cell removes the color.** In a row with an existing SKU, an empty codes cell, or label cells that are all empty, take the color away for every size in it. To leave the color alone, don't map its columns.

## Columns that hold codes, labels or names

A column named like an Option list or a Country list, such as *Color*, can hold the list's codes, or its labels or country names in one language. The **Map columns** step compares the column's values in about the first 200 rows of the file with all of them. It suggests the field for a language's labels or names if they match more of the different values than the codes do, and otherwise the field for the codes.

**Check the suggested field in these cases,** and choose the field for the labels or names yourself if it is wrong:

| Case | Why the suggestion can be wrong |
| --- | --- |
| The suggestion is tagged **Earlier import** | It repeats the field from your last import, even if that column held codes and this one holds labels. |
| The first 200 rows match the codes and the labels, or two languages, equally well, as *Orange* does in English and German | The step suggests the codes, or picks one of the languages. It doesn't see that later rows hold other values. |
| A cell holds several values, separated by another character than `\|` | The step makes its suggestions before you can set the **Value separator** under **Data format**. To get new ones, set the separator, then select **Clear all mappings** and **Auto map**. This also empties the rows you mapped yourself. |

The mapping of a [data source](/en/import/data-sources.html) goes by the column's name only. Such a column is mapped to the codes there, so choose the field for the labels or names yourself.

## Columns that hold category keys

To file products into categories, map a column of [category keys](/en/concepts/categories.html#setting-a-category-key) to **Categories**. The import finds each category by its key, not by its name, and capital and small letters count as different. Separate several keys in one cell with the **Value separator**, `|` by default:

```csv
sku;categories
SHIRT-1;"shirts|summer-sale"
SHIRT-2;shirts
```

In a CSV file, put a cell with several keys in quotation marks, for the same reason as [a cell with several URLs](#columns-that-hold-file-urls).

**The keys in a cell replace the categories the product has, and an empty cell takes the product out of all its categories.** The categories are set on the product, not on its product variants, so give all rows of one product the same keys.

**Don't map an empty column to Categories.** **Map columns** [suggests no field for it](#2--map-columns), and doesn't warn you if you map it to **Categories** yourself. A file exported from the product list with **Visible product attributes** before the end of December 2026 can hold an empty **Categories** column.

**A row with a key that none of your categories has is not imported**, and the run's log file names the key. The import doesn't create the category.

This works the same in an import from a [data source](/en/import/data-sources.html).

On **Map columns**, a column named *Categories* is suggested by its name. For a column with another name, such as *Product group*, the language model can suggest **Categories** if every value checked is the key of one of your categories. If it leaves the column open, map it yourself.

A column suggested by its name or from an earlier import can hold values that are not keys of your categories. The suggestion is then marked **low** and says so:

> The import finds no category for the value in 3 of the 10 rows checked. It matches a category by its category key, not by its name. Give your categories the file's values as their category keys under Settings › Categories, or map a column of category keys to Categories instead.

You can start the import all the same, but it leaves those rows out. Before you change a key a category already has, check that no import maintains the category: a changed key [disconnects it from that import](/en/concepts/categories.html#categories-an-import-maintains). Check too that no file you import regularly still holds the old key: its rows with that key would no longer be imported.

## Columns that hold tag names

To tag products from a file, map a column of tag names to **Tags**. The import finds each [tag](/en/concepts/tags.html) by its name; capital and small letters count as the same, and spaces around the name are ignored:

```csv
sku;tags
SHIRT-1;Summer campaign
SHIRT-2;Photo missing
```

If your file has more than one name in a cell, [split the cell](#several-tags-in-one-cell).

**A cell replaces the tags the product has, and an empty cell removes them all.** That includes tags added by hand. To leave the tags alone, don't map a column to **Tags**. Tags belong to the whole product: if a product has several rows in the file, the last row decides, even with an empty cell.

**Don't map an empty column to Tags.** **Map columns** [suggests no field for it](#2--map-columns), and doesn't tell you that it is empty if you map it to **Tags** yourself. A file exported from the product list with **Visible product attributes** can [hold such a column](/en/products/product-list.html#exporting-products).

**The import doesn't create tags.** A row with a name that none of your tags has is not imported, and the run's log file says so: *The tag "Sumer campaign" doesn't exist.* Create the tag under **Settings → Tags**, or correct the file, and import again. If the mapping to **Tags** was suggested, **Map columns** already warns you when it finds such names in the rows it checks. A mapping you made or changed yourself gets no warning.

The tags change at once, on a published product too, whichever publish option you choose.

This works the same in an import from a [data source](/en/import/data-sources.html): each run replaces the tags of the products in its file. A run on a schedule leaves out a [file that hasn't changed](/en/import/data-sources.html#unchanged-files), so tags changed by hand stay until the file is imported again.

### Several tags in one cell

```csv
sku;tags
SHIRT-1;"Summer campaign|Photo missing"
SHIRT-2;Photo missing
```

**For Tags, the import doesn't split a cell at the Value separator** as it does for **Categories**. It reads `Summer campaign|Photo missing` as the name of one tag, and doesn't import the row. To import a file like this one, add a node that splits the cell:

1. On **Map columns**, select the arrow (**Edit pipeline**) between the column and **Tags**.
2. Point at the **Source field** node, select the **+** after it and choose **Split text into list**.
3. In **Value separator**, enter the character your file puts between the names, here `|`. It starts as a comma. Use a character that none of your tag names contains.
4. Close the window.

Spaces around each name are ignored, and an empty cell still removes all tags. In a CSV file, put a cell with several names in quotation marks, for the same reason as [a cell with several URLs](#columns-that-hold-file-urls).

## Columns that hold file URLs

A column of image or document URLs can fill an attribute of the type **Assets**. The import downloads each file and puts it in the attribute, in the order the cell lists them. Separate several URLs in one cell with the **Value separator**, `|` by default:

```csv
sku;images
SHIRT-1;"https://img.example.com/shirt-front.jpg|https://img.example.com/shirt-back.jpg"
SHIRT-2;"https://img.example.com/polo-front.jpg|https://img.example.com/polo-back.jpg"
```

In a CSV file, put a cell with several URLs in quotation marks, as here. Without them, the import may take `|` for the **Field separator** when the file has many URLs, and the preview on the **Upload** step shows the URLs spread over several columns. Then add the quotation marks and upload the file under another name: a file of the same name is read with the same file format settings again.

The files the cell lists replace the files the attribute held, and an empty cell removes them all.

This works the same in an import from a [data source](/en/import/data-sources.html) and in an import of [custom entity records](/en/concepts/custom-entities.html#import-records).

If your file has one row per image, a data source can [merge the rows into one record](/en/import/data-sources.html#merging-rows-into-one-record), so that the attribute gets the files of all of them.

| The cell holds | What the import does |
| --- | --- |
| A URL that starts with `https://`, `http://`, `ftp://` or `sftp://` | Downloads the file. If the server needs a sign-in, see [Files on a server that needs a sign-in](#files-on-a-server-that-needs-a-sign-in). |
| A URL without its protocol, such as `img.example.com/shirt.jpg` | Downloads the file with the protocol of the [remote server](#files-on-a-server-that-needs-a-sign-in) set up for that host, or over HTTP if there is none. |
| The URL heavendata gives a file of the same account, as an export writes it | Uses that file without downloading it. So you can export products, then remove, reorder or add image URLs in the file, and import it again. |
| A path or file name without a host, such as `/images/shirt.jpg` | Can't download it, even with a remote server set up. Write the host in front of the path. |

**An image or document that hasn't changed isn't downloaded again.** The import remembers which URL a file came from. When a later import meets the same URL, it asks the server whether the image or document has changed since, and keeps the one it has if the server says no. An HTTP server that doesn't answer that question sends it again on every import. A data source that runs on its own skips a [data file that hasn't changed](/en/import/data-sources.html#unchanged-files), and so the URLs in it.

### Import only some of a column's files

If a column lists more files than you want, add nodes that choose among the URLs. The import downloads only the files that are left. For example, this supplier's cell holds a PDF and three images, and you want the first two JPEGs:

```csv
sku;images
SHIRT-1;"https://img.example.com/care.pdf|https://img.example.com/front.jpg|https://img.example.com/back.jpg|https://img.example.com/detail.jpg"
```

1. On **Map columns**, check that **Value separator**, under **Data format**, is the character between the URLs, here `|`. Otherwise the nodes read the whole cell as one URL.
2. Map the column to your **Assets** attribute and select the arrow (**Edit pipeline**) between the two.
3. Point at the **Source field** node, select the **+** after it and choose **Filter assets by file type**.
4. Leave **Assets to keep** on **Only the file types chosen**, and choose **JPEG (.jpg)** under **File types**.
5. Point at the new node, select the **+** after it and choose **Keep first items**.
6. In **Number of items to keep**, enter `2`.
7. Close the window.

The product gets `front.jpg` and `back.jpg`. The order of the nodes matters: with **Keep first items** first, the PDF would count as one of the two.

**The file type comes from the ending of the URL**, because the file isn't downloaded yet. A URL without a known ending, such as `https://img.example.com/shirt-front`, is left out by this filter. To keep such URLs, choose **All except the file types chosen** and pick the types you don't want.

**If no file is left, the import removes the files the attribute held**, as an empty cell does. To prevent that, select **Keep all assets if none would be left** in **Filter assets by file type**: the filter then passes on all files of the cell. **Keep first items** still keeps only the first two of them, whatever their type.

To put the files in order by file name, add **Sort assets**. Before **Keep first items**, it also decides which files are kept; after it, it changes only their order. [Lists of assets](/en/reference/pipeline-nodes.html#lists-of-assets) describes all three nodes. On a data source, add the nodes on the dataset's **Mapping** tab; the **Value separator** is in the data source's own settings, under **Data format**.

### When a file can't be downloaded

**If one URL of a cell fails, the attribute keeps the files it had**, and none of the cell's other files are added. For a translatable attribute, that goes for all its languages: if a URL in the column of one language fails, the files in the row's other language columns aren't added either. The rest of the row is imported, and the row counts as created or updated — except a custom entity record whose **Required** attribute would be left without a file, which is [not imported](/en/concepts/custom-entities.html#asset-attribute-columns-in-an-import-file).

The run still ends as **Completed**, so look in its log file: select **View details**, then **View** beside the log file. For a data source, that log file is on the dataset's step — see [Reading what a run did](/en/import/data-sources.html#reading-what-a-run-did). Each URL that failed in an imported row has a warning with its row and attribute, which begins *The record was imported without this field's value.* and goes on:

| The warning says | What to do |
| --- | --- |
| *There's no file at "‹url›".* | Correct the URL in the file. |
| *The remote server at "‹url›" refused the download.* — often with the server's answer, such as *It answered: "403 Forbidden".* | Check the URL. If the server needs a sign-in, check the sign-in details of its remote server: *401 Unauthorized* means that they are missing or wrong. |
| *The remote server at "‹url›" refused the sign-in.* | An FTP or SFTP server didn't accept the username and password. Check them in the URL or in the remote server. |
| *The remote server at "‹url›" didn't answer.* | Check the URL, its host name first. |
| *"‹value›" isn't a URL that can be downloaded, and no remote server matches it.* | Write the whole URL with its host. For an SFTP URL without a username, add a remote server or put the username in the URL. |
| *"‹url›" couldn't be downloaded.* | Import again. If it fails again, contact support, with the request ID if the warning shows one. |

Then import the file again. A data source usually doesn't do that on its own: its file is [unchanged](/en/import/data-sources.html#unchanged-files), so its next automatic run leaves it out. Start the import yourself, for example with [**Run stored files**](/en/import/data-sources.html#running-a-past-import-again).

### Files on a server that needs a sign-in

A **remote server** holds the sign-in details for a server your files are on, and the import signs in with them. Add one under **Settings → Assets → Remote servers** with **New remote server**, and choose **HTTP server**, **FTP server** or **SSH / SFTP server**.

| The file's URL starts with | Where the username and password can be |
| --- | --- |
| `https://` or `http://` | In a remote server only. Leave them out of the URL: the import doesn't sign in with them. |
| `ftp://` or `sftp://` | In a remote server, or in the URL: `sftp://user:password@files.example.com/shirt.jpg`. An SFTP URL always needs a username from one of the two. |

The import uses a remote server for the URLs of its protocol whose host is its **Host** and whose path starts with its **Path**. If several match, the one with the longest path is used. A URL that names another username than the remote server doesn't use it.

To try it before you import, open **⋯** on the **Remote servers** page, select **Test URL**, and enter a URL as your file writes it.

## Delete products

**Deleting is permanent.** There is no trash and no undo. Keep an export of the products before you delete them if you might need them back.

Your file needs one column: the identifier of each product or product variant to delete. Any other columns are ignored.

1. On the product list, select **Import** → **Products to delete**.
2. **Upload** your file. Format detection, **File format**, the preview and **Errors** work as they do [for an import](#1--upload). While the file is read, the step says *Upload a file to continue.* Don't upload it again: wait until the preview appears, and check it before you go on.
3. On **Map columns**, map the column that holds the identifiers to the identifier attribute. If it isn't mapped already, select **Select a field** beside it. The only entry offered is the identifier attribute, shown with its key: `data.` followed by its code, for example `data.product_sku`. **Next** stays disabled until the column is mapped.
4. On **Review**, read what will be deleted. The step names your file and the column it reads, and ends with a warning:
   > Deleted products and product variants are unpublished first, so channels stop getting them. This can't be undone.
5. Select **Delete products**. The deletion starts and its job takes the place of the steps, as [for an import](#after-you-start-the-import); its sentence counts the records deleted — *default (uploaded as delete.csv): imported — 12 records deleted*. 

| The row's identifier matches | What is deleted |
| --- | --- |
| A product | The product with all its product variants |
| One product variant | That product variant. The rest of the product stays |
| A level with an identifier of its own, such as a color | The level with all its product variants. The rest of the product stays |
| The last product variants of a level, such as every size of the color green | Those product variants and the level, with the values it holds |
| Every product variant of a product | The whole product |
| Nothing, or only an archived product ([delete archived products](/en/products/archive-products.html#delete-archived-products) on the product list instead) | Nothing — the row is skipped and the log file says so |
| A product or product variant that a published product or a custom entity record uses in a required field | Nothing — the row is skipped with a warning in the log file, and the other rows go on |

**What the same file deletes doesn't count as using it.** If a product is used in a required field only by products that the file deletes too, it is deleted with them, whatever the order of the rows.

References to a deleted product from other products are removed.

## If the import does not start

If you select **Import products** or **Delete products** and the job cannot start, **Review** says so first — *Couldn't start the import.* or *Couldn't start deleting the products.* — and why, and you can select the button again. If the start was refused, nothing was changed. If the answer was lost instead — the connection dropped, say — the job may have started all the same: pressing the button again then shows that job. If you had changed anything since, the job runs with the earlier settings, and above it the page says:

> Couldn't apply your changes — the import had already started with the earlier settings. To import with your changes, start the import again.

A deletion says *the deletion had already started* and *To delete with your changes, start the deletion again.* To start again, open **Import** → **Products** — or **Products to delete** — from the product list.

## If you leave the page

**Once you have chosen a file, every way out of the steps asks first** — **Cancel**, the pages under **Show pages above** (the icon before the page's title), the sidebar and your browser's back button:

> Discard your import settings?

Select **Discard settings** to leave and lose the file, the mapping and the options, or **Keep editing** to stay. Reloading the page or closing the tab gets your browser's own warning instead. The deletion steps ask *Discard your deletion settings?* the same way. Before a file is chosen there is nothing to lose, and nothing asks.

The mappings of earlier imports are remembered whatever you choose — see [what is remembered for the next file](#what-is-remembered-for-the-next-file). Once the import has started, nothing asks.

<!-- Screenshot: the Map columns step with Earlier import, Name match and AI suggestion tags and their confidence icons. -->
