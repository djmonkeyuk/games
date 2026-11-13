{{< tabs label="Save editor" >}}
{{< tab name="TAZmd NMS Optimizer" >}}
{{< callout >}}
Download the latest version of the TAZmd NMS Optimizer: [Nexus Mods](https://www.nexusmods.com/nomanssky/mods/4103)
{{< /callout >}}

TAZmd's Save Editor and Optimizer tool is now one of the best tools for accessing, viewing and editing base and corvette data within your save files. It also has some built-in features that optimise the use case for corvettes, and supports standard bases too.

This handy video contains all the information you need to use the tool, covering both Blender and Base Building App scenarios.

{{< youtube 8ro1W1jQc4E "the TAZmd NMS Optimizer video" >}}
{{< /tab >}}
{{< tab name="NMSBaseJsonEditor" >}}
{{< callout >}}
Download the latest version of the NMSBaseJsonEditor: [Nexus Mods](https://www.nexusmods.com/nomanssky/mods/3849)
{{< /callout >}}

NMSBaseJsonEditor is one of the simplest and fastest ways to access, view and edit base data within your save file. It's a good option if you are only interested in editing bases or corvettes and not familiar with more advanced save editors like GoatFungus' Save Editor or NomNom.

To use the tool, launch the application and click `Open file .hg`, then select the No Man's Sky save file you wish to edit.

![NMSBaseJsonEditor with a save file open](/images/saveeditor/nmsjsoneditor.png)
{{< /tab >}}
{{< tab name="GoatFungus" >}}
{{< callout >}}
Download the latest version of GoatFungus' Save Editor: [GitHub](https://github.com/goatfungus/NMSSaveEditor)
{{< /callout >}}

1. Open the Save Editor and select the save file that contains the base you want to edit.

1. With the save selected and loaded, go to the `Edit > Edit Raw JSON` menu option.

   ![The Edit Raw JSON menu option](/images/nms-bba/guides/guide_4.png)

1. In the new window you'll see a folder tree on the left and a blank panel on the right. Navigate to `BaseContext => PlayerStateData => PersistentPlayerBases`.

1. Expand the `PersistentPlayerBases` folder to see a series of numbers starting from 0. These refer to the bases you've made in the game, 0 being the very first. Your freighter base is likely towards the top, and any corvettes will be here from the Voyagers update.

1. Select a number to show that base's data in the right panel, in JSON format. You can identify the base by looking for the "Name" field.

   ![A base shown as JSON in the right panel](/images/nms-bba/guides/guide_3.png)
{{< /tab >}}
{{< tab name="NomNom" >}}
{{< callout >}}
Download the latest version of NomNom's Save Editor: [GitHub](https://github.com/zencq/NomNom)
{{< /callout >}}

1. After opening the save editor, enable `Advanced Mode`. This can be found in the `File > Settings` menu.

   {{< pair "/images/saveeditor/nomnom2.png" "The File menu in NomNom" "/images/saveeditor/nomnom3.png" "The Advanced Mode setting" >}}

1. Go back to the main window, select a save file, and press the `Edit` button on the left bar.

   ![The Edit button in NomNom](/images/saveeditor/nomnom4.png)

1. The tool refreshes based on your save file, with various tabs at the top. Select "Base Building" to navigate your bases and see their options.

   ![The Base Building tab](/images/saveeditor/nomnom5.png)

1. After selecting a base, look for the small `JS` icon to the right of its thumbnail. This loads the JSON editor for your save and positions you where the data for the base is.

{{< callout warning >}}
**Warning:** for corvettes, using the Starship tab will take you to the wrong part of your save file. Corvette building data is in the same location as regular base data. There isn't a convenient way to do this in NomNom, so navigate to `BaseContext => PlayerStateData => PersistentPlayerBases` in the JSON editor and find the corvette you wish to edit.

{{< pair "/images/saveeditor/nomnom6.png" "Corvette data in the JSON editor" "/images/saveeditor/nomnom1.png" "The PersistentPlayerBases location" >}}
{{< /callout >}}
{{< /tab >}}
{{< /tabs >}}
