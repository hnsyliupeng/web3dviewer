# System cabinet row (DCS / SIS / F&G / server)

Row of baying cabinets for DCS, SIS or F&G controllers, field marshalling or servers. The default cabinet is 800 × 800 × 2000 mm on a 100 mm plinth in RAL 7035. Front doors are glazed, perforated or solid, hinged on the right, with swing-handle locks and label strips. SIS / F&G status lamps, rear doors with vents, side panels, roof cable-entry brushes and cabinet lights are included. Behind the door is a zinc mounting plate with trunking, I/O carriers with status LEDs, terminal rows and power supplies, or 19" rails full of servers and switches. Cables rise through bottom gland plates from a raised floor. `count` sets the number of cabinets and `open` swings the front doors.

- **Standards:** IEC 61439, IEC 60297 (19" racks), IEC 60529 (IP54)
- **Model size:** 3.26 × 1.57 × 2.20 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/system-cabinet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "system-cabinet",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "open": 0.6
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `count` | `number` | `4` | 1 to 12 |
| `system` | `"dcs" \| "sis" \| "fg" \| "marshalling" \| "server"` | `"dcs"` |  |
| `width` | `0.6 \| 0.8 \| 1.2` | `0.8` |  |
| `depth` | `0.6 \| 0.8 \| 1` | `0.8` |  |
| `height` | `1.8 \| 2 \| 2.2` | `2` |  |
| `door` | `"glazed" \| "perforated" \| "solid"` | `"glazed"` |  |
| `open` | `number` | `0` | 0 to 1 |
| `rearDoors` | `boolean` | `true` |  |
| `cableEntry` | `boolean` | `true` |  |
| `tag` | `string` | `"SC-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a row of squares (cabinets) against a wall or back to back, with door swing arcs on the front and the system (DCS, SIS, F&G, marshalling) written on each; front and rear access clearances dashed.

Layout plan convention (architectural / control room layout, ISO 11064) / equipment room layout

Only on equipment-room layouts. Switchgear line-ups look similar but are deeper and labelled with feeders.

Cabinet layout / system cabinet specification (IEC 61439, IEC 60297) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of cabinets | `count` |
| System | `system` |
| Width | `width` |
| Depth | `depth` |
| Height | `height` |
| Front door | `door` |
| Rear doors | `rearDoors` |
| Cable entry | `cableEntry` |
| Tag number | `tag` |

## Typical suppliers

Rittal · Emerson. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
