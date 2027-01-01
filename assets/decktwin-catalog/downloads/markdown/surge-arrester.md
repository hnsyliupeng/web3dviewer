# Surge arrester (station class)

Station-class metal-oxide surge arrester on a tubular support: one to four stacked housed units (by system voltage) with pressure-relief vents, top terminal and a hanging grading ring from 145 kV. It stands on an insulating base of four small post insulators, with an insulated lead to a surge counter / leakage monitor on the column and an earth lead to an inspection pit.

- **Standards:** IEC 60099-4, IEC 60099-5, IEC 61936-1
- **Model size:** 1.00 × 1.19 × 5.35 m (length × width × height) at the starting settings
- **P&ID tag:** SA, LA
- **Page:** https://decktwin.com/components/surge-arrester

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "surge-arrester",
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
| `kv` | `72.5 \| 145 \| 245 \| 420` | `145` |  |
| `insulation` | `"porcelain" \| "composite"` | `"composite"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Single-line: a rectangle (non-linear resistor) with an arrow inside pointing to earth, connected from the line to the earth symbol, usually at transformer terminals and line entries.

tag SA · tag LA · IEC 60617 (single-line diagram); IEC 60099-4

Rectangle with an internal arrow to earth = surge arrester; a plain rectangle to earth on a neutral is a neutral earthing resistor. LA (lightning arrester) is an older name.

Surge arrester datasheet (IEC 60099-4) fields and the props they set:

| Field | Prop |
| --- | --- |
| System voltage | `kv` |
| Housing insulation | `insulation` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
