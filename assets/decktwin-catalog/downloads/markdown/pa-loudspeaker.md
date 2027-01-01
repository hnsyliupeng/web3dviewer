# PA/GA horn loudspeaker

Hazardous-area public address and general alarm horn loudspeaker. Ex d compression-driver housing with bolted flamepath flange, rear gland and stopping plug, rating plate and tap selector. style re-entrant gives a hollow round bell with a central phase reflector on vanes; flare gives a hollow rectangular exponential horn. Carried in a U-yoke with tilt knobs on a pan turntable and arm, on a stanchion or wall plate with field cable and tag bracket.

- **Standards:** IEC 60079-1, IEC 60079-7, EN 54-24, ISO 7240-24
- **Model size:** 0.37 × 0.60 × 3.16 m (length × width × height) at the starting settings
- **P&ID tag:** SPK
- **Page:** https://decktwin.com/components/pa-loudspeaker

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pa-loudspeaker",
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
| `style` | `"re-entrant" \| "flare"` | `"re-entrant"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `3` | 1 to 8 |
| `tilt` | `number (°)` | `15` | -30 to 60 |
| `pan` | `number (°)` | `0` | -90 to 90 |
| `power` | `number (W)` | `25` | 1 to 25 |
| `tag` | `string` | `"PA-3101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

IEC loudspeaker: a small rectangle with a flared trumpet (trapezoid) opening from it, drawn at each speaker position on the PA/GA layout with its power tap (e.g. 15 W) and aiming direction.

tag SPK · IEC 60617 (loudspeaker) / PA-GA layout convention

An alarm sounder is drawn as a bell or horn; a combined beacon and sounder is alarm-beacon. PA loudspeakers carry a wattage note.

PA/GA loudspeaker datasheet (EN 54-24, IEC 60079-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Style | `style` |
| Mounting | `mount` |
| Mounting height | `height` |
| Aiming tilt | `tilt` |
| Aiming pan | `pan` |
| Power tap | `power` |
| Tag number | `tag` |

## Typical suppliers

Industronic · Zenitel. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
