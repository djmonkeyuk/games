---
title: "Mod Support"
description: "How to use modded parts with the Blender add-on."
navTitle: "Mod Support"
emoji: "🪛"
group: "More"
weight: 7
---

The Blender add-on is designed towards supporting the vanilla game as much as possible. However, any additional base parts introduced by mods will display as cubes, but will still be able to import and export to the game.

You can introduce your own FBX files by adding them to your user directory folder, laid out like this:

```text
%USERPROFILE%/NoMansSkyBaseBuilder/
└─ mods/
   └─ mod_name/
      └─ models/
         ├─ category/
         │  ├─ MOD_WALLA.fbx
         │  └─ MOD_WALLB.fbx
         └─ category_b/
            ├─ MOD_FLOORA.fbx
            └─ MOD_FLOORB.fbx
```

The names of categories are up to you. The FBX file name should reflect the name of the part in-game.
