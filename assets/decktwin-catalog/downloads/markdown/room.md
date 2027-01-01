# Room shell (control room, LER, office)

Walk-through room shell with lined walls, a raised access floor or carpet tiles, and a suspended ceiling. Openings come from a `doors` array (wall side, offset, kind, open…) and a `windows` array, each filled with the door and window components. The raised access floor has the slab at y = 0, the finished floor at `floorHeight`, 600 mm tiles, pedestals and cables visible at the cut, and perforated supply tiles. The suspended 600 mm ceiling has LED panels, slot diffusers, smoke detectors, PA speakers and gas-suppression nozzles, with a ladder tray in the ceiling void. The room has cove skirting, and an exit sign, call point, switch and CO2 extinguisher inside each door. `cutaway` leaves out the ceiling and the +Z wall so that the interior can be viewed. Place consoles, video walls and cabinets inside on the finished floor.

- **Standards:** ISO 11064-3 (control room layout), EN 12825 (raised access floors), ISO 7010 E001, IMO FTP Code
- **Model size:** 9.13 × 6.27 × 3.90 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/room

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "room",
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
| `width` | `number (m)` | `8` | 2 to 40 |
| `depth` | `number (m)` | `6` | 2 to 30 |
| `height` | `number (m)` | `3` | 2.3 to 6 |
| `wallThickness` | `number (m)` | `0.15` | 0.06 to 0.4 |
| `raisedFloor` | `boolean` | `true` |  |
| `floorHeight` | `number (m)` | `0.3` | 0.1 to 1.2 |
| `ceiling` | `boolean` | `true` |  |
| `cableTray` | `boolean` | `true` |  |
| `cutaway` | `boolean` | `true` |  |
| `fireRating` | `"A60" \| "H120" \| "none"` | `"A60"` |  |
| `label` | `string` | `"CENTRAL CONTROL ROOM"` |  |
| `tag` | `string` | `"B-300"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: double-line walls enclosing the room with door and window openings and the room name and number written inside; raised floors noted RAF with the floor height.

Layout plan convention (architectural / control room layout, ISO 11064)

Rooms are background for consoles, cabinets and furniture. A single building rectangle on a plot plan is an e-house or module.

Room data sheet (ISO 11064-3; EN 12825 raised floor) fields and the props they set:

| Field | Prop |
| --- | --- |
| Width | `width` |
| Depth | `depth` |
| Ceiling height | `height` |
| Wall thickness | `wallThickness` |
| Raised floor | `raisedFloor` |
| Raised floor height | `floorHeight` |
| Ceiling | `ceiling` |
| Cable tray | `cableTray` |
| Fire rating | `fireRating` |
| Room name | `label` |
| Tag number | `tag` |

## Typical suppliers

Kingspan (Tate). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
