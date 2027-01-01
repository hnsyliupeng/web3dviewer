# Air / nitrogen receiver

Vertical instrument-air, plant-air or nitrogen receiver on pipe legs or a slotted base ring, with 2:1 heads and a UG-27 shell. The inlet is low and the outlet high on opposite sides, and it has an elliptical inspection manway with yoke and nut, an API 526 PSV on the top head, a pressure gauge with siphon and isolation valve, a timer auto-drain, lifting lugs, nameplate and earth boss. Also suits accumulators and buffer vessels.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, API 526
- **Model size:** 1.28 × 1.12 × 3.79 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 150
- **P&ID tag:** V, D, VA, PT, PI, PSV
- **Page:** https://decktwin.com/components/air-receiver

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "air-receiver",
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
| `support` | `"legs" \| "base-ring"` | `"legs"` |  |
| `diameter` | `number (m)` | `0.9` | 0.4 to 2.5 |
| `height` | `number (m)` | `2` | 0.8 to 6 |
| `pressure` | `number (barg)` | `11` | 3 to 40 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `inletNps` | `number (NPS, in)` | `2` |  |
| `outletNps` | `number (NPS, in)` | `2` |  |
| `tag` | `string` | `"V-4700"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -0.622, 1.313, 0.000 | -1, 0, 0 | 2" | 150 |
| `outlet` | Outlet | 0.622, 2.593, 0.000 | 1, 0, 0 | 2" | 150 |

## P&ID

Plain vertical capsule on legs with no internals, inlet low on one side, outlet high on the other, a PSV on top and an auto-drain at the bottom, on the instrument-air or nitrogen system.

tag V · tag D · tag VA · ISA PT · ISA PI · ISA PSV · ISO 10628-2 / PIP PIC001

An empty vertical vessel on an IA / UA / N2 line is a receiver; with a mesh pad and liquid outlet it is a vertical-separator.

Pressure vessel datasheet (ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Support | `support` |
| Inside diameter | `diameter` |
| Height T/T | `height` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Tag number | `tag` |

## Typical suppliers

Man Tank. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
