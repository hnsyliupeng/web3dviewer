# Door set (fire, blast, sliding, roller shutter)

Offshore door set in a short lined wall stub with a through opening, visible when the door is open. `kind` selects a single or double hinged steel door, a top-hung sliding door, a blast door or a roller shutter. Hinged doors have a pressed-steel rebated frame with seals, 3 to 4 hinges, stainless threshold and kick plates, an overhead closer, a lever or panic bar and a vision panel, with an astragal and flush bolts on pairs. The blast door has a 100 mm leaf, heavy hinges, multi-point locking with a dog lever and a bolted laminated vision panel. The roller shutter has a slat curtain in side guides, a coil box with drive and a push-button station. `fireRating` sets leaf thickness and the A60 / H120 rating plates. `open` (0 to 1) swings, slides or rolls the leaf, and leaves swing towards +Z. An ISO 7010 exit sign sits over the door and a room-name sign beside it. Set `wall: none` to drop the door into a room wall; `doorOpening()` gives the hole size.

- **Standards:** IMO FTP Code (A60 / H120), ISO 7010 E001, EN 1125 (panic exit), EN 1154 (closers)
- **Model size:** 2.54 × 0.78 × 2.90 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/door

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "door",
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
| `kind` | `"single" \| "double" \| "sliding" \| "blast" \| "roller-shutter"` | `"single"` |  |
| `fireRating` | `"A60" \| "H120" \| "none"` | `"A60"` |  |
| `open` | `number` | `0.35` | 0 to 1 |
| `width` | `number (m)` | `0` | 0 to 4 |
| `height` | `number (m)` | `0` | 0 to 4 |
| `hand` | `"left" \| "right"` | `"left"` |  |
| `hardware` | `"lever" \| "panic"` | `"lever"` |  |
| `visionPanel` | `boolean` | `true` |  |
| `wall` | `"stub" \| "none"` | `"stub"` |  |
| `wallThickness` | `number (m)` | `0.15` | 0.06 to 0.4 |
| `sign` | `"both" \| "exit" \| "room" \| "none"` | `"both"` |  |
| `label` | `string` | `"CENTRAL CONTROL ROOM"` |  |
| `tag` | `string` | `"D-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a gap in the wall with the door leaf drawn as a line at 90° and a quarter-circle arc for the swing; double doors have two leaves and arcs, sliding doors a leaf parallel to the wall. The fire rating (A60, H120) is noted on the door schedule.

Architectural plan convention (door swing); IMO FTP Code fire ratings

Arc = hinged door; the hinge side is the arc centre. Blast doors are drawn thicker; roller shutters as a dashed line across the opening.

Door schedule (IMO FTP Code A60 / H120, EN 1125 / EN 1154 hardware) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Fire rating | `fireRating` |
| Clear width | `width` |
| Clear height | `height` |
| Handing | `hand` |
| Hardware | `hardware` |
| Vision panel | `visionPanel` |
| Tag number | `tag` |

## Typical suppliers

MML Marine · Baggerod · Bimar · NORAC. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
