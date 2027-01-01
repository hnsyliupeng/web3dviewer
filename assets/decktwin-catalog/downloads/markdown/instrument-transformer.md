# Instrument transformer (CT / VT / CVT)

Single-phase outdoor instrument transformer on a tubular support, available as a CT, VT or CVT. `kind: ct` is head type, with the oil-filled head on a tall insulator, P1/P2 primary pads and an oil-level bellows. `kind: vt` is inductive, with a ribbed base tank and a single top terminal. `kind: cvt` has stacked capacitor units on an electromagnetic-unit tank. Each has a secondary terminal box with a conduit to grade, an earth bond, and a grading ring at 245 kV and above.

- **Standards:** IEC 61869-2, IEC 61869-3, IEC 61869-5, IEC 60071-1
- **Model size:** 0.87 × 1.48 × 5.73 m (length × width × height) at the starting settings
- **P&ID tag:** CT, VT, CVT
- **Page:** https://decktwin.com/components/instrument-transformer

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "instrument-transformer",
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
| `kind` | `"ct" \| "vt" \| "cvt"` | `"ct"` |  |
| `kv` | `72.5 \| 145 \| 245 \| 420` | `145` |  |
| `insulation` | `"porcelain" \| "composite"` | `"porcelain"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Single-line: a current transformer is a small circle threaded on the primary conductor (or a loop) with its secondary leads; a voltage transformer is a pair of small overlapping circles connected from the line to earth. A CVT adds a capacitor stack (two parallel plates) above the VT.

tag CT · tag VT · tag CVT · IEC 60617 (single-line diagram); IEC 61869

Circle on the line = CT; two circles from line to earth = VT. Small overlapping circles in a feeder (not to earth) are a power transformer. CT also collides with cooling-tower tags on process drawings: context decides.

Instrument transformer datasheet (IEC 61869-2 / -3 / -5) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Rated voltage | `kv` |
| External insulation | `insulation` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
