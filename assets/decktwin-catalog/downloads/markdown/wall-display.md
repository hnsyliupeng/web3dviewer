# Wall / ceiling display or panel PC

Single large-format display or industrial panel PC. The display mounts on a tilting wall bracket (wall plane at z = 0), a ceiling drop pole with yoke, or a mobile stand on castors. The panel PC has a stainless IP66 bezel, function keys and status LEDs. It shows a procedural sample page (`content`: CCTV, overview, mimic, trend, alarm, F&G, ESD, metocean, helideck, KPIs) or a live `screen` texture (CanvasTexture, VideoTexture, render target).

- **Standards:** VESA MIS-F, ISA-101 (screen style), IEC 60529 (panel PC IP66)
- **Model size:** 1.23 × 0.14 × 0.71 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/wall-display

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "wall-display",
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
| `size` | `number (in)` | `55` | 10 to 98 |
| `mount` | `"wall" \| "ceiling" \| "stand"` | `"wall"` |  |
| `style` | `"display" \| "panel-pc"` | `"display"` |  |
| `elevation` | `number (m)` | `1.8` | 0.6 to 3 |
| `ceilingHeight` | `number (m)` | `3` | 2.4 to 6 |
| `tilt` | `number (°)` | `0` | -10 to 30 |
| `content` | `"cctv" \| "overview" \| "mimic" \| "trend" \| "alarm" \| "fg" \| "esd" \| "weather" \| "helideck" \| "kpi" \| "off"` | `"cctv"` |  |
| `tag` | `string` | `"DSP-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Control room or equipment-room layout: a thin rectangle on the wall (plan) or a framed screen on a bracket (elevation), labelled with its size and content.

Layout plan convention (control room / instrument layout)

A single screen; a grid of tiles is the video wall.

Display specification (ISO 11064-4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Screen size | `size` |
| Mounting | `mount` |
| Style | `style` |
| Mounting height | `elevation` |
| Tag number | `tag` |

## Typical suppliers

Barco · Planar. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
