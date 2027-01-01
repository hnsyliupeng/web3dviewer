# Perimeter security fence

Straight perimeter security fence run along X, in palisade or chain-link style. The palisade style has RSJ posts at 2.75 m on concrete footings, angle rails and bolted W-section pales with triple-pointed heads. The chain-link style has tube posts at 3 m, a top rail, tension wires, 50 mm diamond mesh and diagonal braces. Topping is cranked arms with three barbed strands or a razor coil. Gate options are a double-leaf swing gate or a cantilever sliding gate with roller posts and motor operator. Warning signs and a gate earth bond are included.

- **Standards:** BS 1722-10, BS 1722-12, ASTM F567, ASTM F1184
- **Model size:** 20.31 × 0.95 × 3.02 m (length × width × height) at the starting settings
- **P&ID tag:** FNC
- **Page:** https://decktwin.com/components/perimeter-fence

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "perimeter-fence",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "length": 20
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `length` | `number (m)` | `30` | 2 to 120 |
| `style` | `"palisade" \| "chain-link"` | `"palisade"` |  |
| `height` | `number (m)` | `2.4` | 1.2 to 3.6 |
| `topping` | `"razor" \| "barbed" \| "none"` | `"razor"` |  |
| `gate` | `"none" \| "swing" \| "sliding"` | `"sliding"` |  |
| `gateWidth` | `number (m)` | `6` | 1 to 12 |
| `finish` | `"galvanised" \| "green"` | `"galvanised"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Site plan: a line with crosses at intervals (-x-x-) along the boundary, gates shown as a swing (leaf and arc) or a sliding leaf, with fence height and type noted.

tag FNC · Layout plan convention (site plan)

Only on site plans. The crosses distinguish it from a wall (solid double line) or a curb.

Fencing specification (BS 1722-10 / -12, ASTM F567) fields and the props they set:

| Field | Prop |
| --- | --- |
| Run length | `length` |
| Style | `style` |
| Height | `height` |
| Topping | `topping` |
| Gate | `gate` |
| Gate width | `gateWidth` |
| Finish | `finish` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
