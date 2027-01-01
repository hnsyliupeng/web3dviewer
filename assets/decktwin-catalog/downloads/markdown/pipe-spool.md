# Pipe spool

Shop-fabricated straight pipe spool in B36.10 pipe with weld-neck flanged or B16.25 bevelled ends and butt welds. Options include aluminium-jacketed insulation with stainless banding and ISO 14726 service identification bands. NPS, schedule, class and length drive the geometry.

- **Standards:** ASME B36.10M, ASME B16.5, ASME B16.25, ISO 14726
- **Model size:** 3.00 × 0.32 × 0.32 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **Page:** https://decktwin.com/components/pipe-spool

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "pipe-spool",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `schedule` | `"10" \| "20" \| "40" \| "STD" \| "80" \| "XS" \| "160" \| "XXS" \| "10S" \| "40S" \| "80S"` | `"40"` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `length` | `number (m)` | `3` | 0.3 to 12 |
| `ends` | `"flanged" \| "plain" \| "flanged-plain"` | `"flanged"` |  |
| `insulated` | `boolean` | `false` |  |
| `service` | `"none" \| "oil" \| "gas" \| "multiphase" \| "water" \| "seawater" \| "firewater" \| "steam" \| "air" \| "nitrogen" \| "chemical" \| "flare" \| "drain" \| "fuel-gas" \| "diesel" \| "potable" \| "cooling"` | `"oil"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A (flange) | -1.500, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | End B (flange) | 1.500, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

A solid line labelled with its line number (size-service-number-class-insulation, e.g. 8"-PG-2101-D6A-N); flanged joints appear as short double bars across the line. Insulation is marked by the H / IH suffix or a dashed outline along the line.

ISO 10628-2 / PIP PIC001 (piping)

Process lines are thick solid; utility and minor lines thinner; instrument signal lines are dashed (electrical) or with hash marks (pneumatic). Each line number between two nozzles becomes one spool run.

Line list / piping class (ASME B31.3, B36.10) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Wall schedule | `schedule` |
| Flange rating (from class) | `rating` |
| End connection | `ends` |
| Insulation | `insulated` |
| Service code | `service` |

## Typical suppliers

Johns Manville (metal jacketing). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
