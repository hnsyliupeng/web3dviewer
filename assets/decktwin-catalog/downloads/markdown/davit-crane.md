# Pedestal davit crane (manual)

Small slewing pipe davit for maintenance and stores lifts. A gusseted base plate with anchor bolts carries a socket with a slew-lock pin. The mast is pipe sized by SWL, turning through a 2.5D gooseneck bend into the jib, with a knee brace. A hand winch on the mast has a ratchet, pawl and crank, and the wire runs over a guide sheave at the gooseneck, along rope guides on the jib, over the tip sheave and down to a swivel hook. `slew` and `hook` move it. SWL and tag plates sit on the socket.

- **Standards:** EN 13852-1, EN 13157, LOLER / DNV-ST-0378
- **Model size:** 2.06 × 0.57 × 2.71 m (length × width × height) at the starting settings
- **P&ID tag:** DAV, CR
- **Page:** https://decktwin.com/components/davit-crane

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "davit-crane",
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
| `reach` | `number (m)` | `1.6` | 0.9 to 5 |
| `height` | `number (m)` | `2.6` | 1.8 to 6 |
| `slew` | `number (deg)` | `0` | -180 to 180 |
| `hook` | `number (m)` | `1.4` | 0.3 to 10 |
| `swl` | `number (t)` | `0.5` | 0.25 to 5 |
| `tag` | `string` | `"DC-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: a post curving into a short jib with a hook; in plan, a small circle with a short reach radius (dashed) over the item it serves, labelled with SWL.

tag DAV · tag CR · Layout plan convention (lifting / materials-handling study)

Small reach circle (a few metres) versus the large reach of a pedestal crane. Not on P&IDs.

Davit datasheet (EN 13852-1 / EN 13157) fields and the props they set:

| Field | Prop |
| --- | --- |
| Outreach | `reach` |
| Height under hook | `height` |
| Safe working load | `swl` |
| Tag number | `tag` |

## Typical suppliers

OZ Lifting Products. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
