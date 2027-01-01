# Diesel generator set (emergency / standby)

Turbocharged diesel generator set on a double-wall sub-base day tank, with an inline-6 or V12/V16/V20 engine with rocker covers, insulated exhaust manifolds, turbochargers and air cleaners. It has a flywheel housing with starters, an alternator with terminal box, a front radiator with pusher fan, anti-vibration isolators, a closed crankcase ventilation filter, batteries and a controller. The exhaust rises through bellows to a silencer with a flanged outlet. `enclosure` puts it in an ISO 20 ft / 40 ft high-cube container with corrugated walls, sand-trap intake louvres with damper actuators, a radiator discharge louvre, opening side doors, clean-agent fire suppression and the silencer on the roof. Engine, alternator and radiator size with `kw`.

- **Standards:** ISO 8528, IEC 60034-1, ISO 3046, ISO 668 (container), NFPA 110, ASME B16.5
- **Model size:** 5.00 × 2.23 × 4.00 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 1 to 12, Class 150
- **P&ID tag:** G, EDG, DG
- **Page:** https://decktwin.com/components/diesel-generator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "diesel-generator",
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
| `kw` | `number (kWe)` | `1000` | 100 to 3000 |
| `enclosure` | `"open" \| "container"` | `"open"` |  |
| `doorsOpen` | `boolean` | `false` |  |
| `fuelNps` | `number (NPS, in)` | `1` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"G-9310"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `exhaust` | Exhaust outlet | -0.996, 3.983, 0.000 | 0, 1, 0 | 12" | 150 |
| `fuel` | Diesel supply | -1.225, 0.250, -1.200 | 0, 0, -1 | 1" | 150 |

## P&ID

Rectangle for the diesel engine (marked D or DE) coupled to a circle with G and ~ for the alternator. On P&IDs it appears with its diesel (DF) supply line from a day tank and an exhaust line.

tag G · tag EDG · tag DG · IEC 60617 (generator) / layout and P&ID convention for the engine

G with a turbine trapezoid is a gas-turbine-generator. DE coupled to a pump is a diesel-firewater-pump.

Generating set datasheet (ISO 8528 / ISO 3046, NFPA 110) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated output (kWe) | `kw` |
| Enclosure | `enclosure` |
| Fuel connection size | `fuelNps` |
| Tag number | `tag` |

## Typical suppliers

Caterpillar · Cummins · mtu (Rolls-Royce Power Systems) · Perkins. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
