You can also use these base building tools to create and modify the corvettes that were introduced in the Voyagers update.

The important thing to know is that corvettes are treated the same as standard bases, and are found in the exact same location:

`BaseContext => PlayerStateData => PersistentPlayerBases`

Corvette data has the `BaseType/PersistentBaseTypes` key of `PlayerShipBase`.

An important piece of data to look out for is the `UserData` value assigned to the ship data. If this gets lost during the import/export process then it will cause issues.

For this reason, it is more stable to **only** copy and paste the `Objects` part of the base data, and retain all the rest of the data in your save file to ensure the corvette is still bound to your player's starship collection.

{{< callout warning >}}
**Important:** some tools direct you to the Starships area in the save file for corvette data. This is **not** the correct data to use for the base building tools. Make sure to double check you are handling the data in the location above.
{{< /callout >}}
