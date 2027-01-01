# Pipe rack

Multi-tier steel pipe rack with HEB portal bents, IPE longitudinal struts and X-braced bays. The portal bents have posts with base plates, anchor bolts and cap plates, tier beams on bolted end plates and knee braces, and the struts connect on fin plates. An optional top tier carries two ladder cable trays, and an optional cantilevered grating walkway has handrails, a self-closing gate and a caged ladder. Base plates sit on y = 0 and the rack runs along X. Pipes rest on the tier beams, so bottom of pipe equals tier top of steel (`firstTier` + i × `tierSpacing`, or `tierElevations`). The walkway grating is 30 mm above the top pipe tier.

- **Standards:** EN 10365, ISO 14122-2/3/4, PIP STC01015, IEC 61537
- **Model size:** 25.54 × 7.42 × 8.10 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/pipe-rack

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pipe-rack",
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
| `bays` | `number` | `4` | 1 to 20 |
| `bayLength` | `number (m)` | `6` | 3 to 9 |
| `width` | `number (m)` | `6` | 2 to 12 |
| `tiers` | `number` | `2` | 1 to 4 |
| `firstTier` | `number (m)` | `4.5` | 2 to 8 |
| `tierSpacing` | `number (m)` | `2` | 1.2 to 4 |
| `post` | `"HEB 200" \| "HEB 240" \| "HEB 300" \| "HEB 400" \| "W10x49" \| "W12x65"` | `"HEB 300"` |  |
| `beam` | `"HEB 160" \| "HEB 200" \| "HEB 240" \| "HEB 300" \| "W8x31" \| "W10x49"` | `"HEB 200"` |  |
| `strut` | `"IPE 160" \| "IPE 200" \| "IPE 240" \| "HEA 200"` | `"IPE 200"` |  |
| `bracing` | `boolean` | `true` |  |
| `cableTray` | `boolean` | `true` |  |
| `walkway` | `boolean` | `true` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Cross-section: a portal frame (two posts and one or more tier beams) with the pipes drawn as circles resting on each tier; in plan, two parallel lines with the bent positions marked across them and the pipes as lines along the rack.

Layout plan convention (structural / plot plan drawings) (rack cross-section)

Not on P&IDs (lines there are schematic). Cable trays on the top tier appear as narrow rectangles. A single post with arms is a cable-tray support.

Pipe rack design drawing (PIP STC01015) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of bays | `bays` |
| Bay length | `bayLength` |
| Rack width | `width` |
| Number of tiers | `tiers` |
| First tier elevation | `firstTier` |
| Tier spacing | `tierSpacing` |
| Post section | `post` |
| Tier beam section | `beam` |

## Typical suppliers

Fabricated to project specification. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
