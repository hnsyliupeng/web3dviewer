# Fire hose reel

EN 671-1 swinging fire hose reel with 25 mm semi-rigid hose wound on a drum with a spoked front cheek. `hoseLength` sets the hose length, typically 30 m. The reel has a jet/spray shut-off nozzle in its holder, an isolating ball valve, a swivel feed through the axle and a flanged inlet. `style: open` puts it on a red pedestal with an ISO 7010 sign, and `style: cabinet` puts it in a glazed red cabinet on a galvanised stand.

- **Standards:** EN 671-1, ISO 7010, ASME B16.5
- **Model size:** 0.80 × 0.70 × 1.69 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1-1/2, Class 150
- **P&ID tag:** HR, FHR
- **Page:** https://decktwin.com/components/hose-reel

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hose-reel",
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
| `style` | `"open" \| "cabinet"` | `"open"` |  |
| `nps` | `number (NPS, in)` | `1.5` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `hoseLength` | `number (m)` | `30` | 20 to 60 |
| `tag` | `string` | `"HR-7101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Firewater inlet | -0.420, 0.400, 0.000 | -1, 0, 0 | 1-1/2" | 150 |

## P&ID

Circle with a smaller concentric circle (the drum) and the hose leaving to a nozzle, labelled HR; on the firewater P&ID a small branch off the ring main with a ball valve and HR tag.

tag HR · tag FHR · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company)

Concentric circles = reel. A riser with a nozzle barrel is a fire monitor; a box with letters FE or a cylinder outline is an extinguisher.

Fire hose reel datasheet (EN 671-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Reel style | `style` |
| Inlet size | `nps` |
| Pressure class | `rating` |
| Hose length | `hoseLength` |
| Tag number | `tag` |

## Typical suppliers

Angus Fire · NAFFCO · Vigil. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
