# Open-path gas detector

Line-of-sight IR gas detector pair with transmitter and receiver heads on pan/tilt mounts, facing each other along X. Each head has a stainless barrel, yellow hood, lens window and alignment sight. `separation` sets the path between the two stanchions, and `beam` draws the beam for coverage studies.

- **Standards:** IEC 60079-29-4, EN 60079-29-4
- **Model size:** 6.26 × 0.47 × 1.21 m (length × width × height) at the starting settings
- **P&ID tag:** OGD, OPGD, GD, AT
- **Page:** https://decktwin.com/components/open-path-gas-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "open-path-gas-detector",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "separation": 6
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `separation` | `number (m)` | `20` | 2 to 120 |
| `height` | `number (m)` | `1` | 0.5 to 4 |
| `beam` | `boolean` | `true` |  |
| `tag` | `string` | `"OGD-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Two symbols, a transmitter and a receiver, at the two ends of a straight dashed beam line across the area, often labelled OGD with the path length and LEL·m set points.

tag OGD · tag OPGD · tag GD · ISA AT · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); IEC 60079-29-4

The beam line between a pair of symbols identifies it; a single symbol with a cone is a flame detector. Some legends draw an arrow from transmitter to receiver.

Open-path gas detector datasheet (IEC 60079-29-4) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Path length | `separation` |
| Mounting height | `height` |
| Tag number | `tag` |

## Questions

### How does an open-path gas detector work?

A transmitter sends an infrared beam to a receiver across an open area. Hydrocarbon gas in the path absorbs certain IR wavelengths, and the receiver reports the result in LEL·m, the concentration multiplied by the length of the cloud. It is certified to IEC 60079-29-4.

### How long can the beam be?

Most models cover paths from a few metres to over 100 metres, and some reach about 200 metres. `separation` sets the distance between the two heads, and `beam` draws the line of sight for coverage studies.

### Where is it used?

Along process area boundaries, fence lines, pipe racks and between modules, where a single beam can watch a line that would need many point detectors. Fire and gas mapping usually combines it with [point gas detectors](https://decktwin.com/components/point-gas-detector) and [acoustic leak detectors](https://decktwin.com/components/acoustic-gas-leak-detector).

## Typical suppliers

Honeywell · Dräger · Det-Tronics · MSA. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
