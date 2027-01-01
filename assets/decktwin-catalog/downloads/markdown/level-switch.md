# Vibrating fork level switch

Vibrating fork point level switch for side mounting, with a flanged process connection (port `process`, facing -X, origin on the face), an extension tube and two flat tines set side by side so the gap drains vertically. It has a finned thermal neck and a compact housing with status LEDs behind a window and two cable entries underneath. `length` sets the fork length from the flange face.

- **Standards:** IEC 62828, IEC 61508 (SIL), ASME B16.5
- **Model size:** 0.29 × 0.17 × 0.17 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 300
- **P&ID tag:** LSH, LSHH, LSL, LSLL, LS
- **Page:** https://decktwin.com/components/level-switch

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "level-switch",
  "position": [
    0,
    0,
    0
  ]
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `length` | `number (m)` | `0.102` | 0.06 to 1.5 |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"aluminium"` |  |
| `tag` | `string` | `"LSHH-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Process flange | 0.000, 0.000, 0.000 | -1, 0, 0 | 2" | 300 |

## P&ID

Field bubble with LS plus H / HH / L / LL (LSH, LSHH, LSLL) on a side connection of a vessel or bridle at the trip height. In a SIS it is often drawn with a diamond or hexagon tag for the logic it feeds.

ISA LSH · ISA LSHH · ISA LSL · ISA LSLL · ISA LS · ISA 5.1 (field-mounted instrument bubble)

S = switch, so the bubble has no transmitter letter T. Trip levels are written beside it in mm or %. Vibrating fork, float and displacer switches all use the same bubble.

Level switch specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Process connection size | `nps` |
| Flange rating | `rating` |
| Insertion length | `length` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Questions

### How does a vibrating fork level switch work?

A vibrating fork switch, also called a tuning fork level switch, detects liquid at one point. A piezoelectric drive vibrates the fork at its natural frequency. When liquid covers the tines the frequency drops, and the electronics change the switch output. It has no moving parts to stick and needs no calibration for most liquids.

### What is it used for?

Point level alarms and trips: high-high level (LSHH) and overfill protection on vessels and tanks, low-low level (LSLL), and pump dry-run protection. SIL-rated versions to IEC 61508 are used in safety instrumented functions.

### How should it be installed?

On the side of a vessel the tines are set so the gap is vertical and liquid drains off them, as in this model. Keep the fork away from the inlet stream and from build-up. `length` sets the insertion from the flange face.

## Typical suppliers

Emerson (Rosemount). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
