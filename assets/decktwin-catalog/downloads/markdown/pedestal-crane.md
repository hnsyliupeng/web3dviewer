# Offshore pedestal crane

Diesel-hydraulic offshore pedestal crane with a wire-luffed lattice boom of tubular chords and lacing. The flanged pedestal has a bolted slew bearing with external gear, twin slew drives, caged ladders, and rest and ring platforms. The machinery house has louvres, a cooler and an exhaust, and the crane has main and auxiliary winches, a counterweight and an operator cab beside the boom foot. An A-frame gantry carries lead sheaves and the upper luffing block, with a 6-fall luffing tackle, a floating spreader with LMI load cell, pendants, boom backstops and a boom-angle indicator. The boom head has rope keepers, an anemometer, aviation lights and an anti-two-block weight and switch. A 4-fall hook block with a latched hook, a whip line and ball, and an optional braced boom rest along +X are included. Sheave pitch diameters meet API 2C D/d ≥ 18. `slew` (deg, counter-clockwise from above, 0 = boom along +X), `luff` (boom angle) and `hook` (drop below the head sheaves) move the boom, ropes and blocks. `luff` is clamped between the rest angle and 78°.

- **Standards:** API Spec 2C, EN 13852-1, ISO 14122-3/4, DNV-ST-0378
- **Model size:** 35.75 × 6.23 × 39.46 m (length × width × height) at the starting settings
- **P&ID tag:** CR
- **Page:** https://decktwin.com/components/pedestal-crane

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pedestal-crane",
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
| `boomLength` | `number (m)` | `36` | 20 to 60 |
| `slew` | `number (deg)` | `0` | -180 to 180 |
| `luff` | `number (deg)` | `42` | -7 to 78 |
| `hook` | `number (m)` | `14` | 2.6 to 60 |
| `pedestalHeight` | `number (m)` | `10` | 5 to 25 |
| `swl` | `number (t)` | `25` | 2 to 100 |
| `boomRest` | `boolean` | `true` |  |
| `tag` | `string` | `"CR-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Plan view: the pedestal as a circle at the crane position with the maximum (and minimum) working radius drawn as large dashed circles around it, the boom as a line, and laydown areas and lift paths inside the radius; tagged CR- with SWL at radius.

tag CR · Layout plan convention (lifting / materials-handling study); API Spec 2C

The large dashed reach circle identifies it. A small post with a short jib and no reach study is a davit-crane. Not on P&IDs, except a diesel or hydraulic utility tie-in.

Offshore crane datasheet (API Spec 2C / EN 13852-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Boom length | `boomLength` |
| Pedestal height | `pedestalHeight` |
| Safe working load | `swl` |
| Boom rest | `boomRest` |
| Tag number | `tag` |

## Questions

### What is a pedestal crane?

A pedestal crane is a slewing crane mounted on a fixed column, the pedestal, rather than on tracks or wheels. Offshore it lifts cargo between supply vessels and the platform deck and moves equipment around the topsides. This model is a diesel-hydraulic crane with a lattice boom, a machinery house and an operator cab on a slew bearing.

### Which standards apply to offshore cranes?

API Spec 2C covers offshore pedestal-mounted cranes, and EN 13852-1 covers general-purpose offshore cranes in Europe. Both set dynamic factors for lifts from a moving supply boat, and DNV-ST-0378 covers offshore and platform lifting appliances. The sheaves in the model meet the API 2C D/d ratio of at least 18.

### How do I pose the crane?

`slew` turns the crane, `luff` sets the boom angle and `hook` sets the hook drop. `boomLength`, `pedestalHeight` and `swl` match the crane datasheet, and `boomRest` adds a boom rest. Liebherr and PALFINGER are typical suppliers; the geometry is generic, not vendor CAD.

## Typical suppliers

Liebherr · PALFINGER. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
