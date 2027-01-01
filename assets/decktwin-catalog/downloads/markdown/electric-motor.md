# Electric motor (IEC TEFC)

Foot-mounted totally enclosed fan-cooled cage induction motor (IM B3, IC411) with a finned frame, end shields with condensate drain plugs and regreasing nipples from frame 225, and a fan cowl with grille. The feet sit on machined soleplates with anchor bolts, and it has a terminal box, lifting eyes, an earth boss and a nameplate showing the IEC 60072 frame chosen from kW and poles. An anti-condensation heater box is optional, and above 1 MW it becomes an HV machine with a top air-to-air cooler (IC611). The shaft lies along +X, and the shaft end and cooling fan turn when `running`.

- **Standards:** IEC 60034, IEC 60072-1, EN 50347
- **Model size:** 1.13 × 0.68 × 0.63 m (length × width × height) at the starting settings
- **P&ID tag:** PM, KM
- **Page:** https://decktwin.com/components/electric-motor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "electric-motor",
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
| `kw` | `number (kW)` | `75` | 0.37 to 5000 |
| `poles` | `2 \| 4 \| 6` | `4` |  |
| `heater` | `boolean` | `true` |  |
| `terminalBox` | `"side" \| "top"` | `"side"` |  |
| `color` | `string` | `"#355f80"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Circle with M (IEC: M with 3~ underneath for a three-phase AC motor), drawn coupled to the driven machine on P&IDs and hanging from a feeder on single-line diagrams.

tag PM · tag KM · IEC 60617 (motor) / ISA 5.1

Circle with G is a generator. A circle with M on top of a valve stem is a motor actuator (MOV), not a separate motor. A circle with M inside a square is used by some legends for a motor-driven package.

Electric motor datasheet (IEC 60034-1 / IEC 60072) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated power | `kw` |
| Number of poles | `poles` |
| Anti-condensation heater | `heater` |
| Terminal box position | `terminalBox` |
| Tag number | `tag` |

## Typical suppliers

WEG · ABB. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
