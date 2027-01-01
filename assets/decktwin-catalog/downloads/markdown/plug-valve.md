# Plug valve (lubricated)

Short-pattern lubricated taper plug valve with a tall cast plug chamber, bolted top cover and gland, bottom cover with adjusting screw, stop lugs, sealant (lubricant) fitting on the stem, flow arrow and nameplate. Operated by a square-head wrench up to NPS 6 and a worm gear above that. `open` turns the wrench or indicator a quarter turn.

- **Standards:** API 599, API 6D, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.80 × 0.25 × 0.39 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** HV
- **Page:** https://decktwin.com/components/plug-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "plug-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `operator` | `"auto" \| "wrench" \| "gear"` | `"auto"` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.152, 0.000, 0.000 | -1, 0, 0 | 4" | 300 |
| `B` | End B | 0.152, 0.000, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Bow-tie with a small rectangle (the plug) at the centre where the triangles meet; manual plug valves show a wrench or T on the stem.

tag HV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Legends vary: some draw a plug valve as a bow-tie with a filled triangle-in-circle, others as a ball valve with "P" or "PLUG". Check the legend; the valve code in the line class confirms it.

Plug valve datasheet (API 599 / API 6D) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Operator | `operator` |
| Tag number | `tag` |

## Typical suppliers

Flowserve Nordstrom. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
