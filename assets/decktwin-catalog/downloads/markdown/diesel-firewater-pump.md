# Diesel firewater pump (NFPA 20)

Diesel-driven fire pump set in firewater red, with an engine with crankcase doors and turbocharger, a residential exhaust silencer, a bunded day tank with flame arrester and sight glass, A/B starter batteries and a fire pump controller. Engine jacket water is cooled by a heat exchanger fed from the pump discharge through a duplicated NFPA 20 cooling loop (valves, strainers, regulator, solenoid) to an open waste cone, or by a radiator. `pumpType` selects a vertical turbine caisson pump driven through a fan-cooled right-angle gear and guarded cardan shaft, or a horizontal split-case (BB1 double suction) pump with packed boxes, grease-lubricated bearings, air release valve and gauges on a common skid.

- **Standards:** NFPA 20, API 610 (VS1 / BB1), ASME B16.5
- **Model size:** 5.70 × 3.27 × 8.92 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 10, Class 150
- **P&ID tag:** P, FWP
- **Page:** https://decktwin.com/components/diesel-firewater-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "diesel-firewater-pump",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "depth": 4,
    "cutaway": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `pumpType` | `"vertical" \| "split-case"` | `"vertical"` |  |
| `kw` | `number (kW)` | `750` | 100 to 2000 |
| `dischargeNps` | `number (NPS, in)` | `10` |  |
| `suctionNps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `depth` | `number (m)` | `25` | 3 to 60 |
| `caissonDiameter` | `number (m)` | `1` | 0.6 to 1.6 |
| `stages` | `number` | `3` | 1 to 8 |
| `cutaway` | `boolean` | `false` |  |
| `cooling` | `"heat-exchanger" \| "radiator"` | `"heat-exchanger"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `discharge` | Discharge | 0.852, 0.737, 0.000 | 1, 0, 0 | 10" | 150 |

## P&ID

Pump symbol (or vertical caisson pump) coupled to a rectangle marked D, DE or "diesel" for the engine driver, on a firewater (FW) line feeding the ring main, often inside a dashed pump-house boundary.

tag P · tag FWP · ISO 10628-2 / PIP PIC001; NFPA 20 fire pump

Same pump circle as any centrifugal pump: the diesel driver box, the FW line service and the firewater pump title decide it. An electric firewater (jockey) pump has M instead of DE.

Fire pump datasheet (NFPA 20, API 610 VS1 / BB1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Pump type | `pumpType` |
| Driver rated power | `kw` |
| Discharge nozzle size | `dischargeNps` |
| Suction nozzle size | `suctionNps` |
| Flange rating | `rating` |
| Setting depth | `depth` |
| Caisson diameter | `caissonDiameter` |
| Number of stages | `stages` |
| Tag number | `tag` |

## Typical suppliers

Pentair Fairbanks Nijhuis · Framo · Armstrong Fluid Technology · Randolph (right-angle gear drives). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
