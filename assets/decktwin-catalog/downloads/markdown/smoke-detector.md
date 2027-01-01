# Smoke detector

Optical (photoelectric) smoke detector for enclosed rooms such as the LER, CCR and accommodation. A white head with smoke entry vents sits on a mounting base and steel conduit back box, with a remote indicator LED, conduit and stopping plug. The origin is on the ceiling, and `drop` > 0 hangs the detector under steel on a beam clamp and rod.

- **Standards:** EN 54-7
- **Model size:** 0.27 × 0.36 × 0.10 m (length × width × height) at the starting settings
- **P&ID tag:** SD
- **Page:** https://decktwin.com/components/smoke-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "smoke-detector",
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
| `drop` | `number (m)` | `0` | 0 to 1.5 |
| `alarm` | `boolean` | `false` |  |
| `tag` | `string` | `"SD-9101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Circle (or square) with S or SD on the ceiling plan of enclosed rooms: LER, CCR, accommodation and HVAC ducts (duct detectors marked D).

tag SD · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company)

Same family as the heat detector: read the letter. BS-style legends draw a smoke detector as a circle with S; NFPA-style may use a square or SD in a circle.

Smoke detector datasheet (EN 54-7) fields and the props they set:

| Field | Prop |
| --- | --- |
| Drop rod length | `drop` |
| Remote indicator LED | `alarm` |
| Tag number | `tag` |

## Typical suppliers

Autronica · Apollo · Hochiki. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
