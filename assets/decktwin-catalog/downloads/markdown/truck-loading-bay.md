# Truck loading bay (gantry)

Road-tanker loading gantry with one island per lane under a portal-frame canopy. Each bay has a meter run (block valve, basket strainer, air eliminator, PD meter with register, digital set-stop valve), API RP 1004 bottom-loading arms with balance cylinders and API couplers, a vapour recovery arm, a counterbalanced top-loading arm with drop tube, a gantry platform with stair and fold-down gangway, a batch controller, an overfill and earth-verification monitor with plug and clamp, and an emergency stop. Product sets the colour bands; `loading` picks bottom, top or both.

- **Standards:** API RP 1004, EN 13083, API 2610, NFPA 30, ISO 14122, API RP 2003
- **Model size:** 23.00 × 13.20 × 7.75 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 150
- **P&ID tag:** TLB, FQ, FQIC, FV, XV
- **Page:** https://decktwin.com/components/truck-loading-bay

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "truck-loading-bay",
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
| `bays` | `number` | `2` | 1 to 6 |
| `product` | `"gasoline" \| "diesel" \| "jet" \| "crude"` | `"gasoline"` |  |
| `loading` | `"bottom" \| "top" \| "both"` | `"both"` |  |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `gangwayDown` | `boolean` | `true` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet-1` | Bay 1 product inlet | -8.600, 0.750, -5.700 | -1, 0, 0 | 4" | 150 |
| `inlet-2` | Bay 2 product inlet | -8.600, 0.750, 0.400 | -1, 0, 0 | 4" | 150 |

## P&ID

Per bay: block valve, strainer, meter (FE / FQ, often PD), digital set-stop control valve and the loading arm or hose dropping to a road tanker outline; on the plot plan, lanes under a canopy rectangle.

tag TLB · ISA FQ · ISA FQIC · ISA FV · ISA XV · ISO 10628-2 / PIP PIC001 + ISA 5.1 metering / layout convention for the bay

A meter run ending at a tanker outline identifies it. Marine loading uses articulated arms to a ship manifold instead.

Loading bay specification (API RP 1004 / EN 13083, API 2610) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of bays | `bays` |
| Product | `product` |
| Loading method | `loading` |
| Line size | `nps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
