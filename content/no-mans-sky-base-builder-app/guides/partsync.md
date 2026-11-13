---
title: "Part Sync"
description: "How to preview textured, lit parts in the Base Building App with Part Sync."
navTitle: "Part Sync"
emoji: "🔃"
group: "Building"
weight: 10
---

Part Sync is a service within the application that lets you view **high fidelity, textured** and **lit** parts, so you can preview closely what a build would actually look like in-game.

{{< compare beforeLabel="Before Part Sync" before="/images/nms-bba/guides/partsync_a.png" beforeAlt="A build with proxy parts before Part Sync" afterLabel="After Part Sync" after="/images/nms-bba/guides/partsync_b.png" afterAlt="The same build with textured, lit parts after Part Sync" >}}

Part Sync acts upon your **existing No Man's Sky installation**, reconstructing a compressed version of data to a central location on your hard disk. This means you don't have to download extra gigabytes of redistributed assets. It also works across future app versions by using the data already cached.

When activating Part Sync and the **High** display setting, Part Sync runs in the background and swaps out the low quality proxy model with the higher fidelity model. There is a load time for parts being initially loaded, but once cached it is instant.

## Setting up Part Sync

![The Part Sync settings](/images/nms-bba/guides/partsync.png)

Press the settings button at the top of the screen and configure the two paths:

- **PCBANKS:** the path to your No Man's Sky installation folder. Look for the PCBANKS folder, which is usually found at `/NoMansSky/GAMEDATA/PCBANKS/`.
- **Cache Path:** where the compressed assets will live, ready to be processed and loaded. Make sure you specify a folder with a lot of free disk space (we are talking gigabytes).

When configured correctly, you can now toggle the High option on the display settings, which will trigger Part Sync. A status bubble will appear on the top right, showing that it's working. Pressing `Shift+T` will let you toggle between Proxy and High visibility modes.

![The Part Sync status bubble](/images/nms-bba/guides/part_sync_status.png)

{{< callout >}}
**Freeing up disk space:** Part Sync stores a bunch of intermediate files. Press the `Show in Explorer` button to navigate to your cache directory, where you can safely delete the "temp" folder. This does not affect the performance of already loaded parts. When running Part Sync again on unloaded parts, this temp space will fill up again.
{{< /callout >}}

Once Part Sync is done, you can enjoy your beautifully rendered bases and corvettes!
