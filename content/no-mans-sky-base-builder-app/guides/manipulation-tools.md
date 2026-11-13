---
title: "Manipulation Tools"
description: "How to move, rotate and scale parts in the Base Building App."
navTitle: "Manipulation Tools"
emoji: "🛠️"
group: "Building"
weight: 5
---

## Transformation

There are three main tools for building bases in a 3D tool environment. You may be already familiar with some of them because they kinda exist in the game already.

- `Translation`: moving a 3D object into a different position, by changing its Translate X, Y and Z values.
- `Rotation`: rotating a 3D object into a different angle, by changing its Rotate X, Y and Z values.
- `Scale`: making a 3D object smaller or larger. In No Man's Sky we are only focusing on one scale value.

When selecting an object in the tool, a "gizmo" will appear to make it easier to change these values. You are able to click and drag different parts of the gizmo to affect each channel.

![The transform gizmo on a selected object](/images/nms-bba/guides/guide_9.png)

You can change which transform mode you are in by clicking the buttons at the top of the tool, or using the `W`, `E` and `R` hotkeys.

## Grid snapping

You can further refine how objects translate and rotate by using the "Grid Snapping" settings in the tool bar at the top of the screen.

Changing these values will affect the interval steps when using each manipulator. For example, when rotating an object the default step is 45 degrees. You can change this value or disable it completely if you choose.

## Manipulation space

You can also change how the gizmo affects the part by changing what "space" it is in. The two spaces are local and world.

- `Local`: moves the piece relative to its current position. If the part is rotated 45 degrees to the side and you move it upward, it will move diagonally along that 45 degree direction.
- `World`: moves the piece relative to the world (or planet). If the part is rotated 45 degrees to the side and you move it upward, it will ignore the angle and move directly upwards in a completely vertical direction.

You can toggle the space by pressing `T`, or using the button in the top bar of the application.

![The manipulation space button in the top bar](/images/nms-bba/guides/guide_10.png)
