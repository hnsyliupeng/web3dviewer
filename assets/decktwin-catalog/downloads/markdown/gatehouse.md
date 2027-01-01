# Gatehouse with boom barrier

Site security gatehouse on a kerbed island with striped ends. The glazed guard hut has solid lower panels, mullions, a part-glazed door, a flat roof with a canopy over the lane, a SECURITY fascia and an inside counter with monitors and a chair. Outside are a wall-mounted AC condenser, a CCTV and floodlight pole, an automatic boom barrier cabinet with bollards and earth bond, a red and white boom with a rubber skirt, a rest post across the lane, a stop line and a road hump. `open` raises the boom.

- **Standards:** EN 12453, EN 13241, EN 12635
- **Model size:** 7.50 × 8.87 × 5.19 m (length × width × height) at the starting settings
- **P&ID tag:** GH
- **Page:** https://decktwin.com/components/gatehouse

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "gatehouse",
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
| `laneWidth` | `number (m)` | `5` | 3 to 8 |
| `open` | `number` | `0` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Site plan: a small hut rectangle on a curbed island beside the lane, a boom barrier drawn as a thick line from a pivot across the lane, and lane direction arrows.

tag GH · Layout plan convention (site plan)

Only on site and security plans.

Barrier / gate specification (EN 12453, EN 13241) fields and the props they set:

| Field | Prop |
| --- | --- |
| Lane width | `laneWidth` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
