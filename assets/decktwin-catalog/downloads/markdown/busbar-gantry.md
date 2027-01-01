# Substation strain gantry

Pair of substation strain gantries `span` apart, with square lattice columns on piers and box lattice girders. The gantries have earth-wire peaks with shield wires, anti-climb guards and earth bonds. Each phase of each bay has cap-and-pin glass strain strings (disc count by voltage) and a stranded conductor with about 3 % sag, twin-bundled at 420 kV. Bay width, column height and phase spacing scale with `kv`.

- **Standards:** IEC 61936-1, IEC 60383, IEC 60305, EN 50341
- **Model size:** 21.52 × 25.86 × 12.57 m (length × width × height) at the starting settings
- **P&ID tag:** BB, BUS
- **Page:** https://decktwin.com/components/busbar-gantry

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "busbar-gantry",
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
| `bays` | `number` | `2` | 1 to 6 |
| `kv` | `72.5 \| 145 \| 245 \| 420` | `145` |  |
| `span` | `number (m)` | `24` | 8 to 60 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Single-line: a thick horizontal line (busbar) with bay connections dropping from it at dots; on substation layouts and elevations the gantry is a pair of lattice columns with a girder carrying strain insulator strings and the bus conductors.

tag BB · tag BUS · IEC 60617 (single-line diagram) (busbar); layout elevation for the gantry steel

A thick line with feeders = busbar. Double-busbar stations show two parallel thick lines with a coupler bay between them.

Substation design basis (IEC 61936-1, IEC 60383 insulators) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of bays | `bays` |
| Rated voltage | `kv` |
| Gantry span | `span` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
