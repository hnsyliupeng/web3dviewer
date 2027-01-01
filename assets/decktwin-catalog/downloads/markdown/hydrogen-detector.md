# Hydrogen gas detector

Fixed hydrogen detector for battery and UPS rooms, electrolysers and fuel-cell enclosures. Round Ex d head with screwed lid, lid tag, LED and side gland; catalytic sinter or MEMS sensor with PTFE membrane pointing down, inside a hollow collector cone with calibration spout to catch rising lighter-than-air gas. mount ceiling hangs it from a beam clamp and drop rod on a stainless angle bracket (origin on the ceiling); wall puts it on a wall plate near the ceiling.

- **Standards:** IEC 60079-29-1, IEC 60079-29-2, IEC 60079-1, IEC 62485-2
- **Model size:** 0.22 × 0.13 × 0.43 m (length × width × height) at the starting settings
- **P&ID tag:** GDH, GD, AT
- **Page:** https://decktwin.com/components/hydrogen-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hydrogen-detector",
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
| `mount` | `"ceiling" \| "wall"` | `"ceiling"` |  |
| `drop` | `number (m)` | `0.15` | 0 to 1 |
| `height` | `number (m)` | `2.7` | 0.8 to 5 |
| `sensor` | `"catalytic" \| "mems"` | `"catalytic"` |  |
| `collector` | `boolean` | `true` |  |
| `tag` | `string` | `"GDH-8401"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

F&G or HVAC layout: a gas-detector symbol with H2 written beside it, placed at the ceiling high point of battery rooms, UPS rooms and electrolyser enclosures; on C&E charts an AT bubble with the % LEL set points.

tag GDH · tag GD · ISA AT · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company)

Hydrogen detectors sit at ceiling level (H2 is lighter than air); hydrocarbon point detectors in process areas are usually lower.

Gas detector datasheet (IEC 60079-29-1; IEC 62485-2 battery rooms) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Drop rod length | `drop` |
| Mounting height | `height` |
| Sensor type | `sensor` |
| Collector cone | `collector` |
| Tag number | `tag` |

## Typical suppliers

Crowcon. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
