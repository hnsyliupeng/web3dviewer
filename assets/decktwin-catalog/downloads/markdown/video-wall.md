# Video wall

Video wall of narrow-bezel LCD tiles (0.88 mm bezel-to-bezel by default) or seamless fine-pitch LED tiles, arranged in rows × columns. It uses a floor-standing frame with uprights, rails, pop-out mounts and a base cabinet with perforated doors, or wall-mounted rails. The optional controller is a stack of 19" units behind a glazed door in the base, or a rack beside a wall-mounted wall. Tiles show procedural sample pages (CCTV, overview, mimic, helideck camera, metocean, trends, F&G); pass `screens` per tile, or set `span` to stretch screens[0] across the whole wall.

- **Standards:** ISO 11064, ISA-101 (screen style)
- **Model size:** 4.94 × 0.62 × 2.83 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/video-wall

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "video-wall",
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
| `rows` | `number` | `3` | 1 to 6 |
| `cols` | `number` | `4` | 1 to 10 |
| `diagonal` | `number (in)` | `55` | 27 to 98 |
| `bezel` | `0.88 \| 1.8 \| 3.5` | `0.88` |  |
| `technology` | `"lcd" \| "led"` | `"lcd"` |  |
| `mount` | `"floor" \| "wall"` | `"floor"` |  |
| `elevation` | `number (m)` | `0.75` | 0.4 to 2.5 |
| `controller` | `boolean` | `true` |  |
| `span` | `boolean` | `false` |  |
| `tag` | `string` | `"VW-001"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Elevation: a grid of display tiles (rows × columns) on a frame with a base cabinet; in plan, a long thin rectangle along the CCR wall with the viewing distance to the consoles dimensioned.

Layout plan convention (architectural / control room layout, ISO 11064)

Only on control room drawings.

Large-screen display specification (ISO 11064-4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rows | `rows` |
| Columns | `cols` |
| Tile diagonal | `diagonal` |
| Bezel width | `bezel` |
| Technology | `technology` |
| Mounting | `mount` |
| Bottom edge height | `elevation` |
| Video wall controller | `controller` |
| Tag number | `tag` |

## Typical suppliers

Barco · Planar. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
