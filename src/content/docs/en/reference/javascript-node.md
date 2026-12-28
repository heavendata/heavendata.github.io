---
title: "JavaScript node"
description: "The JavaScript node of the field processing pipeline: the convert function, what it receives and may return, the limits a script runs within, every message about a failed script and what to do, and what happens to the field when a script fails."
sidebar:
  order: 7
---

The **JavaScript** node runs a function you write on a field's value. Your script defines a function named `convert`; the node calls it once per value, with the value and the record, and gives on what it returns. Each call has 150 ms, 100 statements and 1 MB of memory. It is offered in imports and in channel feeds alike, under **Code** in **Add node** — how to open a pipeline and add a node is on [Field processing pipeline nodes](/en/reference/pipeline-nodes.html#how-a-pipeline-works).

**To choose a value by a condition**, such as the sale price while a product is on sale and otherwise the price, use the node [If/then/else](/en/reference/pipeline-nodes.html#ifthenelse) instead of a script.

**These jobs on a text or a number have a node of their own:**

| To | Use |
| --- | --- |
| Round a number, also to a price ending such as .99 | [**Round number**](/en/reference/pipeline-nodes.html#round-number) |
| Get a part of a text with a regular expression | [**Extract with regular expression**](/en/reference/pipeline-nodes.html#extract-with-regular-expression) |
| Add leading zeros | [**Fill text to length**](/en/reference/pipeline-nodes.html#nodes) |
| Split a text into a list | [**Split text into list**](/en/reference/pipeline-nodes.html#split-text-into-list) |
| Remove HTML tags | [**HTML to text**](/en/reference/pipeline-nodes.html#html-to-text) |
| Shorten a text without cutting a word | [**Shorten text**](/en/reference/pipeline-nodes.html#shorten-text) |
| Make a URL slug, encode a text for a URL, or add parameters to a URL | [**Text to URL slug**, **Encode text for URL** and **Add URL parameters**](/en/reference/pipeline-nodes.html#nodes-for-urls) |

## The script

The node has one setting, **Script**. It must define a function named `convert`:

```js
function convert(input, record) {
  if (input === undefined) {
    return undefined;
  }
  if (!record.isNotEmpty('color')) {
    return input;
  }
  return input + ' ' + record.get('color');
}
```

With `T-Shirt` as the input and `red` in the record's `color` attribute, it gives `T-Shirt red`; with `color` missing or empty, `T-Shirt`. With no input it gives **No output**, so an import leaves the field's stored value as it is. The example works on text: for a value per language, read one language first, as in `input.get('en-US')`.

A new node starts with a script that gives its input on unchanged — two comment lines, then `function convert(input, record) { return input; }`.

### What `convert` receives

**`input`** is the value of the node's **first** input. Connect one input: further inputs are not passed to the script. To use another field as well, read it from `record`.

| The input | `input` is |
| --- | --- |
| Text | a string |
| A number | a number |
| A yes/no value | `true` or `false` |
| A date | a `Date`, in UTC: see [Dates](#dates) |
| A list | an array, whole — so `input.map(…)` and `input.filter(…)` work. An empty item in it is `null` |
| A value per language | an object; `input.get('en-US')` gives the text of one language |
| A measurement set | an object with one number per measurement, by its code: `input.height` |
| No output, or an empty value | `undefined` — the script can't tell the two apart |

**`record`** is the whole record the field belongs to:

| Call | Gives |
| --- | --- |
| `record.get('color')` | The value of the field `color`; `null` when it is an empty value, `""` when it is empty text, and `undefined` when the record doesn't have it |
| `record.has('color')` | `true` when the record has the field, even with an empty value |
| `record.isNotEmpty('color')` | `true` when the record has the field and it isn't empty |

A custom attribute is read by its attribute code, as in `record.get('color')`.

### What `convert` may return

| Return | The node gives |
| --- | --- |
| A string, a number, `true` or `false`, a `Date` | That value. For a `Date`, see [Dates](#dates) |
| A value per language that the script received, as `input` or from `record` | That value, unless it holds [assets](#assets). A script can pass one on, but can't build one |
| An array of these | A list. An `undefined` item is left out; a `null` item is an **Empty value** in the list |
| `undefined`, or no `return` | **No output** — an import leaves the stored value unchanged |
| `null` | **Empty value** — an import clears the stored value |
| An asset, or a list with an asset in it | An error: see [Assets](#assets) |
| Any other object | An error: see [Couldn't use the script's result](#messages-about-a-failed-script) |

When a script has nothing to give, return `undefined` to keep what is stored, and `null` only to clear it on purpose. To check which one a script gives, [test the node in the Preview](/en/reference/pipeline-nodes.html#test-a-node-in-the-preview): give it **No output** as its input and read **Output**.

### Dates

**A script's time zone is UTC.** A **Date** attribute has no time zone, so its stored date and time reach the script as a time in UTC: May 1, 2026 is `2026-05-01T00:00:00.000Z`. `input.getDate()` and `input.getUTCDate()` both give `1`. A `Date` you return gives on the date and time it has in UTC.

In an import, a date in a CSV file reaches the script as the text in the cell. To get a `Date`, add the node **Text to date** before the script, and choose the format the dates in the file are in. An Excel cell formatted as a date reaches the script as a `Date`.

If the date only has to become text, use the node [Date to text](/en/reference/pipeline-nodes.html#date-to-text) instead of a script. To make it part of a longer text, write it with `toISOString()`:

```js
function convert(input, record) {
  if (input === undefined) {
    return undefined;
  }
  return 'Available from ' + input.toISOString().slice(0, 10);
}
```

With May 1, 2026 as the input, it gives `Available from 2026-05-01`.

### Assets

**A script can't return assets**, not even the ones it received. In a feed, the log file then says [*Couldn't use the script's result*](#messages-about-a-failed-script). A [bulk edit](/en/products/bulk-edit.html#when-a-product-keeps-its-value) or a [copy](/en/products/copy-values-between-attributes.html#change-values-on-the-way) keeps the attribute's value, and its log file lists the product with a message of its own.

To change the files of an **Assets** attribute, use these nodes instead:

| To | Use |
| --- | --- |
| Keep only the first files | **Keep first items** |
| Put the files in order by name or file name | **Sort assets** |
| Keep or leave out file types, such as PDF | **Filter assets by file type** |
| Take one file | **Pick item from list**. For a [translatable attribute](/en/reference/pipeline-nodes.html#lists-of-assets), **Keep first items** with `1` |

Their settings are in the [table of nodes](/en/reference/pipeline-nodes.html#nodes).

In an import, a column of file URLs is text until the files are downloaded, so a script can change the URLs. A cell with several URLs reaches the script as one text.

## Limits

Loading the script, and each call to `convert`, run within three limits:

| Limit | What reaches it |
| --- | --- |
| **150 ms** | The time the call takes, from start to finish. A busy server counts too, so a script close to the limit can fail one run and pass the next |
| **100 statements** | Each statement the script runs counts, including those inside a loop or a function: a `for` loop over 100 list items reaches it |
| **1 MB of memory** | Large arrays and long strings built while the call runs |

The limits are per value, not per run. Work that needs more than they allow — a long lookup table, a loop over every item of a long list — belongs in other nodes: **Replace text** maps values to values, and **Pick item from list** takes one item of a list.

## Messages about a failed script

When a script fails, the message says why. A run's log file shows it with the value it failed on.

| Message | What happened | What to do |
| --- | --- | --- |
| *Couldn't load the script. It has an error on line 3: ‹what the error is›. Fix the script and try again.* | The script can't be read — a syntax error, or an error in code outside any function | Fix the line it names |
| *Couldn't run the script. It has no function named convert(). Add one that returns the field's value.* | No function `convert` is defined, or it is spelled differently | Name the function `convert` |
| *Couldn't run the script. It stopped with an error on line 5: ‹the error's message›. Fix the script and try again.* | `convert` threw an error, or one was raised while it ran, such as reading a property of `undefined`. Without a line, the message reads *It stopped with an error: ‹message›.* | Fix the line it names. Check for `undefined` before using `input` or `record.get(…)` |
| *Couldn't run the script. It took longer than 150 ms. Make it do less per value, or try again later.* | The call reached the time limit | Make the script do less. If it is close to the limit, a later run may pass |
| *Couldn't run the script. It ran more than 100 statements. Make it do less per value.* | The call reached the statement limit | Loop over fewer items, or do the work in other nodes |
| *Couldn't run the script. It used more than 1 MB of memory. Make it do less per value.* | The call reached the memory limit | Build smaller arrays and strings |
| *Couldn't use the script's result. convert() returned a type a field can't hold. Return text, a number, true or false, a date, or a list of these.* | `convert` returned an object, an [asset](#assets), or something else no field can hold | Return one of the types it names. In an import's log file, this one reads *This value couldn't be converted for this field. Check the value in the file and the field's mapping, and import again.* |
| *Couldn't run the script because of a problem on our side. Try again later, or contact support with reference ‹reference›.* | The fault is ours, not your script's | Run it again. If it happens again, contact support and quote the reference |

## When a script fails

**The field is left out of the record**, as for any node that can't build a value — see [when a node can't build a value](/en/reference/pipeline-nodes.html#when-a-node-cant-build-a-value). The nodes after the JavaScript node don't run, so a field is never built from what was left after a failed script. The one exception is *Couldn't use the script's result*: the node after it gets that error as its input, and the field is left out where that node can't do anything with it. For each item of a list that can't be used, a JSON feed writes an error object in its place.

The log file has an entry per value for a script that failed while it ran, with the message from the table above — and **one entry per field** for a script that couldn't be loaded, with the number of records it affected, such as *Affected 1200 records.* — the script failed the same way for every one of them.

How to open the log file is in [reading a log file](/en/troubleshooting/background-jobs.html#reading-a-log-file).

### In the Preview

The node's **Preview** runs the script on your test inputs, with the same limits, so a failing script shows there before it reaches an import or a feed. For a script that fails, **Output** says *Couldn't preview the node.*, then why, such as *The script stopped with an error on line 5.*, and what to do. The wording differs a little from the messages in the table above, which are the log file's.

The Preview has no date among its test inputs: `2026-05-01` typed there reaches the script as text, so a script that calls a `Date` method fails.

## Related articles

- [Field processing pipeline nodes](/en/reference/pipeline-nodes.html) — every node, No output and Empty value, and the Preview
- [Background jobs](/en/troubleshooting/background-jobs.html) — a run's steps and its log files
