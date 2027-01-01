# Coriolis flowmeter

Dual bent-tube Coriolis mass flowmeter: flanged process connections, flow-splitting manifolds, a welded stainless U-shaped case enclosing the tubes, purge / rupture-disc connections, a flow-direction arrow and an integral transmitter with core processor and Ex d head. Tubes hang below the line for liquid or stand above it for gas.

- **Standards:** ISO 10790, API MPMS 5.6, ASME B16.5, IEC 60079-1
- **Model size:** 0.75 × 0.21 × 0.79 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3, Class 300
- **P&ID tag:** FE, FT, FIT, FQT
- **Page:** https://decktwin.com/components/coriolis-flowmeter

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "coriolis-flowmeter",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `tubes` | `"down" \| "up"` | `"down"` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"FT-1501"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.375, 0.000, 0.000 | -1, 0, 0 | 3" | 300 |
| `B` | Outlet | 0.375, 0.000, 0.000 | 1, 0, 0 | 3" | 300 |

## P&ID

Inline box on the line, often with a U or double-U loop drawn inside, joined to an FT / FIT bubble (integral transmitter). Frequently only a generic FE box with "CORIOLIS" or "MASS" written beside it.

tag FE · ISA FE · ISA FT · ISA FIT · ISA FQT · ISA 5.1 (flow element + transmitter); no agreed ISA element shape for Coriolis

ISA 5.1 has no dedicated Coriolis element, so legends differ; read the text beside the box, the instrument index or the datasheet for the technology. Common on chemical injection, condensate, fiscal liquid and test separator outlets. ISA codes here: FQT = totaliser.

Coriolis mass flowmeter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Installation orientation (tubes) | `tubes` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Micro Motion). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
