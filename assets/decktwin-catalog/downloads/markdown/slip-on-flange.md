# Slip-on flange

ASME B16.5 slip-on flange on a pipe stub: short tapered hub, bore B a little over the pipe OD, drilled bolt holes, RF / FF / RTJ facing. The pipe end is set back from the face by the inside fillet weld leg (the smaller of the wall and 6 mm) and an outside fillet weld closes the hub end, as ASME B31.3 Fig. 328.5.2B shows. Hub length Y comes from the B16.5 slip-on table for each class. Where B16.5 has no slip-on flange (Class 1500 above NPS 2-1/2, Class 2500), the next lower class that has one is used.

- **Standards:** ASME B16.5, ASME B31.3, ASME B16.20
- **Model size:** 0.23 × 0.23 × 0.23 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 4, Class 150
- **P&ID tag:** SO
- **Page:** https://decktwin.com/components/slip-on-flange

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "slip-on-flange",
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
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `facing` | `"RF" \| "FF" \| "RTJ"` | `"RF"` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `stub` | `number (m)` | `0.2` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Flange face | 0.000, 0.000, 0.000 | -1, 0, 0 | 4" | 150 |

## P&ID

In section: a flange with a short hub slid over the pipe, the pipe end set back from the face, with fillet welds inside the bore and at the hub. On P&IDs a short bar across the line.

tag SO · ASME B16.5 flange types drawn in half-section (GA / isometric detail convention); on P&IDs every flange is a short bar

Pipe passing into the flange bore with two fillet welds = slip-on. Weld-neck has a long tapered hub and one butt weld.

Piping class / flange bill of materials (ASME B16.5) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Facing | `facing` |
| Pipe schedule | `schedule` |
| Tag number | `tag` |

## Questions

### What is a slip-on flange?

A slip-on (SO) flange is an ASME B16.5 flange with a bore a little larger than the pipe OD. It slides over the pipe and is fillet-welded in place. It costs less than a weld-neck flange and is easier to line up, because the pipe does not have to be cut to an exact length. Set `nps`, `rating` and `facing`; where B16.5 has no slip-on flange for the class, the next lower class is drawn.

### What is the hub on a slip-on flange?

The hub is the short collar on the back of the flange ring. Its length, Y in the B16.5 tables, is much shorter than a weld-neck hub, and it does not run down to a butt weld on the pipe. It stiffens the ring and carries the outside fillet weld. The model takes Y from the B16.5 slip-on table for each class.

### How is a slip-on flange welded?

With two fillet welds, as ASME B31.3 Fig. 328.5.2B shows. One is inside the bore at the face end, with the pipe set back from the face so the weld stays clear of the gasket surface. The other runs around the outside of the hub end. B31.3 requires both welds in some services, such as flammable or toxic fluids. The model draws both.

### Slip-on or weld-neck flange?

A [weld-neck flange](https://decktwin.com/components/weld-neck-flange) has a long tapered hub butt-welded to the pipe. It spreads stress into the pipe and the weld can be radiographed. A slip-on flange relies on fillet welds and has lower strength and fatigue life, so it suits steady service at low to moderate pressure. B31.3 does not allow slip-on flanges in severe cyclic conditions. See also the [socket-weld](https://decktwin.com/components/socket-weld-flange) and [threaded](https://decktwin.com/components/threaded-flange) flanges.

## Typical suppliers

All Metals & Forge Group. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
