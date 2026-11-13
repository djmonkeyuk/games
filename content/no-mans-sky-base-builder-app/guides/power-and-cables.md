---
title: "Power & Cables"
description: "How to use Cable mode in the Base Building App."
navTitle: "Power & Cables"
emoji: "⚡"
group: "Building"
weight: 7
---

To switch between Building and Cable/Power modes, use the toggle buttons towards the top right of the screen, or the `B` or `P` hotkeys.

![The Building and Cable mode buttons](/images/nms-bba/guides/guide_cable_1.png)

In Cable mode, most manipulation tools for base parts are disabled. All cable parts have start and end controllers that you can select and move just like other base parts, and all cables attached to these points will update. Rotation and scale for these control points do not do anything.

![Cable start and end controllers](/images/nms-bba/guides/guide_cable_2.png)

The UI panels on the right change for Cable mode. The properties panel now has tools to add new control points, connect control points together with new cables, or split a cable in half. The "Connect with Cable" button also works if you have base parts selected that have cable connection points.

![The cable tools in the properties panel](/images/nms-bba/guides/guide_cable_3.png)

Cable points have their own snapping logic too, and provide useful tooltips when connecting to power, bytebeat, portal or pipe sources. Cables attaching to these points will automatically update to that respective cable type.

{{< pair "/images/nms-bba/guides/guide_cable_5.png" "A tooltip when connecting a cable" "/images/nms-bba/guides/guide_cable_6.png" "A cable updating to match its source" >}}

Any cables attached to a base part will also automatically follow that part when it is being manipulated.

![A cable following a moved base part](/images/nms-bba/guides/guide_cable_4.png)

When you are done managing your cables, go back to build mode using the buttons in the top right, or the `B` or `P` hotkeys.

{{< callout >}}
**Tip:** cables can also be stored in prefabs! See the [Prefabs](/no-mans-sky-base-builder-app/guides/prefabs/) guide for more details.
{{< /callout >}}
