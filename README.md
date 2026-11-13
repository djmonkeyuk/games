# djmonkey.uk

The DjMonkey website, built with [Hugo](https://gohugo.io/). Pushing to `main` publishes it to GitHub Pages through `.github/workflows/hugo.yml`.

## Preview locally

```bash
hugo server
```

Then open http://localhost:1313. The page reloads as you save files.

## Where things live

| To change | Edit |
|---|---|
| News posts | `content/posts/*.md` |
| Guides | `content/<project>/guides/*.md` |
| Project pages | `content/<project>/_index.md` |
| Home page text, services, talks, logos, About | `data/home.yaml` |
| Film credits | `data/films.yaml` (posters in `assets/images/posters/films/`) |
| Games and tools, store buttons | `data/projects.yaml` |
| Social links | `data/social.yaml` |
| Text shared between the App and Blender guides | `assets/includes/*.md` |
| Images | `assets/images/` (use them as `/images/...` in Markdown) |
| Layout and styles | `layouts/` and `assets/css/` |

## Add a news post

```bash
hugo new posts/tales_patch_1_1_1.md
```

Fill in the front matter (`game` adds the store box; `labels` are the tags on the card), write the post, and set `draft: false`.

## Add a guide

Create a Markdown file in the project's `guides` folder with:

```yaml
---
title: "Snapping"
navTitle: "Snapping"        # label in the sidebar
emoji: "🫰"
group: "Building"           # heading on the guides home
weight: 6                   # order in the sidebar
---
```

## Shortcodes

Write these in Markdown for the blocks that plain Markdown can't do:

| Shortcode | Use |
|---|---|
| `{{< callout >}}…{{< /callout >}}` | A highlighted note. Add `warning` for an orange one |
| `{{< youtube ID "Title" >}}` | A video that loads only when played |
| `{{< videos >}}{{< video id="…" title="…" by="…" >}}{{< /videos >}}` | A grid of videos |
| `{{< tabs label="…" >}}{{< tab name="…" >}}…{{< /tab >}}{{< /tabs >}}` | Tabs |
| `{{< gallery match="images/folder/*" alt="…" >}}` | Screenshot thumbnails that open full size |
| `{{< pair "/images/a.png" "Alt" "/images/b.png" "Alt" >}}` | Two images side by side |
| `{{< compare before="…" after="…" >}}` | Before and after |
| `{{< quests columns="2" >}}### Column\n- item{{< /quests >}}` | Quest board |
| `{{< reveal "Show the answer" >}}…{{< /reveal >}}` | Hidden until clicked |
| `{{< faq "Question?" >}}Answer{{< /faq >}}` | Collapsible question |
| `{{< note "Heading" >}}…{{< /note >}}` | A speech bubble from my photo |
| `{{< store "tales" >}}` | A "get the game" box |
| `{{< include "includes/file.md" >}}` | Shared text |

In guides, bullet lists become feature cards and numbered lists become steps automatically.

## Don't move these

The games and app read these files, so keep their names and folders:

- `content/no-mans-sky-base-builder-app/version_check.json`
- `content/neon-pulse/news.json` and `content/tales-from-the-dancing-moon/news.json`
- `content/neon-pulse/leaderboard.txt` (updated monthly by `.github/workflows/update_leaderboard.yml`)

Also keep the address of the Tales privacy policy, because store listings link to it.

## Before adding screenshots

Check screenshots of tools for save paths, usernames and Steam IDs before committing them. Five guide screenshots in `assets/images/` were replaced with copies that cover these.
