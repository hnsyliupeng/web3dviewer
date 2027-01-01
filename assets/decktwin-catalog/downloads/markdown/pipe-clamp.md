# Pipe clamp

Pipe clamps after MSS SP-58 in two-bolt, three-bolt and riser forms. The two-bolt clamp (Type 4) has two formed straps with a load bolt above and a bolt below the pipe. The three-bolt clamp (Type 3) has long upper ears with a load bolt and a spacer bolt, for heavier or insulated lines. Both hang on a weldless eye nut and threaded rod from a lug on a short beam. The riser clamp has two bent bars bolted across a vertical pipe, with ears bearing on channel supports. Strap, bolt and rod sizes follow typical light-series tables.

- **Standards:** MSS SP-58, MSS SP-69, ASME B31.3
- **Model size:** 1.20 × 0.50 × 1.13 m (length × width × height) at the starting settings
- **P&ID tag:** HGR
- **Page:** https://decktwin.com/components/pipe-clamp

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pipe-clamp",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "pipe": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `type` | `"three-bolt" \| "two-bolt" \| "riser"` | `"three-bolt"` |  |
| `nps` | `number (NPS, in)` | `6` |  |
| `rod` | `number (m)` | `0.6` | 0.15 to 2 |
| `pipe` | `boolean` | `false` |  |
| `finish` | `"galvanised" \| "painted"` | `"galvanised"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Not on P&IDs. On support drawings and isometrics a hanger is marked at the support point with its type (e.g. a rod hanger with a clamp, MSS type 3 or 4), and in detail the pipe circle is shown gripped by the clamp straps hanging from a rod.

tag HGR · Piping support convention (isometric / support detail); MSS SP-58 / SP-69

A clamp hanging on a rod is a hanger; a shoe on steel is a pipe-support. Riser clamps carry vertical pipe at floor penetrations.

Pipe support schedule (MSS SP-58 / SP-69) fields and the props they set:

| Field | Prop |
| --- | --- |
| Clamp type | `type` |
| Pipe size | `nps` |
| Hanger rod length | `rod` |
| Finish | `finish` |

## Typical suppliers

Anvil International · Piping Technology & Products. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
