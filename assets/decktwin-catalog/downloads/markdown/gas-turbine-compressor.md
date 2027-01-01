# Gas-turbine-driven compressor train

Mechanical-drive train with a two-shaft gas turbine in an acoustic enclosure driving an API 617 barrel or horizontally split centrifugal compressor through a guarded coupling. The turbine has a filter house with weather hoods and filter stages, an exhaust silencer and stack, a fuel gas skid, a lube console with fin-fan cooler and an internal monorail. The compressor has an anti-surge valve, suction strainer and dry gas seal panel. This is a preset of `centrifugal-compressor` with the gas-turbine driver.

- **Standards:** API 616, API 617, API 614, API 692, API 671, ASME B16.5
- **Model size:** 15.29 × 5.99 × 10.83 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 3 to 16, Class 600
- **P&ID tag:** K, C, GT
- **Page:** https://decktwin.com/components/gas-turbine-compressor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "gas-turbine-compressor",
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
| `suctionNps` | `number (NPS, in)` | `16` |  |
| `dischargeNps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `mw` | `number (MW)` | `12` | 2 to 40 |
| `casing` | `"barrel" \| "split"` | `"barrel"` |  |
| `nozzles` | `"up" \| "down"` | `"up"` |  |
| `cutaway` | `boolean` | `false` |  |
| `doorsOpen` | `boolean` | `false` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"K-2300"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 4.554, 3.682, 0.000 | 0, 1, 0 | 16" | 600 |
| `discharge` | Discharge | 3.489, 3.682, 0.000 | 0, 1, 0 | 12" | 600 |
| `recycle` | Anti-surge recycle | 3.489, 3.034, -1.511 | 0, 0, -1 | 6" | 600 |
| `fuel-gas` | Fuel gas | -6.215, 0.900, -2.750 | 0, 0, -1 | 3" | 600 |

## P&ID

A gas turbine (narrowing trapezoid, combustor box with the fuel line, widening trapezoid) coupled by its shaft to a compressor trapezoid, wide end at suction; anti-surge recycle and blowdown lines around the compressor.

tag K · tag C · tag GT · ISO 10628-2 / PIP PIC001

A compressor coupled to a motor circle with M is the motor-driven version (centrifugal-compressor). A turbine coupled to a G circle is a gas-turbine-generator.

API 616 gas turbine + API 617 compressor datasheets fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Turbine rated power | `mw` |
| Casing type | `casing` |
| Nozzle orientation | `nozzles` |
| Tag number | `tag` |

## Questions

### What is a gas turbine compressor?

The term is used two ways. Here it means a gas-turbine-driven compressor train: a gas turbine used as a mechanical drive for a separate process gas compressor, as in gas export, gas lift, reinjection and pipeline stations. Every gas turbine also has its own air compressor at the front, which feeds air to the combustor. That is part of the turbine itself and is not a separate component here.

### Why a two-shaft gas turbine?

In a two-shaft turbine the gas generator and the power turbine run on separate shafts. The power turbine can then run over a wide range of speeds to suit the compressor, while the gas generator runs at its own best speed. That makes speed control of the compressor simple without a variable speed drive.

### Gas turbine or electric motor?

A gas turbine burns fuel gas from the process and needs no large power supply, so it is common offshore and at remote pipeline stations. Where there is grid power, or a platform is being electrified, an electric motor drive is often chosen instead. Use [centrifugal-compressor](https://decktwin.com/components/centrifugal-compressor) with `driver` set to `motor` for that. For a gas turbine that drives a generator instead, see the [gas turbine generator](https://decktwin.com/components/gas-turbine-generator).

### What is in the model?

A gas turbine in an acoustic enclosure with filter house, exhaust silencer and stack, fuel gas skid and lube console, driving an API 617 barrel or horizontally split centrifugal compressor with an anti-surge valve, suction strainer and dry gas seal panel. `mw` sizes the train, and `cutaway` and `doorsOpen` show the inside of the enclosure.

## Typical suppliers

Solar Turbines · Siemens Energy · Baker Hughes. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
