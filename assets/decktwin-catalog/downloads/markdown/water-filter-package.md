# Multimedia filter package

Seawater / produced-water multimedia pressure filter skid with 2 to 4 vertical filter vessels on legs. Each vessel has top media-loading and side media-removal manways, air-release valves and drains. Front face piping has four pneumatically actuated wafer butterfly valves per vessel (service in, service out, backwash in, backwash out) on inlet, outlet, backwash-in and backwash-out headers. The skid also has a gear-operated backwash supply valve, bed DP gauges, sample points, header transmitters and flow meters, and a filter control panel with solenoid air tubing and cable tray.

- **Standards:** ASME BPVC VIII-1, AWWA B100, ASME B16.5, API 609
- **Model size:** 7.20 × 3.54 × 3.48 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 6, Class 150
- **P&ID tag:** X, A, F, PDT, PDI, FT
- **Page:** https://decktwin.com/components/water-filter-package

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "water-filter-package",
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
| `filters` | `number` | `3` | 2 to 4 |
| `filterDiameter` | `number (m)` | `1.2` | 0.6 to 2.4 |
| `filterHeight` | `number (m)` | `1.8` | 1.2 to 3 |
| `pressure` | `number (barg)` | `10` | 4 to 20 |
| `headerNps` | `number (NPS, in)` | `6` |  |
| `branchNps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `tag` | `string` | `"X-W330"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Raw water in | -3.575, 3.166, 0.395 | -1, 0, 0 | 6" | 150 |
| `outlet` | Filtered water out | 3.575, 0.816, 0.395 | 1, 0, 0 | 6" | 150 |
| `backwash` | Backwash waste out | 3.575, 2.566, 1.157 | 1, 0, 0 | 6" | 150 |

## P&ID

Dash-dot package boundary with two to four vertical filter vessels in parallel between inlet and outlet headers, each crossed by dashed lines for the media bed, plus backwash and air-scour headers with butterfly valves.

tag X · tag A · tag F · ISA PDT · ISA PDI · ISA FT · ISO 10628-2 / PIP PIC001 (package boundary with contents) (filter: vessel crossed by a dashed medium line)

Parallel identical filter vessels with backwash lines = multimedia filter package. A single cartridge housing is cartridge-filter.

Filter package datasheet (AWWA B100 / ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of filters | `filters` |
| Filter diameter | `filterDiameter` |
| Filter height | `filterHeight` |
| Design pressure | `pressure` |
| Header size | `headerNps` |
| Branch size | `branchNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Typical suppliers

Evoqua · Pure Aqua · ISI Water · Ecologix. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
