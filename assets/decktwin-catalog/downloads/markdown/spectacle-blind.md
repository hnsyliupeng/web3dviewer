# Spectacle blind

Figure-8 spectacle blind for positive isolation, with a solid paddle and spacer ring on a tie bar, fitted between two weld-neck flanges with spiral-wound gaskets, lengthened studs and jack screws. Thickness comes from the ASME B16.48 pressure formula. `state` swaps the paddle and spacer, and the idle end shows a red (blind) or green (spacer) flash.

- **Standards:** ASME B16.48, ASME B16.5, ASME B16.20, ASME PCC-1
- **Model size:** 0.23 × 0.32 × 0.55 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** SB
- **Page:** https://decktwin.com/components/spectacle-blind

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "spectacle-blind",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `state` | `"closed" \| "open"` | `"closed"` |  |
| `flanges` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Face A | -0.009, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | Face B | 0.009, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

A figure-8 drawn across the line between two flange bars: one circle filled (solid blind) and one open (spacer ring). The filled half on the line means the line is blinded (normally closed); the open half on the line means it is open.

tag SB · ISO 10628-2 / PIP PIC001 (piping)

Note NO / NC (or SO / SC) beside it for the normal position. Many legends draw the figure-8 beside the flange pair on a short stem instead of across the line: the circle next to the stem is the half in the line (open ring = open, blank = closed), and the blank may be hatched or drawn as concentric circles. A single filled paddle is a spade; a single open ring is a spacer.

Piping class / special item datasheet (ASME B16.48) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Normal position (NO / NC) | `state` |
| Include flanges | `flanges` |

## Typical suppliers

Sweco Fab. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
