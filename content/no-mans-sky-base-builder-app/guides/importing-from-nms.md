---
title: "Importing from NMS"
description: "How to bring your No Man's Sky bases and corvettes into the Base Building App using a save editor."
navTitle: "Importing from NMS"
emoji: "⏬"
group: "Moving your builds"
weight: 2
---

This tool interacts with No Man's Sky through your save file, by editing the parts that contain your data for bases and corvettes. There are many tools that can do this, so pick the one you use.

## 1. Get your base data

{{< include "includes/saveeditor.md" >}}

## 2. Bring it into the app

1. Once you've identified your base in any of these tools, select the entire chunk of text displayed for it with <kbd>Ctrl</kbd> + <kbd>A</kbd>, and copy it with <kbd>Ctrl</kbd> + <kbd>C</kbd>.

1. From the File menu at the top left of the app, select "Import from NMS…".

   ![The Import from NMS menu option](/images/nms-bba/guides/guide_5.png)

1. In the new panel, paste the JSON text into the empty text box and press Import. You can also choose whether to create a new tab for this data.

   ![The import panel](/images/nms-bba/guides/guide_6.png)

That's it! Your base or corvette should now display in the tool. To make edits and bring it back into the game, check out [Exporting to NMS](/no-mans-sky-base-builder-app/guides/exporting-to-nms/).
