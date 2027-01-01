# TEG regeneration package

TEG glycol regeneration skid with a fire-tube reboiler, still column, flash drum, filters and glycol pumps. The fire-tube reboiler has a bolted bundle flange, natural-draft burner, flame arrestor, fuel train, stripping-gas rotameter and guided exhaust stack, and is mounted on a portal frame over the surge drum. The still column has a finned reflux condenser and vent, and the flash drum has a PSV and level control valve. The skid also has sock and carbon filters, a lean/rich exchanger, vertical in-line glycol pumps with check valves, a top platform with caged ladder and a BMS panel. Pumps, vessel sizes and stack height are props.

- **Standards:** API 12GDU, ASME BPVC VIII-1, ASME B16.5, ISO 14122
- **Model size:** 7.71 × 3.27 × 7.74 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 1 to 3, Class 150 to 600
- **P&ID tag:** X, A, C
- **Page:** https://decktwin.com/components/teg-regeneration

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "teg-regeneration",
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
| `reboilerDiameter` | `number (m)` | `1` | 0.6 to 1.8 |
| `reboilerLength` | `number (m)` | `4` | 3.5 to 7 |
| `stillDiameter` | `number (m)` | `0.36` | 0.25 to 0.6 |
| `stackHeight` | `number (m)` | `7.5` | 5 to 12 |
| `pumps` | `number` | `2` | 1 to 3 |
| `kw` | `number (kW)` | `7.5` | 1.5 to 30 |
| `glycolNps` | `number (NPS, in)` | `2` |  |
| `leanRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `tag` | `string` | `"C-5350"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `rich-in` | Rich glycol in | 3.834, 1.208, -1.161 | 1, 0, 0 | 2" | 150 |
| `lean-out` | Lean glycol out | -0.484, 1.458, 1.381 | 0, 0, 1 | 2" | 600 |
| `vent` | Still vent | 1.116, 6.358, -0.475 | 0, 1, 0 | 3" | 150 |
| `fuel` | Fuel gas | -3.834, 0.958, 0.331 | -1, 0, 0 | 1" | 150 |

## P&ID

Dash-dot package boundary with a horizontal reboiler (capsule with a U-shaped fire tube drawn inside), a short packed still column standing on top of it with the vent to atmosphere, a surge drum and lean-glycol pumps; rich TEG in, lean TEG out to the contactor.

tag X · tag A · tag C · ISO 10628-2 / PIP PIC001 (package boundary with contents)

The reboiler with a fire-tube and a vertical still on top identifies it. The tall TEG contactor column itself is a separate item (column).

Glycol regeneration package datasheet (API 12GDU) fields and the props they set:

| Field | Prop |
| --- | --- |
| Reboiler diameter | `reboilerDiameter` |
| Reboiler length | `reboilerLength` |
| Still column diameter | `stillDiameter` |
| Exhaust stack height | `stackHeight` |
| Number of lean glycol pumps | `pumps` |
| Pump driver power | `kw` |
| Glycol connection size | `glycolNps` |
| Lean glycol rating | `leanRating` |
| Tag number | `tag` |

## Typical suppliers

Croft Systems · Kimray · Cimarron. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
