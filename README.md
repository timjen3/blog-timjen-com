# blog.timjen.com

The site behind [blog.timjen.com](https://blog.timjen.com): markdown files built into static pages by [Hugo](https://gohugo.io) and hosted on GitHub Pages.

This file covers how the site is built and hosted. To write and publish posts, see the [writing guide](WRITING.md).

## Layout

| Path | Contents |
| --- | --- |
| `content/posts/` | Posts |
| `assets/images/` | Images used in posts |
| `assets/css/` | Styles |
| `layouts/` | Hugo templates |
| `static/` | Files copied to the site as is |
| `hugo.toml` | Site settings, including the header links |
| `writing.code-workspace` | VS Code workspace that hides everything except writing files |

## How it works

There is no Hugo theme. The templates are in `layouts/`, and `baseof.html` is the frame around every page. Much of it is copied from the [wiki](https://github.com/timjen3/wiki-timjen-com), so a fix to one may apply to the other.

- **Colors and fonts:** every page loads [`theme.css`](https://github.com/timjen3/timjen-com/blob/main/site/theme.css) from timjen.com, which the landing page and wiki also use. `assets/css/main.css` has everything else.
- **Dates:** a post's date comes from its file name.
- **Sidebar:** `_partials/nav-dates.html` groups posts by year and month.
- **Home page:** shows five posts at a time, set by `pagerSize` in `hugo.toml`.
- **Icons:** downloaded from [Lucide](https://lucide.dev) when the site is built and placed in the page, so readers never load them from another site. `lucide` in `hugo.toml` sets the version.
- **Links and callouts:** the templates in `_markup/` turn links to `.md` files into page addresses and style callouts.
- **Feed:** Hugo publishes an RSS feed at `/index.xml`.

## Previewing

`scripts/serve.sh` runs Hugo if it is installed, otherwise Hugo's Docker image. It serves on port 1313 unless you pass another port. Colors and icons need an internet connection.

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages. It runs only when started by hand, so pushing to `main` does not deploy. Any warning from Hugo fails the build.

To roll back, revert the commit on `main`, push, and run the workflow again.

## Upgrading Hugo

`.hugo-version` sets the version used for Docker and deploys. Read the [release notes](https://github.com/gohugoio/hugo/releases), change the version, and check the example post in the preview.

## Hosting

GitHub Pages, with **Source** set to **GitHub Actions**. The custom domain is set in the repo's Pages settings, so there is no `CNAME` file.

DNS is managed at Namecheap:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `blog` | `timjen3.github.io` |
