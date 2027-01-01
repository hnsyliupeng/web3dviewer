# Cold vent stack

Atmospheric cold vent with a flanged inlet turning up through a long-radius elbow with a low-point drain, and a riser with flanged spools. The top carries an end-of-line deflagration arrester (element housing, insect screen and weather hood) or a plain open tip, with day-marking bands and an obstruction light. The stack is self-supported, in a three-leg braced tower or guyed, and an access platform and caged ladder serve the arrestor on taller stacks.

- **Standards:** API 521, ISO 16852, API 2000, ICAO Annex 14, ISO 14122
- **Model size:** 2.43 × 3.31 × 15.00 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 8, Class 150
- **P&ID tag:** VS
- **Page:** https://decktwin.com/components/vent-stack

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vent-stack",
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
| `height` | `number (m)` | `15` | 4 to 40 |
| `nps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `support` | `"self" \| "braced" \| "guyed"` | `"braced"` |  |
| `arrestor` | `boolean` | `true` |  |
| `tag` | `string` | `"VS-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Vent inlet | -0.802, 0.900, 0.000 | -1, 0, 0 | 8" | 150 |

## P&ID

A line turning up into an open-ended stack with an arrow or "to atmosphere" at the top, often with a flame arrester (box with parallel lines) at or near the tip; labelled VENT or VS-.

tag VS · ISO 10628-2 / PIP PIC001 (vent to atmosphere, flame arrester)

No flame symbol: a cold vent. An open-ended small-bore line ending in a goose-neck or "TO ATM" is a vent connection, not a stack.

Vent stack datasheet (API 521 dispersion, ISO 16852 flame arrester) fields and the props they set:

| Field | Prop |
| --- | --- |
| Stack height | `height` |
| Stack size | `nps` |
| Flange rating | `rating` |
| Support type | `support` |
| Flame arrester | `arrestor` |
| Tag number | `tag` |

## Questions

### What is a cold vent stack?

A cold vent stack is a vertical pipe that releases hydrocarbon gas to the air unburnt, high enough for it to disperse safely. It is used where the release is small or occasional, such as tank and glycol still vents, low-pressure relief and maintenance depressuring, or where a flare is not practical. API 521 covers the design.

### Vent stack or flare stack?

A [flare stack](https://decktwin.com/components/flare-stack) burns the gas, so its height is set by heat radiation. A vent stack has no pilots and no flame, and its height and position are set by dispersion: the gas must be below its lower flammable limit, and below toxic limits, before it reaches people, air intakes or ignition sources. Offshore, a [vent boom](https://decktwin.com/components/vent-boom) carries the vent out over the sea.

### Why is there a flame arrester at the tip?

Lightning or static can ignite a vent. An end-of-line deflagration arrester, tested to ISO 16852, stops the flame from burning back down into the stack. Other vents use a plain open tip with a purge and a snuffing system. `arrestor` switches between the arrester and the open tip.

### Can a PSV discharge to a vent stack?

Yes, when the fluid and the amount can be released safely unburnt. A relief header collects the [pressure safety valve](https://decktwin.com/components/pressure-safety-valve) outlets and runs to the stack, with a low-point drain so liquid cannot collect. Large, toxic or liquid releases go to a flare system instead. Set `height`, `nps` and `support` (`self`, `braced` or `guyed`) for the stack.

## Typical suppliers

Protego · Storagetech. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
