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

The date isn't part of the address, so you can change it without breaking links. Changing the words after it does break them. A post with a future date is not published until you deploy on or after that date.

## Write the post

The [example post](content/posts/2026-12-27-example.md) shows icons, links, callouts, code, and tables. It is a draft, so it appears only in the preview.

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

## Preview

In a WSL terminal, from the repo folder:

```sh
bash scripts/serve.sh
```

Then open <http://localhost:1313>. Edits show up when you save. Press Ctrl+C in the terminal to stop.

The preview needs Hugo or Docker, and includes drafts.

## Publish

1. Commit your changes and push them to `main`.
2. On GitHub, open [Deploy to GitHub Pages](https://github.com/timjen3/blog-timjen-com/actions/workflows/deploy.yml), click **Run workflow**, and keep `main` selected.

Pushing alone does not update the blog.

A misspelled icon, a link to a missing post, or a file name without a date stops the deploy, with an error saying what is wrong. A missing image does not, so check those in the preview.

Drafts stay off the blog, but anyone can read them in the repo if it is public.
