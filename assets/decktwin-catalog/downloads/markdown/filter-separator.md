# Gas filter-separator

Horizontal two-stage gas filter-separator with a coalescing filter section and vane section in the upper barrel, and one liquid sump barrel per stage with its own downcomer, level gauge and drain. A davit-hinged quick-opening closure with locking band, handwheel and pressure-warning lock gives access for element change-out. Includes saddles, sump level gauges, PDI across the elements, nameplate and lifting lugs.

- **Standards:** ASME BPVC VIII-1, ASME B16.5, API 12J
- **Model size:** 5.35 × 1.43 × 2.46 m (length × width × height) at the starting settings
- **Connections:** 5 ports, NPS 2 to 8, Class 600
- **P&ID tag:** V, F, S
- **Page:** https://decktwin.com/components/filter-separator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "filter-separator",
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
| `diameter` | `number (m)` | `0.9` | 0.3 to 2 |
| `length` | `number (m)` | `4.5` | 1.5 to 10 |
| `sumpDiameter` | `number (m)` | `0.4` | 0.2 to 0.8 |
| `pressure` | `number (barg)` | `90` | 5 to 200 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `inletNps` | `number (NPS, in)` | `8` |  |
| `outletNps` | `number (NPS, in)` | `8` |  |
| `drainNps` | `number (NPS, in)` | `2` |  |
| `insulated` | `boolean` | `false` |  |
| `tag` | `string` | `"F-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -1.350, 2.425, 0.000 | 0, 1, 0 | 8" | 600 |
| `outlet` | Outlet | 1.620, 2.425, 0.000 | 0, 1, 0 | 8" | 600 |
| `drain-1` | Drain, filter section | -0.580, 0.300, 0.000 | 0, -1, 0 | 2" | 600 |
| `drain-2` | Drain, vane section | 1.070, 0.300, 0.000 | 0, -1, 0 | 2" | 600 |
| `psv` | PSV | 0.270, 2.365, 0.000 | 0, 1, 0 | 2" | 600 |

## P&ID

Horizontal vessel with filter elements (dashed vertical lines) in the first section, a vane or mesh pack in the second, a smaller liquid sump barrel below joined by downcomers, and a quick-opening closure (thick bar) at the filter end.

tag V · tag F · tag S · ISO 10628-2 / PIP PIC001

The second barrel underneath and the filter elements distinguish it from a horizontal separator. A vertical housing with cartridges is a cartridge-filter.

Filter-separator datasheet (ASME VIII-1; API 12J) fields and the props they set:

| Field | Prop |
| --- | --- |
| Inside diameter | `diameter` |
| Length T/T | `length` |
| Sump diameter | `sumpDiameter` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Drain size | `drainNps` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Typical suppliers

Parker (PECO). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
