# Power transformer (oil-immersed)

Oil-immersed ONAN / ONAF power transformer on a bunded steel plinth with skids. Pressed-steel radiator banks have isolating valves and side-blow fans. The conservator has a magnetic level gauge, OLTC sight glass, Buchholz relay and silica-gel breathers, and the OLTC compartment has a motor drive and protective relay. Bushing CT boxes sit on outdoor turrets, and the transformer has a cover access ladder from 10 MVA, a pressure relief device, a marshalling kiosk with OTI / WTI and a rating plate. Tank size follows the MVA rating, and terminations are air-filled cable boxes or porcelain bushings on the cover.

- **Standards:** IEC 60076-1, IEC 60076-2, IEC 60137, IEC 60214-1, IEC 60296
- **Model size:** 4.92 × 3.25 × 4.47 m (length × width × height) at the starting settings
- **P&ID tag:** TR, TX
- **Page:** https://decktwin.com/components/transformer

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "transformer",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "terminations": "outdoor"
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `mva` | `number (MVA)` | `20` | 1 to 60 |
| `hvKv` | `6.6 \| 11 \| 13.8 \| 33 \| 66 \| 132` | `33` |  |
| `lvKv` | `0.69 \| 3.3 \| 6.6 \| 11 \| 13.8 \| 33` | `11` |  |
| `cooling` | `"ONAN" \| "ONAF"` | `"ONAF"` |  |
| `terminations` | `"cable-box" \| "outdoor"` | `"cable-box"` |  |
| `oltc` | `boolean` | `true` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"TR-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Two overlapping circles (one per winding) on the single-line diagram, with the HV feeder above and the LV feeder below. Winding symbols (Δ, Y, Yn) and the MVA / kV rating are written beside it; a diagonal arrow through both circles marks an on-load tap changer.

tag TR · tag TX · IEC 60617 (single-line diagram)

Two circles = two-winding transformer; three circles = three-winding. ANSI drawings show two facing coils instead. Two circles are not used in a P&ID instrument context, so this symbol is almost always electrical.

Transformer datasheet / rating plate (IEC 60076-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated power | `mva` |
| HV rated voltage | `hvKv` |
| LV rated voltage | `lvKv` |
| Cooling (ONAN / ONAF) | `cooling` |
| Terminations | `terminations` |
| On-load tap changer | `oltc` |
| Tag number | `tag` |

## Typical suppliers

Hitachi Energy · Siemens Energy. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
