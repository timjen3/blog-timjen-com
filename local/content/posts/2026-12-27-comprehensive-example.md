---
title: Comprehensive example
description: Everything a post can do, for reference while writing.
---

Each section shows one feature. Read this post's source file alongside it to see how each is written.

This post has a `description`, so the home page shows that. Without one, it would show the first paragraph.

## Headings

The post title comes from the front matter, so headings in the body start at level 2.

### Level 3

#### Level 4

##### Level 5

###### Level 6

### Custom anchor {#my-anchor}

Anchors are generated from the heading text. Set one yourself to keep links working if the heading is reworded.

## Text

**Bold**, *italic*, ***both***, ~~strikethrough~~, and `inline code`.

HTML covers what markdown lacks: <kbd>Ctrl</kbd> + <kbd>C</kbd>, H<sub>2</sub>O, x<sup>2</sup>, and <mark>highlighted text</mark>.

"Straight quotes", -- dashes, and ... are converted to typographic ones. A backslash keeps \*special characters\* literal, and one at the end of a line\
forces a line break.

Footnotes are numbered automatically[^note] and can be reused.[^note]

[^note]: Footnotes always appear at the end of the post, wherever they are written.

## {{< icon "chart-column" >}} Icons

Use any icon from [Lucide](https://lucide.dev/icons) by name, in headings or in text: {{< icon "database" >}} {{< icon "server" >}} {{< icon "coffee" >}}

```text
{{</* icon "chart-column" */>}}
```

A misspelled name stops the deploy.

## :bar_chart: Emojis

Type an emoji directly 🎉 or use its code, as in `:tada:` :tada:. The [full list of codes](https://gohugo.io/quick-reference/emojis/) is in Hugo's documentation.

## Links

- Another post, by file name: [this post](2026-12-27-comprehensive-example.md)
- A heading in this post: [Custom anchor](#my-anchor)
- A heading in another post: [add the anchor to the file name](2026-12-27-comprehensive-example.md#my-anchor)
- An external site: [Hugo](https://gohugo.io)
- A bare address: <https://gohugo.io>
- A shared address, defined once and used by name: [Hugo's documentation][docs]

A link to a missing post stops the deploy.

[docs]: https://gohugo.io/documentation/

## Lists

- Bulleted item
  - Nested item

1. Numbered item

   An indented paragraph or code block stays part of the item.

2. Next item

- [x] Finished task
- [ ] Open task

Term
: Its definition

## Quotes and callouts

> A quote.
>
> > A quote inside a quote.

> [!NOTE]
> Background worth knowing.

> [!TIP]
> A better way to do something.

> [!IMPORTANT]
> Something needed to succeed.

> [!WARNING]
> Something that can go wrong.

> [!CAUTION]
> Something that can cause damage.

> [!NOTE] Custom title
> Any callout can replace its default title.

## Code

Name the language to get syntax highlighting:

```python
def count_lines(path: str) -> int:
    """Return the number of lines in a file."""
    with open(path) as file:
        return sum(1 for _ in file)  # reads one line at a time
```

Number the lines, or highlight some of them:

```bash {linenos=true hl_lines=[2]}
cd blog-timjen-com
bash scripts/serve.sh
```

Show a change:

```diff
- timeout: 30
+ timeout: 60
```

Use a longer fence to show a code block's own markup:

````markdown
```text
Plain text, no highlighting
```
````

## Diagrams

A `mermaid` code block is drawn as a diagram. [Mermaid's documentation](https://mermaid.js.org/intro/) covers the many other types.

```mermaid
flowchart LR
  write[Write a post] --> preview{Looks right?}
  preview -- yes --> deploy[Deploy]
  preview -- no --> write
```

```mermaid
sequenceDiagram
  Browser->>GitHub Pages: Request a post
  GitHub Pages-->>Browser: HTML
```

A mistake in a diagram does not stop the deploy, so check diagrams in the preview.

## Tables

Colons set the alignment. Cells can contain other formatting.

| Left | Center | Right |
| :--- | :---: | ---: |
| `code` | **bold** | 1 |
| [link](#links) | a \| b | 100 |

## Embedded data

Files under `assets/data/` are embedded with a shortcode, which also adds a link to the file:

```text
{{</* data "my-first-post/file.csv" */>}}
```

A CSV file becomes a table:

{{< data "comprehensive-example/http-status.csv" >}}

Any other text file becomes a code block. Folders can be nested, and this file is in a `config` subfolder:

{{< data "comprehensive-example/config/service.yaml" >}}

A missing file stops the deploy.

## Images

Paths start from `assets/`. The text in brackets describes the image for people who can't see it, and the optional quoted text is a tooltip.

![Markdown goes into Hugo, which produces HTML](/images/comprehensive-example/flow.svg "How a post is built")

An image can also be a link:

[![Hugo build steps, linked to the Hugo site](/images/comprehensive-example/flow.svg)](https://gohugo.io)

A missing image does not stop the deploy, so check images in the preview.

## Collapsible sections

<details>
<summary>Show details</summary>

Leave blank lines around the content so that **markdown** works inside.

</details>

## Dividers

Three dashes on their own line:

---
