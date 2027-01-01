# Window (A60 / H120 / blast)

Fixed offshore window in a short lined wall stub with a through opening. A square outer frame fills the opening and holds rounded-corner lights, with an exterior bolting flange, double glazing with a spacer (laminated panes for the blast type), EPDM gaskets on both faces and a bolted inside clamping ring. An interior window board, an exterior drip sill, a rating plate and a tag are included. Mullions split it into `panes` lights, and `sunshade` adds an external louvred eyebrow. +Z is the outside face. Set `wall: none` to drop the window into a room wall; `windowOpening()` gives the hole size.

- **Standards:** IMO FTP Code (A60 / H120), ISO 3903 (ship windows), EN 1363-2 (hydrocarbon curve)
- **Model size:** 2.74 × 0.39 × 2.90 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/window

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "window",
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
| `kind` | `"fixed" \| "blast"` | `"fixed"` |  |
| `fireRating` | `"A60" \| "H120" \| "none"` | `"A60"` |  |
| `width` | `number (m)` | `1.2` | 0.3 to 4 |
| `height` | `number (m)` | `0.9` | 0.3 to 2.4 |
| `sill` | `number (m)` | `1` | 0.1 to 2.5 |
| `panes` | `number` | `1` | 1 to 6 |
| `sunshade` | `boolean` | `false` |  |
| `wall` | `"stub" \| "none"` | `"stub"` |  |
| `wallThickness` | `number (m)` | `0.15` | 0.06 to 0.4 |
| `tag` | `string` | `"W-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: the wall is interrupted and parallel thin lines across the opening show the glazing; sill height and fire / blast rating are on the window schedule.

Architectural plan convention (window in wall); IMO FTP Code fire ratings

A gap with an arc is a door; a gap with thin parallel lines is a window.

Window schedule (IMO FTP Code A60 / H120, ISO 3903) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Fire rating | `fireRating` |
| Width | `width` |
| Height | `height` |
| Sill height | `sill` |
| Panes | `panes` |
| Sunshade | `sunshade` |
| Tag number | `tag` |

## Typical suppliers

Bohamet · TeamTec. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
