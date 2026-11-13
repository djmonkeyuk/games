---
title: "Installation"
description: "How to install the No Man's Sky Base Builder add-on in Blender and launch the asset browser."
navTitle: "Installation"
emoji: "💻"
group: "Start here"
weight: 2
---

## Before you start

{{< callout >}}
Download Blender from [Blender.org](https://www.blender.org/download) or, if you prefer, its [Steam page](https://store.steampowered.com/app/365670/Blender/).
{{< /callout >}}

{{< callout >}}
Download the Base Building for Blender add-on from the [No Man's Sky Nexus Modding page](https://www.nexusmods.com/nomanssky/mods/984).
{{< /callout >}}

## Install the add-on

1. Launch Blender, navigate to `Edit=>Preferences` and select the `Get Extensions` tab.

   {{< pair "/images/nms-bbb/guides/guide_install1.png" "The Preferences menu in Blender" "/images/nms-bbb/guides/guide_install2.png" "The Get Extensions tab" >}}

1. From the top right corner of the window, select the small down arrow icon and select `Install from Disk...`

   ![The Install from Disk option](/images/nms-bbb/guides/guide_install3.png)

1. From the file browser, navigate to the base builder zip (`No Mans Sky Base Builder-####.zip`) that you downloaded from the Nexus page.

1. If successful, it will appear at the top of the Installed list. You can then access the tool by expanding the right side panel in the Blender viewport.

   ![The add-on in the Blender side panel](/images/nms-bbb/guides/guide_install4.png)

You can then read the [Importing from No Man's Sky](/no-mans-sky-base-builder-blender/guides/importing-from-nms/) page to learn how to bring in your bases and corvettes.

## Launching the asset browser

The asset browser is a dedicated window that lives alongside Blender, designed to make it easier to view and search the many parts in No Man's Sky. It mimics the same building menus and categories in-game.

To load it, click the `Launch Asset Browser...` button from the side bar tools. The first time, it may take a minute or so to load while some Blender and Python files are configured. This is automated and only done once, so loading it after that should be fast.

![The Launch Asset Browser button](/images/nms-bbb/guides/guide_install5.png)

{{< callout warning >}}
Still having issues loading the asset browser? Select `Window > Toggle System Console` and try again. The console will print out any errors. If you find any, please visit the Discord or reach out on social media for me to investigate.

![The Toggle System Console option](/images/nms-bbb/guides/guide_install6.png)
{{< /callout >}}
