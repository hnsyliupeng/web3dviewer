# UPS and battery cabinets

Industrial UPS line-up on a base frame, with rectifier, inverter, AC distribution and battery sections. The rectifier / charger and inverter have a static bypass, and each has a mimic panel, lamps and louvred doors. The AC distribution section has meters and an MCB window. VRLA battery cabinets have shelves of 12 V blocks, inter-block links, string labels and a DC breaker, and `doorOpen` swings the battery doors. Top gland plates, hinges, locks, an earth boss and a tag plate are included. `kva` adds an inverter section above 120 kVA.

- **Standards:** IEC 62040-1, IEC 62040-3, IEC 62485-2, IEC 60896-21
- **Model size:** 4.09 × 0.98 × 2.31 m (length × width × height) at the starting settings
- **P&ID tag:** UPS, BAT, DB
- **Page:** https://decktwin.com/components/ups-battery-cabinet

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "ups-battery-cabinet",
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
| `kva` | `number (kVA)` | `60` | 10 to 400 |
| `batteryCabinets` | `number` | `2` | 1 to 6 |
| `doorOpen` | `boolean` | `false` |  |
| `tag` | `string` | `"UPS-8701"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Rectifier (square with a diagonal, ~ above and = below) feeding a DC link with a battery (pairs of long and short parallel lines), then an inverter (= / ~), often with a static bypass switch drawn around them, inside a UPS boundary.

tag UPS · tag BAT · tag DB · IEC 60617 (single-line diagram)

Square with a diagonal is the IEC converter: ~ / = is a rectifier or charger, = / ~ an inverter, ~ / ~ a frequency converter (VFD). Battery alone (long and short lines) is a DC battery bank.

UPS datasheet (IEC 62040-3, batteries IEC 60896-21) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated output | `kva` |
| Battery cabinets | `batteryCabinets` |
| Tag number | `tag` |

## Typical suppliers

Vertiv (Chloride) · Eaton · Legrand · EnerSys. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
