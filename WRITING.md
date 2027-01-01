# Writing guide

How to write and publish blog posts. How the site itself works is in [README.md](README.md).

To see only the files you need for writing, choose **File > Open Workspace from File...** in VS Code and pick `writing.code-workspace`.

## Add a post

Create a `.md` file in `content/posts/`, named with the date and a few lowercase words joined by hyphens:

```text
content/posts/2026-12-27-my-first-post.md  ->  blog.timjen.com/posts/my-first-post/
```

Start it with a title, then write:

```markdown
---
title: My first post
---

The first paragraph is the summary on the home page.
```

The home page and the sidebar pick it up automatically.

These lines are optional, under `title`:

- `description: ...` replaces the first paragraph as the summary.
- `draft: true` keeps the post off the blog until you remove it.

The date isn't part of the address, so you can change it without breaking links. Changing the words after it does break them. A post with a future date is not published until a deploy runs on or after that date, so push again or run the deploy by hand once the date arrives.

## Write the post

The [comprehensive example](local/content/posts/2026-12-27-comprehensive-example.md) shows everything a post can contain and how to write it: icons, links, callouts, code, diagrams, tables, embedded data, images, and more. Copy from it freely. It appears only in the preview, at <http://localhost:1313/posts/comprehensive-example/>.

### Icons

Find an icon at [lucide.dev/icons](https://lucide.dev/icons) and use its name:

```markdown
## {{< icon "chart-column" >}} Data
```

Emojis work too, typed directly or as [codes](https://gohugo.io/quick-reference/emojis/) such as `:bar_chart:`. In a post's `title`, only emojis typed directly work.

### Images

Put images in `assets/images/`, in a folder named after the post:

```markdown
![Description](/images/my-first-post/photo.png)
```

### Data files

Put CSV, YAML, and other text files in `assets/data/`, in a folder named after the post:

```markdown
{{< data "my-first-post/results.csv" >}}
```

A CSV file becomes a table, and anything else becomes a code block. Both get a link to the file.

### Diagrams

A code block marked `mermaid` is drawn as a diagram:

````markdown
```mermaid
flowchart LR
  draft[Draft] --> publish[Publish]
```
````

[Mermaid's documentation](https://mermaid.js.org/intro/) covers the other types.

## Preview

In a WSL terminal, from the repo folder:

```sh
bash scripts/serve.sh
```

Then open <http://localhost:1313>. Edits show up when you save. Press Ctrl+C in the terminal to stop.

The preview needs Hugo or Docker. It shows the whole blog, plus drafts and local-only posts.

## Publish

Commit your changes and push them to `main`. The blog updates automatically.

To check on a deploy, open [Deploy to GitHub Pages](https://github.com/timjen3/blog-timjen-com/actions/workflows/deploy.yml) on GitHub. To deploy again without a new commit, click **Run workflow** there and keep `main` selected.

A misspelled icon, a link to a missing post, a missing data file, or a file name without a date stops the deploy, with an error saying what is wrong. A missing image or a mistake in a diagram does not, so check those in the preview.

## What is public

| | On the blog | In the repo on GitHub |
| --- | --- | --- |
| Posts in `content/posts/` | Yes | Yes |
| Drafts | No | Yes |
| Local-only posts in `local/content/posts/` | No | Yes |

If the repo is public, anyone can read everything pushed to it, including past versions of a file.

Local-only posts are for reference while writing, like the comprehensive example. Their data and images go in `local/assets/`. Published posts can't link to them or to drafts.
