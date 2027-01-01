# Stud bolt set

Complete stud-bolt set for one flanged joint, with stud count, diameter and RF length from the ASME B16.5 bolting tables. Threaded A193 B7 studs have chamfered ends and B7 end marks, and each carries two A194 2H heavy hex nuts with washer face and 2H mark, set at a made-up joint grip so that a few threads protrude. Coatings are PTFE blue, hot-dip galvanised, black or zinc-nickel. `layout` places the set on the bolt circle or in a row.

- **Standards:** ASME B16.5, ASME B18.2.2, ASTM A193 B7, ASTM A194 2H, ASME PCC-1
- **Model size:** 0.13 × 0.30 × 0.29 m (length × width × height) at the starting settings
- **P&ID tag:** STUD
- **Page:** https://decktwin.com/components/stud-bolt-set

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "stud-bolt-set",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `coating` | `"ptfe-blue" \| "hot-dip" \| "black" \| "zinc-nickel"` | `"ptfe-blue"` |  |
| `layout` | `"joint" \| "row"` | `"joint"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Not drawn on P&IDs; in joint details, studs are lines through both flanges with a hex nut at each end, specified in the bill of materials by number, diameter and length.

tag STUD · Piping class item (ASME B16.5 bolting, ASTM A193 / A194); not drawn on P&IDs

Quantity and size come from ASME B16.5 tables for the NPS and class; coating from the piping or coating specification.

Piping class / bolting specification (ASME B16.5, ASTM A193 B7 / A194 2H) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Pressure class | `rating` |
| Coating | `coating` |

## Typical suppliers

Fabory. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
