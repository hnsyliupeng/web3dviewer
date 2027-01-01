# Gas turbine generator (API 616)

Packaged industrial / aeroderivative gas turbine generator on a base frame with drip pan. The acoustic enclosure has opening doors, louvres, roof ventilation fans, flame / heat / gas detectors, call points and an internal maintenance monorail. The roof inlet duct leads to a multi-stage filter house with weather hoods over a bird screen, vane separator, coalescer / pre-filter cells and final cartridges, an anti-icing manifold and an access platform. The exhaust has a collector, expansion joint, silencer and stack with sampling platform. Inside are the exciter, generator with CACW cooler and terminal box, reduction gearbox, guarded couplings, inlet plenum with bell-mouth and the GT core with VSV rings and dual-fuel manifolds. Auxiliaries are a fuel gas skid, diesel duplex filter, lube console with fin-fan cooler and roof vent separator with flame trap, CO₂ cabinet and neutral earthing resistor. Size scales with `mw`.

- **Standards:** API 616, ISO 3977, ISO 21789, IEC 60034-3, API 614, ASME B16.5
- **Model size:** 16.87 × 5.13 × 16.05 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2 to 3, Class 150 to 600
- **P&ID tag:** GT, G
- **Page:** https://decktwin.com/components/gas-turbine-generator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "gas-turbine-generator",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "doorsOpen": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `mw` | `number (MW)` | `25` | 1 to 60 |
| `fuel` | `"gas" \| "dual"` | `"dual"` |  |
| `fuelNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `stackHeight` | `number (m)` | `10` | 4 to 25 |
| `cutaway` | `boolean` | `false` |  |
| `doorsOpen` | `boolean` | `false` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"GT-8100A"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `fuel-gas` | Fuel gas | 2.325, 0.900, -2.625 | 0, 0, -1 | 3" | 600 |
| `diesel` | Liquid fuel (diesel) | 0.775, 0.900, -2.625 | 0, 0, -1 | 2" | 150 |

## P&ID

Gas turbine drawn as a narrowing trapezoid (compressor), a small combustor box with the fuel line into it, and a widening trapezoid (turbine) with the exhaust leaving, coupled by the shaft to a circle with G (generator).

tag GT · tag G · ISO 10628-2 / PIP PIC001 (turbine) / IEC 60617 (generator)

On electrical single-line diagrams only the generator circle with G and ~ appears. A turbine coupled to a compressor instead of G is a turbine-driven compressor (centrifugal-compressor with driver gas-turbine). A box marked DE with G is a diesel generator.

API 616 gas turbine datasheet (+ IEC 60034-3 generator) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated output | `mw` |
| Fuel system | `fuel` |
| Fuel gas connection size | `fuelNps` |
| Flange rating | `rating` |
| Exhaust stack height | `stackHeight` |
| Tag number | `tag` |

## Typical suppliers

Solar Turbines · Siemens Energy · MAN Energy Solutions · Centrax. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
