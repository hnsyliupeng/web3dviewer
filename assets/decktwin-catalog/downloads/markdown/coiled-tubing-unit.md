# Coiled-tubing unit (reel, cabin, power pack)

Offshore coiled-tubing spread sized on a 5.6 × 3.0 × 4.7 m reel skid with a 2.9 m core. The spoked reel carries wraps of tubing (`tubingOd`, `fill`) and turns when `running`, on A-frame stands and bearings, with a chain-guarded drive sprocket with twin hydraulic motors and brakes. The axle carries an HP swivel with isolation valve, gauge and a 2" inlet flange. A level wind with guide tubes, diamond screw and a traversing carriage (`wind`) with depth counter guides the tubing paying off towards the injector, and the skid has a crash/lifting frame. With `spread`, an elevated operator cabin skid with wraparound windows and an electric hydraulic power pack (pump stack, reservoir, fan cooler, hose reels) are placed alongside and hosed to the reel drive. The injector head is not included.

- **Standards:** API RP 16ST, API 5ST, API 16A (stack, not modelled), DNV 2.7-3
- **Model size:** 13.65 × 3.53 × 5.07 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 2500
- **P&ID tag:** CTU
- **Page:** https://decktwin.com/components/coiled-tubing-unit

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "coiled-tubing-unit",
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
| `tubingOd` | `number (in)` | `1.75` | 1 to 3.5 |
| `flangeDia` | `number (m)` | `4.3` | 3.2 to 4.8 |
| `coreDia` | `number (m)` | `2.9` | 1.8 to 3.2 |
| `fill` | `number` | `0.7` | 0 to 1 |
| `wind` | `number` | `0.4` | 0 to 1 |
| `spread` | `boolean` | `true` |  |
| `color` | `string` | `"#1f5fa8"` |  |
| `running` | `boolean` | `false` |  |
| `tag` | `string` | `"CTU-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Reel swivel inlet | 0.000, 2.500, -1.770 | 0, 0, -1 | 2" | 2500 |

## P&ID

Well-intervention layouts: a reel (two concentric circles) with the tubing running over the gooseneck to the injector head (box) above the well-control stack on the well; the control cabin and power pack are rectangles beside the reel.

tag CTU · Layout plan convention (well-intervention spread)

Temporary equipment, not shown on process P&IDs. The stack below the injector is a well-control item (bop-stack).

Coiled tubing equipment datasheet (API RP 16ST, API 5ST tubing) fields and the props they set:

| Field | Prop |
| --- | --- |
| Tubing OD | `tubingOd` |
| Reel flange diameter | `flangeDia` |
| Reel core diameter | `coreDia` |
| Tag number | `tag` |

## Questions

### What is a coiled tubing unit?

A coiled tubing unit runs a long continuous steel tube into a live well without joints to make up. It is used for well clean-outs, nitrogen lifting, acid jobs, logging and milling. The spread has the reel, an injector head that grips and pushes the tubing, a well control stack, an operator cabin and a hydraulic power pack.

### What is a coiled tubing reel?

The reel is the large spool that stores the tubing. A hydraulic drive keeps tension on the tubing as it is run in or pulled out, and the level wind lays it evenly across the drum. A swivel on the axle lets fluid be pumped through the tubing while the reel turns. Tubing sizes run from about 1 in to 3-1/2 in OD; set `tubingOd` and `fill` for the size and how full the reel is.

### What does the model include?

It includes the reel skid with drive, brakes, swivel and level wind (`wind`, `running`). `spread` adds the cabin and power pack beside it. The injector head and well control stack are not included. Set `flangeDia` and `coreDia` for the reel size.

## Typical suppliers

Weatherford. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
