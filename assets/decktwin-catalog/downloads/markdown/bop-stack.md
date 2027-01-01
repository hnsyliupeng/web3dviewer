# BOP stack (surface)

Surface blowout preventer stack on a casing head: single ram, drilling spool, double ram and annular preventer, with bolted bonnets, operating cylinders and ram locks along X. The drilling spool carries the choke (+Z) and kill (-Z) lines, each with a manual gate and a hydraulic HCR valve and a crossover to a B16.5 flange. Hydraulic hoses run from a junction plate to every function, inside a yellow handling frame with padeyes. Body proportions are typical for a 13-5/8" 10k stack and scale with bore and pressure.

- **Standards:** API 16A, API 53, API 6A, API 6B / 6BX, API 16D
- **Model size:** 3.93 × 3.60 × 6.46 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 3, Class 2500
- **P&ID tag:** BOP
- **Page:** https://decktwin.com/components/bop-stack

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "bop-stack",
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
| `bore` | `11 \| 13.625 \| 18.75 \| 21.25` | `13.625` |  |
| `pressureRating` | `5000 \| 10000 \| 15000` | `10000` |  |
| `handlingFrame` | `boolean` | `true` |  |
| `closed` | `boolean` | `false` |  |
| `tag` | `string` | `"BOP-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `choke` | Choke line | 0.000, 2.006, 1.891 | 0, 0, 1 | 3" | 2500 |
| `kill` | Kill line | 0.000, 2.006, -1.641 | 0, 0, -1 | 2" | 2500 |

## P&ID

A vertical stack of boxes: the annular preventer on top (tapered or rounded), ram preventers (rectangles with rams drawn from both sides, labelled pipe / blind / shear), and a drilling spool with the choke and kill lines and their valves leaving each side.

tag BOP · ISO 10628-2 / PIP PIC001 valves; API 6A / API RP 14C wellhead conventions; API 16A / API 53 BOP schematic

Rams drawn as boxes with side rams distinguish a BOP from a christmas tree (bow-tie valves). Only on drilling or well-control schematics, not process P&IDs.

BOP stack datasheet (API 16A / API 53) fields and the props they set:

| Field | Prop |
| --- | --- |
| Bore | `bore` |
| Rated working pressure | `pressureRating` |
| Handling frame | `handlingFrame` |
| Tag number | `tag` |

## Typical suppliers

SLB (Cameron) · Baker Hughes (Hydril). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
