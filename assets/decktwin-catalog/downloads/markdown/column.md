# Trayed / packed column

Tall trayed or packed column such as a TEG contactor, amine absorber or condensate stabiliser. It has a skirt with access openings, a UG-27 shell, a davit manway per section plus the sump, feed, reflux, reboiler-return and overhead nozzles, P/T gauges per section and a sump level bridle. Ring platforms stand at every manway and at most 6 m apart with alternating caged ladders, with a top davit above. Skirt fireproofing, lifting trunnions and a tailing lug are included. Internals are sieve trays with downcomers or packed beds with distributors.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, ISO 14122, API 12GDU, API 2218
- **Model size:** 4.13 × 3.65 × 22.93 m (length × width × height) at the starting settings
- **Connections:** 8 ports, NPS 2 to 8, Class 600
- **P&ID tag:** T, C, V
- **Page:** https://decktwin.com/components/column

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "column",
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
| `internals` | `"trayed" \| "packed"` | `"trayed"` |  |
| `diameter` | `number (m)` | `1.5` | 0.6 to 5 |
| `height` | `number (m)` | `18` | 6 to 50 |
| `sections` | `number` | `2` | 1 to 6 |
| `pressure` | `number (barg)` | `70` | 3 to 150 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `feedNps` | `number (NPS, in)` | `8` |  |
| `overheadNps` | `number (NPS, in)` | `8` |  |
| `bottomsNps` | `number (NPS, in)` | `4` |  |
| `refluxNps` | `number (NPS, in)` | `3` |  |
| `insulated` | `boolean` | `false` |  |
| `fireproofing` | `boolean` | `true` |  |
| `tag` | `string` | `"T-300"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `feed` | Feed | -1.035, 12.730, 0.000 | -1, 0, 0 | 8" | 600 |
| `overhead` | Overhead vapour | 0.000, 21.610, 0.000 | 0, 1, 0 | 8" | 600 |
| `reflux` | Reflux / lean solvent | -0.852, 20.500, -0.492 | -0.87, 0, -0.5 | 3" | 600 |
| `reboiler` | Reboiler return | -0.517, 4.660, -0.896 | -0.5, 0, -0.87 | 8" | 600 |
| `bottoms` | Bottoms | 1.003, 2.258, 0.000 | 1, 0, 0 | 4" | 600 |
| `psv` | PSV | 0.000, 21.503, -0.398 | 0, 1, 0 | 3" | 600 |
| `vent` | Vent | -0.344, 21.493, 0.199 | 0, 1, 0 | 2" | 600 |
| `drain` | Drain | 0.487, 2.258, -0.844 | 0.5, 0, -0.87 | 2" | 600 |

## P&ID

Tall vertical capsule with trays drawn as short horizontal lines alternating from the left and right walls (segmental trays), or a section with crossed diagonals for packing; overhead at the top, bottoms at the bottom, feed and reflux on the side.

tag T · tag C · tag V · ISO 10628-2 / PIP PIC001

Alternating tray lines or an X-crossed packed bed = column (TEG contactor, absorber, stabiliser). A shorter vessel with only a mesh pad is a vertical-separator.

Column / tower datasheet (ASME VIII-1; tray or packing sheet) fields and the props they set:

| Field | Prop |
| --- | --- |
| Internals | `internals` |
| Inside diameter | `diameter` |
| Height T/T | `height` |
| Number of sections | `sections` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Feed nozzle size | `feedNps` |
| Overhead nozzle size | `overheadNps` |
| Bottoms nozzle size | `bottomsNps` |
| Reflux nozzle size | `refluxNps` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
