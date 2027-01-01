# Electromagnetic flowmeter

Electromagnetic (mag) flowmeter with a flanged sensor tube, a PTFE or rubber liner flared over the raised faces, stainless grounding rings with tabs and braided earth straps, a coil housing and an integral Ex d transmitter on a junction neck. Face-to-face follows the ISO 13359 short series, and ports sit on the grounding ring faces.

- **Standards:** ISO 13359, ISO 6817, ASME B16.5, IEC 60079-1
- **Model size:** 0.26 × 0.29 × 0.42 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** FE, FT, FIT
- **Page:** https://decktwin.com/components/magnetic-flowmeter

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "magnetic-flowmeter",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `liner` | `"ptfe" \| "rubber"` | `"ptfe"` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"FT-4101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.128, 0.000, 0.000 | -1, 0, 0 | 4" | 300 |
| `B` | End B | 0.128, 0.000, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Inline box (or circle) on the line marked M, joined to an FT bubble. Some legends use a generic FE with "MAG" written beside it.

tag FE · ISA FE · ISA FT · ISA FIT · ISA 5.1 (flow element + transmitter); magnetic element drawn as a box or circle with M

Only for conductive liquids (water, produced water, seawater, chemicals); a meter on a gas line is never a mag meter. A circle with M on a valve stem is a motor actuator, not a flowmeter.

Magnetic flowmeter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Liner material | `liner` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Endress+Hauser. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
