# Heat detector

Ex d fixed-temperature / rate-of-rise heat detector with a red flameproof head and a finned sensing element inside a guard cage. It has an alarm LED, a gland and a stopping plug, and the rating is shown on the tag. `mount: ceiling` hangs it under steel on a beam clamp and drop rod, with the origin on the underside of the steel and the head below. `mount: wall` puts it under a stainless shelf bracket.

- **Standards:** EN 54-5, IEC 60079-1
- **Model size:** 0.18 × 0.15 × 0.48 m (length × width × height) at the starting settings
- **P&ID tag:** HD, TSH, TAH
- **Page:** https://decktwin.com/components/heat-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "heat-detector",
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
| `drop` | `number (m)` | `0.3` | 0.12 to 3 |
| `rating` | `number (°C)` | `78` | 57 to 182 |
| `tag` | `string` | `"HD-2101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Circle (or square on NFPA-style legends) with H or HD, placed on the ceiling plan of enclosed modules or near specific equipment (turbine hoods, battery rooms); fixed-temperature or rate-of-rise noted beside it.

tag HD · ISA TSH · ISA TAH · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company)

Letters inside the circle distinguish detector types: H heat, S smoke, F flame, G gas. On some P&IDs heat detection is a TSH bubble or a fusible-plug loop on the instrument air.

Heat detector datasheet (EN 54-5) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Drop rod length | `drop` |
| Rated temperature | `rating` |
| Tag number | `tag` |

## Typical suppliers

Eaton Crouse-Hinds · Autronica · Patol · Honeywell. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
