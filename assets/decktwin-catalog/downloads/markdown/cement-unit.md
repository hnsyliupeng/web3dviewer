# Cementing unit (twin pump skid)

Offshore twin-pump cementing skid, about 7.5 × 2.5 m. Two electric-driven triplex plunger pumps (TEFC motor, guarded coupling and reduction gearbox turning when `running`, crankcase, plunger windows, fluid end with hammer-lug valve caps) feed an HP header with plug valves, transducer, gauge and pop-off valve to a 2" discharge flange. The mixing system has a recirculating mixer tub with agitator, a mixing head under the bulk cement inlet, a recirc pump and densitometer, and a mix-water inlet with butterfly valve. Two displacement tanks (`tankBbl` each) have sight gauges, a grating top, handrail and ladder, and a 4" suction header feeds both pumps. It also has an operator cabin with windows, console and roof A/C.

- **Standards:** API 10A, API 7K, DNV 2.7-3, ISO 14122
- **Model size:** 7.50 × 3.10 × 2.99 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 2 to 5, Class 150 to 2500
- **P&ID tag:** CU, X
- **Page:** https://decktwin.com/components/cement-unit

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "cement-unit",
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
| `kw` | `number (kW)` | `300` | 150 to 450 |
| `tankBbl` | `number (bbl)` | `10` | 5 to 20 |
| `dischargeRating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `2500` |  |
| `color` | `string` | `"#c8352b"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"CU-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `discharge` | HP discharge (to cement head) | -0.300, 1.550, -1.500 | 0, 0, -1 | 2" | 2500 |
| `water` | Mix water supply | 0.100, 0.758, 1.550 | 0, 0, 1 | 4" | 150 |
| `bulk` | Dry cement (bulk) inlet | -0.100, 2.358, 0.450 | 0, 1, 0 | 5" | 150 |

## P&ID

On well-service schematics: a dash-dot skid boundary with displacement / mixing tanks and two reciprocating (triplex) pump symbols discharging into a common high-pressure line to the cement head or standpipe.

tag CU · tag X · ISO 10628-2 / PIP PIC001 (package boundary; reciprocating pumps)

Twin reciprocating pumps on a skid with displacement tanks = cement unit; a single mud pump with a dampener is a mud-pump. Usually on temporary well-service layouts rather than process P&IDs.

Cementing unit datasheet (API 7K pumps, DNV 2.7-3 skid) fields and the props they set:

| Field | Prop |
| --- | --- |
| Pump driver power | `kw` |
| Displacement tank capacity | `tankBbl` |
| Discharge rating | `dischargeRating` |
| Tag number | `tag` |

## Typical suppliers

Halliburton · SLB. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
