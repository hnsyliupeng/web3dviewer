# Pressure transmitter

Gauge pressure transmitter with coplanar sensor module and a dual-compartment Ex d head (LCD cover, cable gland, stopping plug) on a 2-valve block-and-bleed manifold. Pipe-stand mounted on an offset U-bolted bracket with gusseted base plate and an optional stainless sunshade. 1/2" impulse tubing with compression fittings falls at 1:10 towards a 1/2" flanged process connection (gas service, transmitter above the tap).

- **Standards:** IEC 60079-1, IEC 61298, ASME B16.5, ASTM A269 tubing
- **Model size:** 0.46 × 0.40 × 1.45 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1/2, Class 600
- **P&ID tag:** PT, PIT, PE
- **Page:** https://decktwin.com/components/pressure-transmitter

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pressure-transmitter",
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
| `height` | `number (m)` | `1.35` | 0.9 to 1.8 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `sunshade` | `boolean` | `true` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"PT-1001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Process connection | -0.240, 0.673, 0.121 | -1, 0, 0 | 1/2" | 600 |

## P&ID

Plain circle (field-mounted bubble) with PT, PIT or PT plus loop number, joined by a short solid process connection line to the pipe or vessel.

ISA PT · ISA PIT · ISA PE · ISA 5.1 (field-mounted instrument bubble)

A bubble with a horizontal bar across it is a DCS / control-room function (PIC, PI on the console), not a field device. PG / PI with no bar is a local gauge (pressure-gauge). PDT has two process connections (dp-transmitter). PST / PSH / PSL are switches (pressure-switch).

Pressure transmitter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Process connection rating | `rating` |
| Housing material / finish | `housing` |
| Sunshade | `sunshade` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Rosemount) · Yokogawa. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
