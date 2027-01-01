# Cartridge filter / coalescer housing

Vertical cartridge filter or coalescer housing on pipe legs with a davit-hinged top closure. The closure is a hinged swing-bolt cover, a quick-opening locking-band door with pressure-warning lock, or a bolted body flange, all with a davit lifting screw. The inlet is below the tube sheet and the outlet above it, with a PDI and isolation valves across the elements, vent and drain, nameplate and earth boss. Also covers basket strainers and filter housings.

- **Standards:** ASME BPVC VIII-1, ASME B16.5
- **Model size:** 1.04 × 1.03 × 3.04 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 1 to 4, Class 300
- **P&ID tag:** F, V, PDI, PDT
- **Page:** https://decktwin.com/components/cartridge-filter

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cartridge-filter",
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
| `closure` | `"swing-bolt" \| "quick-opening" \| "bolted"` | `"swing-bolt"` |  |
| `diameter` | `number (m)` | `0.6` | 0.2 to 1.5 |
| `height` | `number (m)` | `1.6` | 0.6 to 3.5 |
| `pressure` | `number (barg)` | `20` | 3 to 150 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `inletNps` | `number (NPS, in)` | `4` |  |
| `outletNps` | `number (NPS, in)` | `4` |  |
| `tag` | `string` | `"F-200"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -0.494, 1.020, 0.000 | -1, 0, 0 | 4" | 300 |
| `outlet` | Outlet | 0.494, 2.018, 0.000 | 1, 0, 0 | 4" | 300 |
| `vent` | Vent | 0.000, 2.250, -0.470 | 0, 0, -1 | 1" | 300 |
| `drain` | Drain | 0.000, 0.450, 0.000 | 0, -1, 0 | 1" | 300 |

## P&ID

Vertical housing on legs with a tube sheet line and the cartridges as dashed lines (or a single dashed line across for the filter medium), a quick-opening or bolted closure at the top, and a PDI / PDT across inlet and outlet.

tag F · tag V · ISA PDI · ISA PDT · ISO 10628-2 / PIP PIC001 (filter: vessel with a dashed filter medium line)

ISO and PIP draw any filter as a vessel crossed by a dashed line; coalescers add "COALESCER". A horizontal vessel with a sump barrel is a filter-separator; a Y in the line is a y-strainer.

Filter / coalescer datasheet (ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Closure type | `closure` |
| Inside diameter | `diameter` |
| Height T/T | `height` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Tag number | `tag` |

## Typical suppliers

Facet (Parker) · Parker Velcon · Ergil. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
