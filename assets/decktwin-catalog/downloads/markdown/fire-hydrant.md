# Pillar fire hydrant

Dry-barrel pillar hydrant on an underground firewater main. Below grade: flanged horizontal inlet (port inlet, hollow bore), long-radius shoe on a foot and concrete thrust block, buried riser with drain into a gravel pocket. At grade: bolted breakaway flange. Above: red barrel with casting bands and reflective marker, two 2½" brass hose outlets left and right and an optional 4½" pumper outlet to the front, each with a chained cap and pentagon nut, bolted bonnet, weather shield and pentagon operating nut. bury sets the inlet depth.

- **Standards:** AWWA C502, EN 14384, NFPA 24, ASME B16.5
- **Model size:** 0.88 × 0.52 × 2.60 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 6, Class 150
- **P&ID tag:** FH, HYD
- **Page:** https://decktwin.com/components/fire-hydrant

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "fire-hydrant",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `outlets` | `number` | `3` | 2 to 3 |
| `bury` | `number (m)` | `1.2` | 0.6 to 2.5 |
| `tag` | `string` | `"FH-7101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Firewater inlet | -0.550, -1.200, 0.000 | -1, 0, 0 | 6" | 150 |

## P&ID

Fire-protection layouts: a hydrant symbol (a circle with outlet stubs, or a pillar with two side outlets) on the underground firewater main, tagged H or FH; on the firewater P&ID a branch off the ring with an isolation valve.

tag FH · tag HYD · F&G / safety layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); NFPA 24 / EN 14384

A riser with a nozzle barrel is a fire monitor; a reel is a hose reel. Pillar hydrants are onshore; offshore uses hose stations and monitors on the ring main.

Fire hydrant datasheet (AWWA C502 / EN 14384) fields and the props they set:

| Field | Prop |
| --- | --- |
| Inlet size | `nps` |
| Pressure class | `rating` |
| Outlets | `outlets` |
| Bury depth | `bury` |
| Tag number | `tag` |

## Typical suppliers

NAFFCO · Mueller · American Flow Control. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
