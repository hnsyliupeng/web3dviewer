# Pressure gauge

Bottom-connected Bourdon tube pressure gauge on a 1/2" weld-neck flange, through a bar-stock block-and-bleed gauge valve and an optional pigtail siphon. It has a solid-front stainless case with bayonet ring, glass and blow-out back. `dial` sets the dial size and `max` sets the range.

- **Standards:** EN 837-1, ASME B40.100, ASME B16.5
- **Model size:** 0.11 × 0.11 × 0.29 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1/2, Class 600
- **P&ID tag:** PG, PI
- **Page:** https://decktwin.com/components/pressure-gauge

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pressure-gauge",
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
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `dial` | `0.063 \| 0.1 \| 0.15` | `0.1` |  |
| `max` | `10 \| 16 \| 25 \| 40 \| 60 \| 100 \| 160 \| 250 \| 400` | `100` |  |
| `siphon` | `boolean` | `false` |  |
| `tag` | `string` | `"PI-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Process connection | 0.000, 0.000, 0.000 | 0, -1, 0 | 1/2" | 600 |

## P&ID

Field bubble marked PI (or PG on some legends) joined to the pipe by a short process line; no signal line leaves it, because it is a local dial.

tag PG · ISA PI · ISA PG · ISA 5.1 (field-mounted instrument bubble)

Same bubble as a transmitter but with PI / PG and no signal line. A bubble with a bar through it reading PI is a console indication, not a gauge. PDI / PDG across a filter is a differential gauge.

Pressure gauge specification form (ISA-TR20.00.01; EN 837-1 / ASME B40.100) fields and the props they set:

| Field | Prop |
| --- | --- |
| Flange rating | `rating` |
| Dial size | `dial` |
| Range (max) | `max` |
| Siphon | `siphon` |
| Tag number | `tag` |

## Typical suppliers

WIKA. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
