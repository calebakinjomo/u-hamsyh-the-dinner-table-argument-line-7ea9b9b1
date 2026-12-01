# The Dinner Table Argument Line

[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/calebakinjomo/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/calebakinjomo/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

Entry for the [make.fun bounty "The Dinner Table Argument Line"](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1): one plain-text sentence stating an unpopular food opinion that could spark an argument at any dinner table.

> The heel of the loaf is the best slice, and the middle slices are just soft filler for people afraid of crust.

`main.ts` writes the entry to `/output/entry.txt`. It gates the text first
(code-point length 1–180 chars, UTF-8 byte length 1–180 bytes, single line,
no leading or trailing whitespace, not only whitespace) and then reads the
file back and compares it byte-for-byte against the entry.

Run it with Node 22.18 or later:

```sh
node main.ts
```
