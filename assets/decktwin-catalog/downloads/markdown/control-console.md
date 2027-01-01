# Control room operator console

CCR operator console run of 1 to 5 segments, laid out straight, angled with wedge fillers, or curved about the operator. Each segment has a compact-laminate worksurface with a rubber-nosed front edge, a lower rear monitor level on a technical base with louvred rear access doors and a recessed kick plinth, a cable basket, one or two monitor rails with arm-mounted narrow-bezel monitors, a keyboard and mouse and a 24/7 chair. A phone, desk radio and LED task lights sit at the ends. `sitStand` puts the worksurface on electric lifting columns. Monitors show procedural sample HMI pages (alarm list, mimic, trends, F&G, ESD, CCTV); pass `screens` (CanvasTexture, VideoTexture or render-target texture per monitor) for live content.

- **Standards:** ISO 11064, EN 527-1, ISA-101 (screen style)
- **Model size:** 5.82 × 2.53 × 1.49 m (length × width × height) at the starting settings
- **P&ID tag:** OWS
- **Page:** https://decktwin.com/components/control-console

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "control-console",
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
| `segments` | `number` | `3` | 1 to 5 |
| `layout` | `"straight" \| "angled" \| "curved"` | `"curved"` |  |
| `angle` | `number (°)` | `20` | 0 to 45 |
| `segmentWidth` | `number (m)` | `1.6` | 0.8 to 2.4 |
| `depth` | `number (m)` | `1.2` | 0.9 to 1.6 |
| `sitStand` | `boolean` | `false` |  |
| `deskHeight` | `number (m)` | `0.74` | 0.65 to 1.25 |
| `monitorsPerSegment` | `number` | `2` | 1 to 4 |
| `rows` | `number` | `2` | 1 to 2 |
| `monitorSize` | `number (in)` | `24` | 19 to 34 |
| `chairs` | `boolean` | `true` |  |
| `accessories` | `boolean` | `true` |  |
| `tag` | `string` | `"OWS-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: a run of desk segments (straight, angled or curved) with the monitor line along the back edge and operator chairs as circles in front, laid out facing the video wall.

tag OWS · Layout plan convention (architectural / control room layout, ISO 11064)

Only on control room layouts. A straight table with a chair is a desk; a grid of tiles on a wall is the video wall.

Control room layout / console specification (ISO 11064-3 / -4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Segments | `segments` |
| Layout | `layout` |
| Segment angle | `angle` |
| Segment width | `segmentWidth` |
| Depth | `depth` |
| Sit-stand | `sitStand` |
| Desk height | `deskHeight` |
| Monitors per segment | `monitorsPerSegment` |
| Monitor rows | `rows` |
| Monitor size | `monitorSize` |
| Tag number | `tag` |

## Typical suppliers

Winsted · Vertiv Knürr · GESAB · Thinking Space. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
