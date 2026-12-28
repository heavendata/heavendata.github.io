---
title: "Field processing pipeline nodes"
description: "The nodes of the field processing pipeline, in imports and channel feeds: what each one does, its settings and their defaults, the functions of a Calculate formula, No output and Empty value, testing a node in the Preview, and what happens when a node can't build a value."
sidebar:
  order: 5
---

A **field processing pipeline** builds one field's value, node by node, before it is written: into the product in an import, into the feed's column in a channel. This page lists its sources and nodes with their settings, and says how to test a node before you run an import or a feed. **Add node** also offers newer nodes that this page doesn't list yet, each with a sentence that says what it does.

## How a pipeline works

A pipeline starts with a **source**: a **Source field**, which reads a field of the record, or a **Static value**. Each node after it takes the values connected into it and gives one value on. The value of the last node is what is written. When a node has nothing to give, it gives **No output**, and the field is left as it is — see [No output and Empty value](#no-output-and-empty-value).

**A value can also be a list**, such as the items that [**Split text into list**](#split-text-into-list) makes from one text. A node after **Split text into list** that changes a text or a number changes each item on its own: **Change text case**, for example, changes the case of each. Some nodes take the list as a whole: a [**JavaScript**](/en/reference/javascript-node.html#what-convert-receives) node gets it as an array, **Text template** gets it as a list in `sources[0]`, **Join texts** joins its items to one text, and **Calculate** adds, subtracts, multiplies or divides them to one result. A formula in **Calculate** [can't use a list with several items](#missing-numbers-in-calculate), and **Text to measurements** can't read a list: take one item with **Pick item from list** first.

**To open a field's pipeline**, use the arrow button beside the field. Pointing at it shows **Edit pipeline**; the number on it counts the field's nodes. The button is in four places:

| Where | The field's arrow |
| --- | --- |
| A channel's feed | On each row of the feed, between the source and the output column |
| A data source | The dataset's **Mapping** tab, between the column and the field of each row. It is disabled until the row has a field to map into |
| An import from the product list | The **Map columns** step, between the column and the field of each row |
| [Copy values between attributes](/en/products/copy-values-between-attributes.html) | The **Map fields** step, between the two fields of each row. It is disabled until the row has a field to copy into |

**A [bulk edit](/en/products/bulk-edit.html#transform-values) of products or custom entity records uses the same nodes**, to change values they already have. Choose **Transform value** for an attribute, then add nodes with **Add node**, or open the pipeline with **Edit pipeline**. A bulk edit can't start with a [**Static value**](/en/products/bulk-edit.html#combine-several-attributes) in the pipeline, and **Empty value** [doesn't clear the attribute](/en/products/bulk-edit.html#when-a-product-keeps-its-value). In **JavaScript** and **Text template**, `record` holds [only the attributes the pipeline reads](/en/products/bulk-edit.html#combine-several-attributes), not the whole product or record.

**When you [copy values between attributes](/en/products/copy-values-between-attributes.html#change-values-on-the-way)**, neither **No output** nor **Empty value** changes the field you copy into. In **JavaScript** and **Text template**, `record` holds all attributes of the product variant or custom entity record.

An empty pipeline offers **Add source**. In a pipeline, point at a node: a **+** after it adds the next node, a **+** before it adds a node in front, and **Add source** beside it adds another input. Each **+** opens **Add node**, with a search box and the categories down the side: **Text**, **Numbers**, **Yes/no values**, **Date & time**, **Lists**, **Assets** and **Code**. A node can be in more than one category. **Add source** opens the same panel with **Sources** only. Select a node to open its settings, with its [Preview](#test-a-node-in-the-preview) below them.

**A node that isn't complete** is refused when you save a channel's feed or a data source's dataset: it is marked *This node isn't complete.*, with what is missing or wrong marked in red, and the field's row says *A node in this pipeline isn't complete. Select Edit pipeline and fix the errors marked in red.*

## No output and Empty value

These are two different results, and in an import they do opposite things:

| A node gives | In an import | In a feed |
| --- | --- | --- |
| **No output** | The field's stored value is **left unchanged** | The record has no value for the field |
| **Empty value** | The field's stored value is **cleared** | The column is empty; a JSON feed writes `null` |

Some nodes let you choose what they give when they have nothing to give:

| Node | Setting |
| --- | --- |
| **Pick item from list** | **Output if no item at this index** |
| **Replace text**, **Extract with regular expression** | **Output if no match** |
| [**Calculate**](#missing-numbers-in-calculate) | **Output if the values can't be calculated** |

[**If/then/else**](#ifthenelse) can give either one as its output. A **Source field** gives **No output** for a field the record doesn't have, unless **Return empty value if field is missing** is ticked.

To see which of the two a node gives, before you import anything, [test it in the Preview](#test-a-node-in-the-preview).

## Sources

Added with **Add source** only — they start a pipeline, or give a node another input.

| Source | What it does | Settings: choices (default) |
| --- | --- | --- |
| **Source field** | Reads the value of a field of the record | **Source field**: the record's fields. **Return empty value if field is missing** (off), with the hint *In an import, this clears the field's stored value instead of leaving it unchanged.* |
| **Static value** | Gives a fixed value | **Value** (empty) |

## Nodes

In alphabetical order, as **Add node** sorts them. A setting in **bold** is the label on screen; the default is in brackets.

| Node | Categories | What it does | Settings: choices (default) |
| --- | --- | --- | --- |
| **Add URL parameters** | Text | Adds parameters to a URL, such as `utm_source` for tracking | One row per parameter: **Name** (required) · **Value** (empty). **Add parameter** adds a row; at least one is required. See [Nodes for URLs](#nodes-for-urls) |
| **Asset to public URL** | Assets | Gives the public URL of an asset's file | **Image variant**: *Original (key default)*, *Original (key original)*, then your [image variants](/en/assets/asset-variants.html) by name (*Original (key default)*). Both Original options give the same file under a different URL. |
| **Build price** | Numbers | Makes one price from columns or fixed values, and finds or creates its [price list](/en/concepts/price-lists.html) | Nine fields, each a [value source](#value-sources): **Amount** (Constant value 0) · **Sale price** · **Currency code** · **Valid from** · **Valid until** · **Price list name** · **Price list external ID** · **Price list external ID system** (Constant value `erp`) · **Price list type**. **Amount**, **Currency code** and **Price list name** are required, and without all three it makes no price. An amount of 0 is a price. It needs at least one input connected, even when every field is a constant value. |
| **Calculate** | Numbers | Adds, subtracts, multiplies or divides the inputs, or applies a formula. By default, it gives **No output** if a number is missing: see [Missing numbers in Calculate](#missing-numbers-in-calculate) | **Operation**: Add · Subtract · Multiply · Divide · Use formula (Add). With Add, Subtract, Multiply and Divide, **Value** (empty): one more number the operation applies, after the inputs. Leave it empty to calculate with the inputs alone. Subtract and Divide start from the first input; the line under **Operation** says what the node does with the inputs connected to it. With **Use formula**, **Formula** (empty; required): see [Formulas in Calculate](#formulas-in-calculate). **Output if the values can't be calculated**: No output · Empty value · Specific value (No output); **Output value** for Specific value. Under **Options**: **Use 0 for inputs that are missing, empty, or not a number** (off) |
| **Change text case** | Text | Changes the text's case | **Case** (Uppercase): Uppercase · Lowercase · Title Case · Sentence case · camel · PascalCase · snake · UP · kebab-case · Train-Case · SCREAMING-KEBAB-CASE · Capitalize Words · Capitalize first letter · Invert case · Altern |
| **Clean up HTML** | Text | Tidies HTML markup | **Remove element attributes, such as class or style** (off). It keeps `src` and `alt`, so an image still shows. |
| **Combine yes/no values** | Yes/no values | Gives one yes/no value from several | **Operation**: All inputs must be true · One or more inputs must be true · Exactly one input must be true (All inputs must be true). **Negate** (off) |
| **Convert unit** | Numbers | Converts a number from one unit to another, such as cm to mm | See [Measurement nodes](/en/reference/measurement-nodes.html#convert-unit) |
| **Date to text** | Text, Date & time | Writes a date as text, in the format you choose | **Date format**: ISO date · ISO date and time · ISO date with offset · ISO date and time with offset · RFC 1123 date and time · Custom pattern (ISO date). **Pattern** (empty), for Custom pattern. See [Date to text](#date-to-text) |
| **Encode text for URL** | Text | Encodes a text so it can be one part of a URL: a space becomes `%20` | None. See [Nodes for URLs](#nodes-for-urls) |
| **Extract part of text** | Text | Takes part of the text by position and length | **First character** (1) · **Length** (1). Characters count from 1; a negative **First character** counts from the end, so -1 is the last character. A **Length** of 0 takes the rest of the text, and a negative one takes the characters before **First character**. |
| **Extract with regular expression** | Text | Gives the first text that a regular expression matches, such as `250` from `Weight: 250 g` | **Pattern** (required), without the enclosing slashes · **Output if no match**: No output · Empty value · Specific value (No output); **Output value** for Specific value. Under **Options**: **Case-insensitive matching** (off). See [Extract with regular expression](#extract-with-regular-expression) |
| **Fill text to length** | Text | Adds a character to a text until it has a set length, such as `42` to `00042` | **Length** (empty; a whole number from 1 to 1,000 is required) · **Fill character** (`0`): exactly one character, which can be a space · **Fill at**: Start · End (Start). A longer text stays as it is, and an empty one stays empty. A number is filled as text: a minus sign and a decimal separator count, so `-42` becomes `00-42`. |
| **Filter assets by file type** | Lists, Assets | Keeps only the assets of the file types you choose, or all the others | **Assets to keep**: Only the file types chosen · All except the file types chosen (Only the file types chosen) · **File types** (none; at least one is required). Under **Options**: **Keep all assets if none would be left** (off). See [Filter assets by file type](#filter-assets-by-file-type) |
| **HTML to text** | Text | Removes the HTML tags and keeps the text and its line breaks | None. See [HTML to text](#html-to-text) |
| **If/then/else** | Text, Numbers, Yes/no values | Gives one output when its conditions match, and another when they don't | Conditions on the node's inputs · **Then output**: Input value · No output · Empty value · Specific value (Input value, the first input) · **Otherwise output**: the same choices (No output). See [If/then/else](#ifthenelse) |
| **JavaScript** | Code | Runs your own function on the value | **Script**: a new node starts with `function convert(input, record) { return input; }`. See [JavaScript node](/en/reference/javascript-node.html) |
| **Join lists** | Lists | Joins several lists into one list | None. It skips inputs that give **No output** or **Empty value**. When every input gives **No output**, it gives **No output**; when an input gives **Empty value** and none gives an item, it gives an empty list, which an import stores as cleared. |
| **Join texts** | Text | Writes the inputs one after another, with a separator, or fills a pattern with them | **Separator** (`,`) · **Maximum length** (empty): an input is added only while the text stays shorter · **Default value** (empty). Under **Pattern**: **Pattern** (empty), such as `Hello {0}!` · **Apply when the inputs are empty** (off). See [Patterns in Join texts](#patterns-in-join-texts) |
| **Keep first items** | Lists, Assets | Joins all inputs into one list and keeps its first items, such as the first 2 images | **Number of items to keep** (empty; a whole number of 1 or more is required). A shorter list stays as it is. It works on any list, not only on assets. See [Lists of assets](#lists-of-assets) |
| **Limit to range** | Numbers | Keeps the number between a minimum and a maximum | **Minimum value** · **Maximum value** (both empty). The minimum must be below the maximum. |
| **Measurements to text** | Text, Numbers | Writes measurements and their unit as text, such as `20 x 10 x 5 cm` | See [Measurement nodes](/en/reference/measurement-nodes.html#measurements-to-text) |
| **Number to text** | Text, Numbers | Writes a number as text | **Number of decimals** (2): a whole number from 0 to 28 · **Decimal separator** (`.`): required · **Thousands separator** (empty) · **Insert before number** · **Insert after number** (both empty). The panel shows an example output. |
| **Option list to text** | Text, Lists | Writes the options of an Option list or the countries of a Country list as one text: labels, codes, or both | See [Option list to text](#option-list-to-text). Not offered in imports |
| **Pick input as text** | Text, Lists | Takes one of its inputs, by position, as text | **Index** (0): the first input is 0 · **Default value** (empty), given when there is no input at that index. It counts the node's inputs, not list items — unlike **Pick item from list**: one list connected to it is one input. |
| **Pick item from list** | Lists | Joins all inputs into one list and takes one item, such as the first image | **Index** (0): the first item is 0 · **Output if no item at this index**: No output · Empty value · Specific value (No output); **Output value** for Specific value. It skips inputs that give **No output** or **Empty value**, so they take no position; empty text is an item. |
| **Regular expression** | Text, Code | Matches the text with a regular expression and replaces the match | **Pattern** (required), without the enclosing slashes, such as `[0-9a-z]` or `\s` · **Replacement** (empty), where `$1`, `$2` and so on insert the match's groups, counted from 1 · **Case-insensitive matching** (off) · **Return an empty value if the pattern doesn't match** (off) |
| **Replace text** | Text | Replaces one or more texts | One row per replacement: **Search**, **Case sensitive**, **Match word**, **Pattern is regular expression**, **Replacement**; **Add replacement** adds a row, and the replacements can be pasted from and copied to the clipboard. **Output if no match**: Unchanged input value · No output · Empty value · Specific value (Unchanged input value); **Output value** for Specific value. Here Empty value gives empty text, which an import also stores as cleared. |
| **Round number** | Numbers | Rounds a number to decimal places, or to a price ending such as .99 | **Round**: To nearest · Up · Down (To nearest) · **Round to**: Decimal places · Price ending (Decimal places). **Number of decimals** (2): 0 to 6, for Decimal places. **Ending** (0.99): 0 to 0.99, for Price ending. See [Round number](#round-number) |
| **Shift date** | Date & time | Moves a date later or earlier | **Months** · **Weeks** · **Days** · **Hours** (0 each): whole numbers, negative to move the date earlier. See [Shift date](#shift-date) |
| **Shorten text** | Text | Cuts a text to a maximum length, after a whole word | **Maximum length** (100): a whole number of 1 or more. Under **Options**: **Add an ellipsis (…)** (off). See [Shorten text](#shorten-text) |
| **Sort assets** | Lists, Assets | Joins all inputs into one list and puts its assets in order | **Sort by**: File name · Name (File name) · **Direction**: Ascending · Descending (Ascending). See [Sort assets](#sort-assets) |
| **Split text into list** | Text, Lists | Splits a text into a list at a separator | **Value separator** (`,`; required), which can be several characters or a space. See [Split text into list](#split-text-into-list) |
| **Text template** | Text, Code | Builds text from a template | **Template**: `sources[0]`, `sources[1]` and so on are the inputs, and `record.` followed by an attribute code reads any field · **Per language** (on): applies the template for each language. The template language is [Scriban](/en/channels/templates/language.html); inside the node most `export.*` functions return nothing, and `record._categories` isn't available. |
| **Text to date** | Text, Date & time | Reads a date, or a date and time, from text | The format the text is in: **ISO standard** (the default), such as `2021-10-24` or `2021-10-24T15:30` · **RFC standard**, such as `Sun, 21 Oct 2018 12:16:24 GMT` · **Language-specific**, with **Language** · **Custom pattern**, with **Pattern**. Under **Output conversions**, **Output time zone**. Under **Empty value handling**, **Treat as empty before**: a date before it gives an empty value. Both are [value sources](#value-sources). |
| **Text to hash** | Text | Hashes the text | **Hash algorithm**: MD5 · SHA-1 · SHA-256 · SHA-512 (MD5) |
| **Text to measurements** | Text, Numbers | Reads numbers and their unit from text, such as `20x10x5 cm` | See [Measurement nodes](/en/reference/measurement-nodes.html#text-to-measurements) |
| **Text to number** | Numbers | Reads a number from text | **Decimal separator** (`.`). When the text holds more than the number, it reads the first run of digits, spaces, points, commas and minus signs, so `12 kg` gives 12. When that run isn't a number on its own, as in `ca. 12 kg` or `10 - 20 cm`, it gives **No output**. |
| **Text to URL slug** | Text | Turns a text into the readable part of a web address, such as `Grüne Jacke` to `gruene-jacke` | None. See [Nodes for URLs](#nodes-for-urls) |
| **Text to yes/no** | Text, Yes/no values | Tests the text against a condition and outputs one value if it holds and another if it doesn't | **Operator**: `= (equals)` · `!= (not equal)` · contains · does not contain · starts with · does not start with · ends with · does not end with · is empty · is not empty · matches regex (`= (equals)`) · **Value** (empty) · **Case sensitive** (off). Under **Output**: **True - condition matches** and **False - no match** |
| **Trim whitespace** | Text | Removes whitespace at the start or end, or replaces duplicate whitespace with one space | **Remove whitespace at the start** (on) · **Remove whitespace at the end** (on) · **Replace duplicate whitespace with one space** (off) |
| **Yes/no to text** | Text, Yes/no values | Writes a yes/no value as text | **Output if yes** (`1`) · **Output if no** (`0`) · **Output if empty** (`0`). An empty input gives the text of **Output if no**; **Output if empty** doesn't change that. |

### Missing numbers in Calculate

By default, **Calculate** gives a result only if every input it uses is a number. If one of them isn't, it gives [**No output**](#no-output-and-empty-value). With **Use formula**, it uses only the inputs that [the formula](#formulas-in-calculate) names.

For example, an import divides a supplier's *Stock* by 10, with the **Operation** Divide and the **Value** `10`. If a row has no stock, the product keeps the stock it has.

These inputs count as missing:

- **No output**, **Empty value**, empty text and an empty list
- A text that can't be read as a number, such as `n/a`
- With Add, Subtract, Multiply or Divide, a list with an item that isn't a number
- A measurement set, and the output of [**Text to measurements**](/en/reference/measurement-nodes.html#text-to-measurements). In a feed, choose one measurement of the set in the **Source field** instead
- In a feed, or in [Copy values between attributes](/en/products/copy-values-between-attributes.html), a translatable attribute with all its languages. Choose the field of one language in the **Source field** instead, such as *Description (en-US)*

The number 0 is not missing, and a number with a unit, such as `12 kg`, is read as 12.

**Two settings change the default:**

- **Use 0 for inputs that are missing, empty, or not a number** calculates with 0 instead.
- **Output if the values can't be calculated** gives **Empty value** or a number of your own instead of **No output**. It also applies to a division by 0, to a result that is too large, and to a formula that has no result for the record's values, such as the square root of a negative number, or that gets a list with several values. It doesn't apply to a mistake in the formula itself. **Pick item from list** gives a formula one value of a list.

**A formula can't test whether an input is missing.** If an input that it names is missing, the formula isn't calculated, even if the input stands only in the part of an `if` that isn't used. With **Use 0 for inputs that are missing, empty, or not a number**, `if(b > 0, b, a)` gives the sale price `b`, or the price `a` if there is no sale price. If both are missing, it gives 0.

**In a bulk edit, a product whose read attributes are all empty [keeps its value](/en/products/bulk-edit.html#when-a-product-keeps-its-value)** with either setting, because the nodes don't run.

**Calculate** writes no log entry for a missing number in an import or a feed.

### Formulas in Calculate

With the **Operation** **Use formula**, **Calculate** works out what you write in **Formula**. For example, `Round(a * 1.19, 2)` adds 19% tax to a price and rounds the result to 2 decimals.

**Each input has a letter:** `a` is the first input, `b` the second, and so on up to `z`. **Inputs in the formula**, above the box, lists each letter with its input, such as `a: "Price" (Source field)`. An input after the 26th has no letter, so a formula can't use it.

- **A letter stays with its input.** When you add or delete an input, the app changes the letters in the formula where needed, so it still calculates with the same inputs.
- **A letter without an input is marked in red**, with a message such as *"c" isn't an input of this node.* That also happens when you delete an input that the formula uses. A feed, a dataset and a bulk edit can't be saved or started with it. **Copy values between attributes** and the import from the product list don't stop you: correct it yourself, or the field is left as it is.
- **In a [bulk edit](/en/products/bulk-edit.html#transform-values), a node in the row of an attribute has one input**, `a`. To use another attribute, select **Edit pipeline** and connect it to the node.

**How to write a formula:**

- Write the inputs' letters in lowercase, and the functions exactly as in the [list below](#functions-in-a-formula): `Round` works, `round` and `ROUND` don't.
- Write decimals with a point, and separate the values of a function with commas: `Round(a * 1.19, 2)`. With a decimal comma, `4,95` is two values, and the formula can give a wrong number.
- Write a percentage as a decimal: `a * 0.19`, not `a * 19%`.
- The result must be a number, not a text. A comparison alone, such as `a > 100`, gives no number: use it in `if`. To write a text such as `in stock`, use [**If/then/else**](#ifthenelse) instead of **Calculate**.
- Write each comparison in full: `a > 10 and a < 20`, not `10 < a < 20`, and `a = 1 or a = 2`, not `a = 1 or 2`. These short forms are always true.

| To | Write |
| --- | --- |
| Add, subtract, multiply, divide | `+` `-` `*` `/`. Multiplication and division come first; use parentheses to change that, as in `(a + b) / 2` |
| Get the remainder of a division | `a % 3`: 8 gives 2 |
| Compare, in a condition | `>` `>=` `<` `<=` `=` `!=` (not equal) |
| Combine conditions | `and`, `or`, `not(…)`, as in `if(a > 10 and b > 0, 1, 0)`. `and` comes before `or`; use parentheses to change that |

To raise a number to a power, use `Pow`, not `^`: with `^`, the formula gives a wrong number or none.

[**Test the formula in the Preview**](#test-a-node-in-the-preview) before you run an import or a feed: the app checks the letters, but not whether a function exists or has the right values. A mistake that the node comes to while calculating [leaves the field out](#when-a-node-cant-build-a-value). One in a part of an `if` or `ifs` that isn't used goes unnoticed, so test with values that lead to each part.

### Functions in a formula

These are the functions a formula in **Calculate** can use. Write them in **Formula**, with the **Operation** **Use formula**: `a` and `b` are the node's first and second inputs. Write a function's name exactly as it stands here, separate its values with commas, and write decimals with a point. [Formulas in Calculate](#formulas-in-calculate) lists the operators, such as `+` and `>`.

Each function needs exactly the values shown; `ifs` and `in` take as many as you need.

| Function | What it gives | Example |
| --- | --- | --- |
| `Round(number, decimals)` | The number rounded to 0 to 15 decimals. A half is rounded away from 0 | `Round(a, 2)`: 1.785 gives 1.79 |
| `Ceiling(number)` | The number rounded up to a whole number | `Ceiling(a)`: 12.1 gives 13 |
| `Floor(number)` | The number rounded down to a whole number | `Floor(a)`: 12.9 gives 12, and -12.5 gives -13 |
| `Truncate(number)` | The number without its decimals | `Truncate(a)`: -12.5 gives -12 |
| `Min(number, number)` | The smaller of two numbers | `Min(a, b)`: 80 and 60 give 60 |
| `Max(number, number)` | The larger of two numbers. For three, write `Max(Max(a, b), c)` | `Max(a, 0)`: -4 gives 0 |
| `Abs(number)` | The number without its minus sign | `Abs(a)`: -5 gives 5 |
| `Sign(number)` | -1 for a negative number, 0 for 0, 1 for a positive number | `Sign(a)`: -7 gives -1 |
| `if(condition, then, otherwise)` | One of two numbers, depending on a condition. It can't test for a [missing input](#missing-numbers-in-calculate) | `if(a > 100, 0, 4.95)`: 80 gives 4.95 |
| `ifs(condition, number, condition, number, …, otherwise)` | The number that follows the first true condition, or the last number if none is. With `>`, start with the highest limit | `ifs(a > 100, 0, a > 50, 2.95, 4.95)`: 80 gives 2.95 |
| `in(number, number, number, …)` | Whether the first number is one of the others. Use it as a condition | `if(in(a, 1, 2, 3), 1, 0)`: 2 gives 1 |
| `Pow(number, power)` | The number raised to a power. Use only a whole number as the power: the decimals of another one can be ignored, so `Pow(a, 0.5)` gives 1. For a square root, use `Sqrt` | `Pow(a, 2)`: 3 gives 9 |
| `Sqrt(number)` | The square root | `Sqrt(a)`: 9 gives 3 |
| `Exp(number)` | *e* raised to a power | `Exp(a)`: 0 gives 1 |
| `Ln(number)` | The natural logarithm | `Ln(a)`: 1 gives 0 |
| `Log(number, base)` | The logarithm to a base | `Log(a, 2)`: 8 gives 3 |
| `Log10(number)` | The logarithm to base 10 | `Log10(a)`: 100 gives 2 |
| `Sin(angle)`, `Cos(angle)`, `Tan(angle)` | The sine, cosine or tangent of an angle in radians | `Cos(a)`: 0 gives 1 |
| `Asin(number)`, `Acos(number)`, `Atan(number)`, `Atan2(y, x)` | The angle for a sine, cosine or tangent, in radians | `Acos(a)`: 1 gives 0 |
| `IEEERemainder(number, divisor)` | The difference to the nearest multiple of the divisor, which can be negative. For the usual remainder, use `%` | `IEEERemainder(a, 3)`: 8 gives -1 |

### Extract with regular expression

**Extract with regular expression** gives the first match in the text. If the **Pattern** has a group in parentheses, it gives only what the first group matches:

| The text | **Pattern** | The node gives |
| --- | --- | --- |
| `Weight: 250 g` | `[0-9]+ g` | `250 g` |
| `Weight: 250 g` | `([0-9]+) g` | `250` |
| `Weight: 12.5 g` | `([0-9.,]+) g` | `12.5` |

An empty text stays empty, whatever **Output if no match** is. To replace the match instead, use **Regular expression** or **Replace text**.

### Round number

**Round number** rounds to a number of decimal places, or to a price ending. The result depends on **Round**:

| The number | **Round to** | To nearest | Up | Down |
| --- | --- | --- | --- | --- |
| 24.3719 | Decimal places, 2 | 24.37 | 24.38 | 24.37 |
| 12.5 | Decimal places, 0 | 13 | 13 | 12 |
| -12.5 | Decimal places, 0 | -13 | -12 | -13 |
| 12.40 | Price ending, 0.99 | 11.99 | 12.99 | 11.99 |
| 12.99 | Price ending, 0.99 | 12.99 | 12.99 | 12.99 |
| 12.40 | Price ending, 0.95 | 11.95 | 12.95 | 11.95 |

- **To nearest can lower a price.** To never go below the calculated price, choose **Up**.
- **With a price ending, a number stays as it is if it is negative**, or if rounding would make it negative: 0.30 stays 0.30 with **To nearest** and **Down**.
- **The number of decimals in a feed can vary:** 12.5 rounded to 2 decimals is written as `12.5`, not `12.50`. To always write two, add **Number to text** after the node, and set its **Decimal separator** too.
- **A text is read as a number** with the **Decimal separator** of the import or of the channel's CSV format, and with a point everywhere else; `12 kg` is read as 12. If the text uses another separator, add **Text to number** first and set the separator there. Otherwise the number can be wrong: read with a point, `12,5` becomes 125.
- **A text without a readable number**, such as `n/a`, gives **No output**. Empty text stays empty, so in an import it clears the stored value.

### If/then/else

**If/then/else** checks conditions on its inputs. It gives the **Then output** if they match, and the **Otherwise output** if they don't. For the steps, see the example [Write the sale price while a product is on sale](/en/channels/setup-custom-product-feed.html#write-the-sale-price-while-a-product-is-on-sale).

**Connect every field that a condition or an output needs** to the node, with **Add source**. The node can't read any other field of the record. Its settings name each input by its field and the node it comes from, such as *"Stock" (Source field)*.

You set the conditions as in the product list's [Filter](/en/products/product-list.html#filter): with **Add condition** and **Add group**, combined by AND or OR. For each of the two outputs, you choose what the node gives:

| Output | What the node gives |
| --- | --- |
| **Input value** | The value of the **Input** you choose, unchanged: a list stays a list, and an asset stays an asset. With only one input connected, there is nothing to choose |
| **No output**, **Empty value** | No value; see [No output and Empty value](#no-output-and-empty-value) |
| **Specific value** | The **Output value** you enter: a **Text**, a **Number**, **Yes** or **No** |

Some examples:

| To | Condition | **Then output** | **Otherwise output** |
| --- | --- | --- | --- |
| Write the availability | *Stock* **Greater than** `0` | Text `in stock` | Text `out of stock` |
| Fill an empty short description | *Short description* **Is empty** | Input *Description* | Input *Short description* |
| Ignore a supplier's `-` in an import | *Material* **Equals** `-` | **No output**, to leave the stored value unchanged, or **Empty value**, to clear it | Input *Material* |
| Use one name for a material in a bulk edit | *Material* **Contains** `cott` | Text `Cotton`, which replaces the whole value | Input *Material*, to keep the other materials |

**For a third case, use a second If/then/else.** Connect it to the first one as an input. Then set the first one's **Otherwise output** to **Input value**, and choose the second node as the **Input**.

#### Which conditions an input offers

The type of an input decides its conditions:

| The input | Is compared as | Conditions |
| --- | --- | --- |
| A number or money attribute, or the node **Calculate** or **Round number** | A number | **Equals**, **Not equal**, **Greater than**, **Greater or equal**, **Lower than**, **Lower or equal**, **Is empty** |
| A date attribute | A date | The same six comparisons, with a date you enter, and **Is null**, **Is not null** |
| A yes/no attribute, or the node **Text to yes/no** or **Combine yes/no values** | Yes or no | The switch **Value**: on for yes, off for no |
| An Option list or Country list attribute | Its options or countries | **Includes any of**, **Includes all of**, **Includes none of**, **Is empty**, **Is not empty** |
| The node **Split text into list** | A list of texts | **Includes**, **Does not include**, **In**, **Not in**, **Is empty**, **Is not empty** |
| An **Assets** or **Object reference** attribute | Empty or not | **Is empty**, **Is not empty**. The other conditions of a list are offered too, but they can't find a file or a record by its name: **Includes** never matches, and **Does not include** always does |
| Anything else, such as a text attribute or most other nodes | Text | **Equals**, **Contains**, **Starts with**, **Ends with** and their opposites, **Is empty**, **Is not empty** |

**In an import, every column of the file is compared as text.** To compare a column as a number, add the node **Calculate** between its **Source field** and **If/then/else**, and leave its settings as they are: it then gives the column's number unchanged, and **No output** for a cell [without a number](#missing-numbers-in-calculate).

**In a feed, a field that isn't an attribute of the product itself takes only conditions that text has too**, such as **Equals**. Examples are *Created* and a field of a referenced record, such as *Brand > Founded*. The app offers number and date conditions for such a field, but you can't save the channel with one that text doesn't have, such as **Greater than**. To compare a number, add **Calculate** in between, as in an import.

A condition compares an input with a value you enter, not with another input or with today's date. To compare two numbers, subtract them with **Calculate**, connect the result, and compare it with 0.

#### What a condition matches

The conditions match as they do in a [filter](/en/products/product-list.html#what-a-condition-matches), except on [translatable attributes](#translatable-attributes-in-ifthenelse), and on **Assets** attributes, whose files the node can't count:

- Upper and lower case count as the same.
- **A condition that excludes something also matches an input without a value.** *Material* **Not equal** `Cotton` matches a product without a material, and a yes/no input with **Value** off matches a product that has no value for it.
- **Is empty** matches **No output**, **Empty value**, an empty text and an empty list.

**In a bulk edit, a product whose read attributes are all empty [keeps its value](/en/products/bulk-edit.html#when-a-product-keeps-its-value)**, even if a condition such as **Is empty** matches.

#### Translatable attributes in If/then/else

**If a condition reads a translatable attribute, the node decides for each language on its own.** Take the example that fills an empty short description: a product with an English short description, but no German one, gets its *Short description* in English and its *Description* in German. A language gets no output if none of the attributes that the conditions and outputs use has a value in it.

**The node decides once for all languages** if no condition reads a translatable attribute, or if the product has no value in any language for the translatable attributes that the conditions read. It then gives the output with all its languages.

**In a CSV or Excel feed, a column can stay empty if only one of the two outputs is translatable** and no condition reads a translatable attribute, for example the text `n/a` if *On sale* is yes, and otherwise *Description*. To avoid this, map one output column for each language, and choose the field of that language in the **Source field**, such as *Description (en-US)*.

### Patterns in Join texts

A **Pattern** has placeholders, and the node fills them with its input values, numbered from 0 in input order: `{0}` is the first value, `{1}` the second. With a pattern, the node doesn't use **Separator** and **Maximum length**.

- An input that gives one text takes one number.
- An input that gives **No output**, **Empty value** or empty text also takes one number, and its placeholder is left blank.
- A list takes one number per item, so the values after a longer list get higher numbers. An empty list takes none.

**Apply when the inputs are empty** decides what happens when a placeholder has no value with its number, such as `{1}` when the only input gives one text. An empty list takes no number, so it can cause this. An input that gives **No output**, **Empty value** or empty text can't, because it takes its number: despite the setting's name, its placeholder is left blank either way. With the pattern `{0} / {1}` and one input that gives `Cotton`:

| **Apply when the inputs are empty** | The node gives |
| --- | --- |
| Off (the default) | The **Default value**, or **No output** when that is empty |
| On | `Cotton / ` — the pattern, with `{1}` left blank |

### Split text into list

**Split text into list** splits a text at each **Value separator** that you set in the node. It removes the spaces around each item and leaves out empty items: with `;` as the separator, `red; blue;;green` becomes a list of `red`, `blue` and `green`. A text without the separator becomes a list with one item, and an empty text an empty list. Enter the separator without the spaces around it: with `; `, a semicolon and a space, the example isn't split at `;;`.

To get one item of the list, such as the first, add **Pick item from list**. A field that holds one value and isn't a text, such as a number, needs this node: without it, an import writes the number of items into a number attribute.

What is written if the list is the pipeline's result:

| Where | What is written |
| --- | --- |
| An import into a field that holds a list, such as an Option list | The list |
| An import into a text attribute | One text, with the import's **Value separator** between the items |
| [Copy values between attributes](/en/products/copy-values-between-attributes.html) or a [bulk edit](/en/products/bulk-edit.html#transform-values), into a text attribute | One text, with `\|` between the items |
| A CSV feed | One cell, with the **Value separator** of the channel's format between the items |
| An Excel feed | One cell, with `\|` between the items |
| A JSON feed | A list |

**An import into an Option list doesn't need the node** if the import's **Value separator** is the character between the options: the import then splits the cell itself. Use the node if the column has a different separator, or if other nodes have to change the items one by one.

### Shorten text

**Shorten text** cuts a text after the last whole word that fits into the **Maximum length**. For `Warm winter jacket for men`:

| **Maximum length** | **Add an ellipsis (…)** | The node gives |
| --- | --- | --- |
| 20 | Off | `Warm winter jacket` |
| 20 | On | `Warm winter jacket…` |
| 18 | On | `Warm winter…` |

- The ellipsis counts towards the maximum length. It is added only to a text that was cut.
- If the first word alone is too long, it is cut inside the word.
- An emoji or a letter with an accent counts as one character, and is never cut in half.
- **HTML tags count as text** and can be cut too. For a text with HTML, add [**HTML to text**](#html-to-text) first.

### HTML to text

**HTML to text** gives the text of HTML without its markup. For example, `<p>Soft &amp; warm</p><ul><li>100 % wool</li><li>Made in Italy</li></ul>` becomes three lines:

```text
Soft & warm
100 % wool
Made in Italy
```

- **Each paragraph, heading, line break, list item and table row starts a new line.** The cells of a table row are separated by a space. There are no empty lines, and several spaces become one, except in a `<pre>` element.
- **Codes become characters:** `&amp;` becomes `&`, and `&szlig;` becomes `ß`.
- **A link keeps its text, but not its address.** An image leaves nothing behind, not even its `alt` text.
- **These elements are left out with their content:** `script`, `style`, `template`, `title`, `iframe`, `video`, `audio`, `canvas`, `noscript`, `noembed`, `noframes`, and any element hidden with `display: none` in its `style` attribute.
- **A text without tags** keeps its spaces and line breaks. Only its codes become characters.
- **Tags written as codes aren't removed:** `&lt;p&gt;Soft&lt;/p&gt;` becomes the text `<p>Soft</p>`. To remove them, add the node a second time.

To keep the HTML and only tidy it, use **Clean up HTML** instead.

### Nodes for URLs

| To | Use | Example |
| --- | --- | --- |
| Make a readable part of a web address from a name | **Text to URL slug** | `Grüne Jacke, Größe 42` becomes `gruene-jacke-groesse-42` |
| Put a text into a URL | **Encode text for URL** | `Größe & Farbe/rot` becomes `Gr%C3%B6%C3%9Fe%20%26%20Farbe%2Frot` |
| Add parameters to a whole URL | **Add URL parameters** | With the parameter `utm_source` and the value `newsletter`, `https://shop.example/jacket?size=42#reviews` becomes `https://shop.example/jacket?size=42&utm_source=newsletter#reviews` |

**Text to URL slug** writes lowercase letters, digits and hyphens:

- `ä`, `ö`, `ü` and `ß` become `ae`, `oe`, `ue` and `ss`, whatever the language is. Other Latin letters with an accent lose it: `Crème brûlée` becomes `creme-brulee`.
- Apostrophes are left out. Spaces, punctuation and other characters between two words become one hyphen.
- Letters of other scripts, such as Cyrillic or Greek, stay in their script.

**Encode text for URL** is for one part of a URL, such as a parameter's value. Don't use it on a whole URL: it also encodes `:`, `/` and `?`.

**Add URL parameters** adds the parameters at the end of the URL, but before a `#`:

- **A parameter that the URL already has is replaced,** and the new one is added at the end. Upper and lower case count as different: `ref` doesn't replace `Ref`.
- **Enter names and values as plain text.** The node encodes them: `e mail` becomes `e%20mail`.
- **Every record gets the same values.**
- The node doesn't check that its input is a URL. An empty input stays empty.

**To add a value that differs for each record**, such as the SKU, use **Join texts** instead. This works for URLs without a `#`:

1. Connect the URL to **Join texts** as its first input.
2. Connect the SKU to **Encode text for URL**, and that node to **Join texts** as its second input.
3. In **Join texts**, set the **Pattern** to `{0}?sku={1}`, or to `{0}&sku={1}` if the URLs already have parameters.

**If a record can be without a URL**, the pattern gives `?sku=` and the SKU even then. To leave the field empty instead:

1. Add [**If/then/else**](#ifthenelse) after **Join texts**.
2. Select **Add source** beside **Join texts**, and choose the URL's field in the new **Source field**.
3. In **If/then/else**, set the condition that the URL's field **Is empty**.
4. Set **Then output** to **No output**.
5. Set **Otherwise output** to **Input value**, and choose the input that ends in *(Join texts)*.

### Option list to text

**Option list to text** writes the value of an [Option list](/en/concepts/option-lists.html) or [Country list](/en/concepts/country-lists.html) attribute as one text. Use it to write one field of a feed in its own format, language or separator, whatever the attribute's or the feed's setting for Option lists and Country lists is. For the steps, see [Write one Option list or Country list its own way](/en/channels/setup-custom-product-feed.html#write-one-option-list-or-country-list-its-own-way).

**Where it is offered:** in a channel's feed, in [Copy values between attributes](/en/products/copy-values-between-attributes.html#change-values-on-the-way) and in a bulk edit's [**Transform value**](/en/products/bulk-edit.html#transform-values). Imports and data sources don't offer it, because a file's column has no options to look up.

**Connect the attribute's own field directly to the node:** a **Source field** set to the attribute, such as *Color* or *Color (code)*, with no other node between them. The node reads its first input only.

| Setting | What it does |
| --- | --- |
| **Format** | What is written for each option: **Label** (the default), **Code** or **Code (label)**. For a Country list, the choices are **Name**, **Code** and **Code (name)**. |
| **Language** | The language of the labels or names. A new node starts with your account's [default language](/en/concepts/languages.html), if it has one, and keeps its language if you change the default later. Not shown for **Code**, or if the Option list isn't translatable. |
| **Value separator** | The text between two options (`\|` by default), written exactly as you enter it, spaces included. It can't be empty. The **Value separator** of a channel's CSV format doesn't change it. Not shown if the attribute's **Maximum count** is 1. |

For example, a product's *Color* holds the options `navy` and `sand`. In German, `navy` has the label *Dunkelblau*, and `sand` has no label. Its *Markets* are Germany and Switzerland. With a comma and a space as the **Value separator**, the node writes:

| **Format** | *Color*, in German | *Markets*, in English |
| --- | --- | --- |
| **Label** or **Name** | `Dunkelblau, sand` | `Germany, Switzerland` |
| **Code** | `navy, sand` | `DE, CH` |
| **Code (label)** or **Code (name)** | `navy (Dunkelblau), sand` | `DE (Germany), CH (Switzerland)` |

- An option without a label in the language is written as its code. The node doesn't use its label in another language.
- The options are in the order the product holds them.
- A JSON feed gets one text too, not a list.
- **An import can't read Code (label) or Code (name) back:** it doesn't read `navy (Dunkelblau)` as an option. To import the values again, export the attribute itself.

**To test it in the [Preview](#test-a-node-in-the-preview),** enter codes, not labels: one code as **Text**, or several as **List of texts**, one per line. The Preview writes them with the labels or names of the connected attribute.

#### When the node can't use its input

If the node is connected to something it can't read, its settings say what is wrong. In a feed, you can't save the channel until you fix it:

| Connected to the node | What to do |
| --- | --- |
| Another node, such as **Trim whitespace** | Connect the attribute's field directly to **Option list to text**. |
| A **Static value** | Connect the attribute's field instead. |
| A field with only the labels or names, such as *Color (label, de-DE)* | Connect *Color* instead, and choose the language in the node. |
| An Option list or Country list of a referenced record | Connect an attribute of the product itself or, in a custom entity feed, of the record itself. The node can't read a referenced record. |
| Any other field, or nothing | Connect the field of an Option list or Country list attribute. |

If a feed's run can't write the text, the record [has no value for the field](#when-a-node-cant-build-a-value), and the log file says why:

| The log file says | What to do |
| --- | --- |
| *"Option list to text" can't tell which attribute this value comes from.* | Connect the attribute's field directly to the node. |
| *"Option list to text" has no language to write the labels in.* For a Country list: *to write the names in.* | Choose a **Language** in the node. |
| *"Option list to text" is set to the language ‹language›, which isn't one of the account's languages.* | Choose another **Language** in the node. A channel with such a node can still be saved. |

### Date to text

**Date to text** writes a date as text in its own format. Use it to write one column of a feed differently from the feed's other dates: see [Write one date its own way](/en/channels/setup-custom-product-feed.html#write-one-date-its-own-way).

For December 14, 2026, 13:45, it writes:

| **Date format** | The text |
| --- | --- |
| **ISO date** (the default) | `2026-12-14` |
| **ISO date and time** | `2026-12-14T13:45:00` |
| **ISO date with offset** | `2026-12-14+00:00` |
| **ISO date and time with offset** | `2026-12-14T13:45:00+00:00` |
| **RFC 1123 date and time** | `Mon, 14 Dec 2026 13:45:00 GMT` |
| **Custom pattern**, with the **Pattern** `dd.MM.yyyy` | `14.12.2026` |
| **Custom pattern**, with the **Pattern** `dddd, d MMMM yyyy` | `Monday, 14 December 2026` |

- **Upper and lower case matter in a pattern:** `MM` is the month, `mm` the minutes. The letters are the same as in an import's [Date format](/en/import/import-products.html#date-format).
- **The names of months and weekdays are in English,** whatever your account's languages are.
- **The offset is always `+00:00`.** The node has no time zone setting, and writes the date and time of a **Date** attribute as they are stored.
- **The result is text:** a CSV channel's **Date format** doesn't change it, and an Excel feed gets a text cell, not a date cell.

If the node can't use a pattern, such as `'today'`, which contains no part of a date, its settings say so under **Pattern**. You can't save a channel or data source until you correct it.

### Shift date

**Shift date** adds months, weeks, days and hours to a date. A negative number moves the date earlier. The node adds the months first, then the weeks, the days and the hours:

| Date | Settings | Result |
| --- | --- | --- |
| December 14, 2026 | **Days** `3` | December 17, 2026 |
| December 14, 2026 | **Weeks** `-2` | November 30, 2026 |
| January 31, 2027 | **Months** `1` | February 28, 2027 |
| January 31, 2028 | **Months** `1` | February 29, 2028 |
| January 31, 2027 | **Months** `1`, **Days** `1` | March 1, 2027 |

**A month is a calendar month.** If the new month is too short to have the day, the result is its last day. To move a date by a year, enter 12 months.

**The result is a date:**

| Where | What is written |
| --- | --- |
| An import into a **Date** attribute | The date |
| A CSV feed | The date in the channel's **Date format** |
| An Excel feed | A date cell |
| A JSON feed | `{"_type":"localdatetime","value":"2026-12-17T00:00:00.000"}`, without the offset that a **Date** attribute has there |

To write the date in another format, add **Date to text** after the node. For the steps in a feed, see [Write one date its own way](/en/channels/setup-custom-product-feed.html#write-one-date-its-own-way).

### What Date to text and Shift date read

**Date to text** and **Shift date** read their input like this:

| The input | How it is read |
| --- | --- |
| A **Date** attribute, a date from another node, or an Excel cell formatted as a date | As it is |
| Text in an import's file | With the import's [Date format](/en/import/import-products.html#date-format) |
| A text attribute, in a feed, in [Copy values between attributes](/en/products/copy-values-between-attributes.html) or in a bulk edit | As an ISO date, such as `2026-12-14`. For any other format, add **Text to date** first: without it, `03.04.2026` is read as March 4 |
| Text with an offset, such as `2026-12-14T00:30:00+01:00` | Converted to UTC, which can change the day: here to December 13, 23:30 |
| A number | As seconds since January 1, 1970. So an Excel date in a cell formatted as a number becomes a date in 1970: format the cell as a date |
| A list, or a translatable attribute | Each item, or each language, on its own. An item that isn't a date is left out. In a bulk edit, the attribute then [keeps its whole list](/en/products/bulk-edit.html#when-a-product-keeps-its-value) |

**If the input can't be read as a date, the nodes give [No output](#no-output-and-empty-value)**, and so does **Shift date** if the result is outside the years 1 to 9999. In a feed the field is then empty, and an import or a copy leaves the stored value unchanged. The log file has no entry for it. A [bulk edit](/en/products/bulk-edit.html#when-a-product-keeps-its-value) also keeps the value, but its log file has an entry.

**In an import, an empty cell of a CSV file doesn't clear the stored value** if one of these nodes reads it: the node gives **No output**. An empty cell of an Excel file does clear it.

### Lists of assets

**Keep first items**, **Sort assets** and **Filter assets by file type** shorten, sort and filter the files of an **Assets** attribute. **Keep first items** shortens any other list too. Each node gives a list on, so you can put one after another. The order of the nodes matters: to get the first two JPEGs, filter first, then keep the first 2 items.

- The nodes delete no assets. Only the list changes.
- In a translatable attribute, each language's list is handled on its own. **Pick item from list** and **Join lists** do that in a [bulk edit](/en/products/bulk-edit.html#transform-values), and anywhere after **Split text into list**. Elsewhere, when a **Source field** gives them a whole translatable attribute, they take all its languages together as one item. To keep one file for each language there, use **Keep first items** with `1`.
- **No output** stays **No output**, and an empty list stays an empty list.

#### A cell with several URLs

**In an import, a cell with several URLs is a list for Keep first items, Sort assets and Filter assets by file type**, split at the **Value separator** of the import's **Data format**, if the field it is mapped to holds a list. For **Pick item from list** and **Join lists**, it is a list only if the field is an **Assets** attribute. For all other nodes, the cell is one text. An import downloads only the URLs that the last node gives on: see [Import only some of a column's files](/en/import/import-products.html#import-only-some-of-a-columns-files).

**The [Preview](#test-a-node-in-the-preview) doesn't split a text.** To test one of these nodes with several files, choose **List of texts** and enter one file name or URL per line.

#### Sort assets

Upper and lower case count as the same, and numbers count as numbers: in ascending order, `image2.jpg` comes before `image10.jpg`. Assets with the same name keep their order.

**Name** is the name shown on the asset, and **File name** is in its details. They are usually the same. In an import, both choices sort by the file name at the end of the URL.

#### Filter assets by file type

**File types** offers two groups and eleven types:

| File type | What it covers |
| --- | --- |
| **Any image** | Every image format, SVG included, but not Illustrator, EPS and Photoshop files |
| **Any video** | Every video format |
| **JPEG (.jpg)**, **PNG**, **WebP**, **GIF**, **SVG**, **TIFF (.tif)**, **PDF**, **MP4**, **Illustrator (.ai)**, **EPS**, **Photoshop (.psd)** | That format |

**Where the type comes from:** for a stored asset, it is the file type stored with it. If that doesn't tell the type, the ending of the file name decides. In an import the files aren't downloaded yet, so the ending of the URL decides, such as `.jpg`. Anything after a `?` is ignored.

**An asset whose type isn't known** is left out with **Only the file types chosen**, and kept with **All except the file types chosen**.

**If no asset is left**, the node gives an empty list. If no other node follows, or only **Keep first items**, **Sort assets**, another **Filter assets by file type** or an **If/then/else** that gives the list on unchanged, the field ends up as follows:

| Where | The field |
| --- | --- |
| An import into an **Assets** attribute | Is cleared |
| A channel's feed | Is empty |
| [Copy values between attributes](/en/products/copy-values-between-attributes.html#change-values-on-the-way) | Keeps its value |
| A [bulk edit](/en/products/bulk-edit.html#when-an-assets-attribute-is-cleared) | Is cleared if it is an **Assets** attribute, and otherwise keeps its value |

To keep the field from being cleared or left empty, select **Keep all assets if none would be left**: the node then passes on its list unchanged.

### Value sources

Each field of **Build price**, and **Output time zone** and **Treat as empty before** of **Text to date**, says where its value comes from:

| Choice | The value |
| --- | --- |
| **No value** | None |
| **Constant value** | What you type or pick beside it |
| **Input value** | One of the node's inputs, by **Input number**. Here the first input is **1** — unlike **Pick item from list**, **Pick input as text** and **Join texts**, which count from 0 |

## Test a node in the Preview

**Preview**, under a node's settings, shows what the node gives for test inputs you type. Nothing you enter there is saved, and nothing is imported or exported. Every node has one except the two sources.

Each input connected to the node has a row, named after the node it comes from; a node with nothing connected has one row, **Input**. For each row, choose what it gives the node:

| Test input | What to enter |
| --- | --- |
| **Text** (the default) | The text. Leave it empty for empty text |
| **List of texts** | One item per line. A blank line is no item; leave it all empty for an empty list |
| **No output** | Nothing — the input gives no output |
| **Empty value** | Nothing — the input gives an empty value |
| **Number**, **Measurements** | On the first row, when its Source field has a unit — see [Measurement nodes](/en/reference/measurement-nodes.html#preview) |

A row fed by a Source field also says what that field gives when the record doesn't have it: *If "‹field›" is missing, Source field gives No output.* — or *gives Empty value.* when **Return empty value if field is missing** is ticked. For a node that reads other fields of the record, such as **Text template** or **JavaScript**, add them under **Record (optional)**, one per line: `color: red`.

**Output** names what the node gives:

| Output | What it says |
| --- | --- |
| **No output** | *In an import, this leaves the field's stored value unchanged.* |
| **Empty value** | *In an import, this clears the field's stored value.* |
| **Empty text** | *In an import, this clears the field's stored value, and a JSON export writes it as "".* |
| **Empty list** | *In an import, this clears the field's stored value, and a JSON export writes it as [].* |
| **List of 3 items** | The items, one per line. An empty item reads *Empty text* or *Empty value* |
| The value itself | — |

Changing the node's settings keeps your test inputs, so you can switch **Output if no match** from **No output** to **Empty value** and watch the output change.

**The Preview reads numbers and dates with fixed settings**: a decimal point, ISO dates, and no account language. It does not use your import's **Data Format** or a channel's settings. So a number with a decimal comma, or a date written the way your language writes it, can come out differently in the Preview than in your import. Type test numbers with a decimal point, and test dates in ISO format, such as `2026-10-24`.

## When a node can't build a value

A node that can't build a value leaves **that field** out of the record. The rest of the record is written, and the run goes on. In an import the value stored before stays; in a feed the record has no value for the field. That happens when:

- a [JavaScript node's script fails](/en/reference/javascript-node.html#when-a-script-fails) — wherever it is in the pipeline, the nodes after it don't run. A script whose result can't be used is the exception: the node after it gets that error as its input, as below;
- **Calculate** comes to a mistake in its formula, such as a function that doesn't exist, whatever you choose under **Output if the values can't be calculated**;
- **Calculate** [can't calculate a result](#missing-numbers-in-calculate), such as for a division by 0, and **Output if the values can't be calculated** is left at **No output**. A [missing number](#missing-numbers-in-calculate) is not one of these cases;
- a node gets another node's error as its input, and can't do anything with it;
- a node gets a value of a type it can't take. A feed's log entry begins *Couldn't use a value because a node can't take it. Check the source data and the node's settings.*; an import's says *This value couldn't be converted for this field. Check the value in the file and the field's mapping, and import again.*

A value that **Date to text** or **Shift date** can't read as a date is not one of these cases: see [What Date to text and Shift date read](#what-date-to-text-and-shift-date-read).

The run's step counts them. An import's step ends, for example, *products.csv: imported — 4,812 records created; 12 values that the field processing pipeline couldn't build — see the log file*. A feed's step reads *Created feed "‹feed›" with warnings. 1,200 records written, 12 values that the field processing pipeline couldn't build — see the log file for details*.

The step's log file has an entry per value, naming the field, and the record: by its row in an import, by its identifier in a feed. Its message says why — see [reading a log file](/en/troubleshooting/background-jobs.html#reading-a-log-file). The measurement nodes' own messages are listed on [Measurement nodes](/en/reference/measurement-nodes.html#when-a-value-is-refused).

## Related articles

- [Columns that hold file URLs](/en/import/import-products.html#columns-that-hold-file-urls) — import images and other files
- [JavaScript node](/en/reference/javascript-node.html) — the script, its limits, and every message about a failed script
- [Measurement nodes](/en/reference/measurement-nodes.html) — read, convert and write measurements and their units
- [Option lists](/en/concepts/option-lists.html) and [Country lists](/en/concepts/country-lists.html) — the attributes that **Option list to text** reads
- [Price lists](/en/concepts/price-lists.html) — how **Build price** finds or creates a price list
- [Import or delete products from a file](/en/import/import-products.html) — the import's **Map columns** step
- [Data sources](/en/import/data-sources.html) — a dataset's **Mapping** tab
- [Custom product feeds](/en/channels/setup-custom-product-feed.html) — a feed's fields, and examples with **If/then/else** and **Date to text** step by step
