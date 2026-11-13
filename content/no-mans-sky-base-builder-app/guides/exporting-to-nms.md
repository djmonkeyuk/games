---
title: "Exporting to NMS"
description: "How to export your base from the Base Building App back into No Man's Sky."
navTitle: "Exporting to NMS"
emoji: "🚀"
group: "Moving your builds"
weight: 3
---

{{< callout >}}
New to this? Please view the [Importing from NMS](/no-mans-sky-base-builder-app/guides/importing-from-nms/) guide first. You will need to be familiar with save editing and your base data location before proceeding.
{{< /callout >}}

When you are happy with the modifications you've made to your base using the app, you can export it back into the game. This is basically the reverse of the importing process.

1. Navigate to the File menu at the top left and select "Export to NMS…". You will be presented with a new set of data that your base represents.

   ![The Export to NMS menu option](/images/nms-bba/guides/guide_7.png)

1. Copy and paste this text back into the same location you previously copied this base from. There is a button at the top to copy all the text to your clipboard. Alternatively you can select all and copy with `Ctrl+A`, `Ctrl+C`.

1. After you've successfully pasted your new data into your save file, close the JSON editor and make sure you save the data applied to your save file (you may be prompted to save in your chosen save editor tool).

{{< callout >}}
**Corvette tip:** sometimes it's simpler to just copy the `Objects` data and transfer this to your save file, because corvettes are a bit particular about their metadata and how they are assigned to your player. There is a dedicated `Copy "Objects" to clipboard` button at the top of the panel, and you would import it somewhere like `BaseContext => PlayerStateData => PersistentPlayerBases => [#] => Objects`. This also works for regular bases.

![The Copy Objects to clipboard button](/images/nms-bba/guides/guide_8.png)
{{< /callout >}}

You can now load up No Man's Sky and see your changes in-game!
