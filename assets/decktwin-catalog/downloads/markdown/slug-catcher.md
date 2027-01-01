# Finger-type slug catcher

Pipeline-terminal finger slug catcher built from line pipe. An inlet header splits the flow into parallel upper separation fingers, downcomers drop liquid into sloped storage fingers below, gas risers at the end of the separation fingers join a gas header, and the low end of the storage fingers runs into a liquid header. It stands on concrete sleepers with pipe shoes and steel portals, with girth welds every 12 m.

- **Standards:** ASME B31.8, ASME B16.5, ASME B36.10
- **Model size:** 40.16 × 10.56 × 5.48 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 10 to 24, Class 600
- **P&ID tag:** V, LT, PT
- **Page:** https://decktwin.com/components/slug-catcher

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "slug-catcher",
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
| `fingers` | `number` | `4` | 2 to 10 |
| `fingerNps` | `number (NPS, in)` | `36` |  |
| `length` | `number (m)` | `36` | 12 to 120 |
| `slope` | `number (%)` | `1` | 0 to 3 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `inletNps` | `number (NPS, in)` | `24` |  |
| `gasNps` | `number (NPS, in)` | `20` |  |
| `liquidNps` | `number (NPS, in)` | `10` |  |
| `tag` | `string` | `"SC-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -2.134, 3.019, 0.000 | -1, 0, 0 | 24" | 600 |
| `gas` | Gas outlet | 13.486, 5.076, 5.615 | 0, 0, 1 | 20" | 600 |
| `liquid` | Liquid outlet | 37.934, 1.057, 0.000 | 1, 0, 0 | 10" | 600 |

## P&ID

An inlet header splitting into several parallel, slightly sloped long pipes (fingers), with gas risers from the top of the fingers to a gas header and the liquid draining to a liquid header at the low end.

tag V · ISA LT · ISA PT · ISO 10628-2 / PIP PIC001 (pipeline terminal)

Parallel sloped fingers between headers identify a finger slug catcher; a vessel-type slug catcher is drawn as a large horizontal separator.

Slug catcher datasheet (ASME B31.8) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of fingers | `fingers` |
| Finger size | `fingerNps` |
| Finger length | `length` |
| Slope | `slope` |
| Flange rating | `rating` |
| Inlet size | `inletNps` |
| Gas outlet size | `gasNps` |
| Liquid outlet size | `liquidNps` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
