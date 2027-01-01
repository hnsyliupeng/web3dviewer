# Ex d CCTV camera (fixed / PTZ)

Hazardous-area CCTV camera in electropolished 316L with a flameproof barrel. The barrel has bolted window and rear flanges, a glazed window, a sunshield on standoffs, a wiper, a rear gland with armoured cable, an Ex marking plate and a tag. `kind: ptz` adds the pan drive, U-yoke and tilt drive. `pan` and `tilt` (degrees) turn the head, and also aim the fixed camera on its knuckle bracket. It mounts on a galvanised pole with a gusseted base plate, anchor bolts, cable cleats and an Ex e junction box, or on a wall bracket (wall plane z = 0).

- **Standards:** IEC 60079-0 / -1 (Ex d), ATEX 2014/34/EU, IECEx, IEC 60529 (IP66/67)
- **Model size:** 0.45 × 0.63 × 3.96 m (length × width × height) at the starting settings
- **P&ID tag:** CCTV
- **Page:** https://decktwin.com/components/cctv-camera

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cctv-camera",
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
| `kind` | `"fixed" \| "ptz"` | `"ptz"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `3.5` | 1.5 to 12 |
| `pan` | `number (°)` | `25` | -180 to 180 |
| `tilt` | `number (°)` | `-12` | -90 to 40 |
| `wiper` | `boolean` | `true` |  |
| `junctionBox` | `boolean` | `true` |  |
| `tag` | `string` | `"CCTV-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Telecom layout: a camera symbol (small box with a lens) with its field-of-view wedge drawn dashed in the direction it looks; PTZ cameras marked PTZ with a full circle of coverage.

tag CCTV · Security / telecom layout convention (camera with field of view)

A wedge from a camera box is the CCTV view; a wedge from a circle with F is a flame detector cone. Not on P&IDs.

CCTV camera datasheet (IEC 60079-1, IEC 60529) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type | `kind` |
| Mounting | `mount` |
| Mounting height | `height` |
| Wiper | `wiper` |
| Junction box | `junctionBox` |
| Tag number | `tag` |

## Typical suppliers

Videotec (Pelco) · Axis · Eaton Hernis. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
