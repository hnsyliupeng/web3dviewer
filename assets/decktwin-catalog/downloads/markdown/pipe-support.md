# Pipe support

Pipe support on a steel T-post with anchored base plate, stiffeners and earthing boss. Types are a resting T-shoe on a PTFE slide pad, a guided shoe with bolted guide angles, an anchor (line stops plus guides, welded), a U-bolt on a wear pad, a dummy leg welded to an elbow, and a trunnion under a base elbow. Shoe height is 100 mm (150 mm insulated) and length is 300 to 600 mm by size. `height` is the bottom-of-pipe elevation, and `pipe` shows the supported line.

- **Standards:** MSS SP-58, ASME B31.3, EN 10365
- **Model size:** 1.40 × 0.47 × 1.17 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/pipe-support

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pipe-support",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "type": "guide",
    "pipe": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `type` | `"shoe" \| "guide" \| "anchor" \| "u-bolt" \| "dummy-leg" \| "trunnion"` | `"shoe"` |  |
| `nps` | `number (NPS, in)` | `6` |  |
| `height` | `number (m)` | `1` | 0.3 to 4 |
| `insulated` | `boolean` | `false` |  |
| `pipe` | `boolean` | `false` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On isometrics and GAs: a mark at the support point with its type code (shoe, guide G, line stop LS, anchor A, dummy leg DL, trunnion) and number; in section, the pipe resting on a shoe on a steel member or post.

Piping support convention (isometric / GA support marks); MSS SP-58

Not on P&IDs. An anchor is often drawn as a cross on the pipe; a guide as two short bars either side; a shoe as a small rectangle under the pipe.

Pipe support schedule (MSS SP-58 / ASME B31.3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Support type | `type` |
| Pipe size | `nps` |
| Support height | `height` |
| Insulated line | `insulated` |

## Typical suppliers

Piping Technology & Products · Øglænd System · APP (Advanced Piping Products). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
