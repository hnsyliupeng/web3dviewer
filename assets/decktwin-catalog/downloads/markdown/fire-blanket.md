# Fire blanket

Wall-mounted fire blanket in a rigid red quick-release container: back plate, shell with printed FIRE BLANKET instructions and pictogram, open bottom slot showing the folded blanket, two black pull tapes with finger loops. size picks the 1.0, 1.2 or 1.8 × 1.2 m blanket and the container (typical rigid cases ≈177 × 203 × 46 mm for 1.2 m); red fire-equipment sign above and tag bracket below. On a wall plate or stanchion.

- **Standards:** EN 1869, BS 7944, ISO 7010
- **Model size:** 0.30 × 0.05 × 0.78 m (length × width × height) at the starting settings
- **P&ID tag:** FB
- **Page:** https://decktwin.com/components/fire-blanket

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fire-blanket",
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
| `size` | `"1.0x1.0" \| "1.2x1.2" \| "1.8x1.2"` | `"1.2x1.2"` |  |
| `mount` | `"wall" \| "pole"` | `"wall"` |  |
| `height` | `number (m)` | `1.5` | 0.8 to 2 |
| `sign` | `boolean` | `true` |  |
| `tag` | `string` | `"FB-0601"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Safety equipment layouts: a small rectangle marked FB (fire blanket) on the wall of galleys, workshops and laboratories, sometimes with the pull tabs drawn below.

tag FB · Safety equipment layout convention; ISO 7010 sign

Only on safety equipment plans. FE marks an extinguisher; HR a hose reel.

Safety equipment schedule (EN 1869) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `size` |
| Mounting | `mount` |
| Mounting height | `height` |
| ISO 7010 sign | `sign` |
| Tag number | `tag` |

## Typical suppliers

Firechief · FireGuard. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
