# Instrument air dryer package (twin-tower desiccant)

Standalone twin-tower pressure-swing desiccant dryer skid of the kind sold separately from the compressor. Wet air passes an isolation valve, a pre-filter and a coalescer with auto drains piped to a drain header, then pneumatic butterfly switching valves under two ASME VIII towers with fill and drain ports, PSVs, gauges and lifting lugs. Check valves form the outlet manifold, a purge orifice and adjusting valve regenerate the off-line tower through an exhaust silencer, and the dry air leaves through an after-filter and dew-point transmitter; a controller shows the pressure dew point. `flow` sizes the towers, `towerHeight` sets their height and `regen: heated` adds an electric purge heater.

- **Standards:** ISO 8573-1, ISO 7183, ASME BPVC VIII-1, ASME B16.5, ISA-7.0.01
- **Model size:** 4.79 × 1.98 × 2.74 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 1 to 2, Class 150
- **P&ID tag:** X, A, IA, AT, PT, PDI
- **Page:** https://decktwin.com/components/instrument-air-dryer

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "instrument-air-dryer",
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
| `flow` | `number (Nm3/h)` | `500` | 100 to 3000 |
| `towerHeight` | `number (m)` | `1.2` | 0.8 to 3 |
| `pressure` | `number (barg)` | `13` | 7 to 20 |
| `inletNps` | `number (NPS, in)` | `2` |  |
| `outletNps` | `number (NPS, in)` | `2` |  |
| `dewPoint` | `number (°C)` | `-40` | -70 to -20 |
| `regen` | `"heatless" \| "heated"` | `"heatless"` |  |
| `tag` | `string` | `"X-4650"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Wet air inlet | -2.374, 1.218, 0.000 | -1, 0, 0 | 2" | 150 |
| `outlet` | Dry instrument air outlet | 2.374, 1.218, -0.416 | 1, 0, 0 | 2" | 150 |
| `vent` | Purge exhaust | -0.470, 1.251, -0.716 | 0, 1, 0 | 2" | 150 |
| `drain` | Filter condensate drain | -2.374, 0.298, 0.300 | -1, 0, 0 | 1" | 150 |

## P&ID

Dash-dot package boundary with pre-filter and coalescing filter (diamonds with a dashed element line) ahead of two identical tall towers (capsules, often with desiccant hatching), switching valves at the tower bottoms with a purge exhaust to a silencer, check valves and a purge orifice joining the tower tops, then an after-filter and a dew-point analyser (AT) before the dry instrument-air (IA) outlet.

tag X · tag A · tag IA · ISA AT · ISA PT · ISA PDI · ISO 10628-2 / PIP PIC001 (package boundary with contents); ISA 5.1 AT (dew point)

Two identical towers joined top and bottom by valves, with no compressor or receiver in the boundary, identify a standalone dryer; with a compressor and receiver it is an instrument-air-package. A heater on the purge line marks a heated purge dryer. ISA codes here: AT = dew point; PDI = filter dP.

Desiccant air dryer datasheet (ISO 8573-1 class, ISO 7183 rating) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated inlet flow | `flow` |
| Tower height | `towerHeight` |
| Design pressure | `pressure` |
| Inlet size | `inletNps` |
| Outlet size | `outletNps` |
| Pressure dew point | `dewPoint` |
| Regeneration | `regen` |
| Tag number | `tag` |

## Questions

### What is an instrument air dryer package?

An instrument air dryer package is a skid that removes water vapour from compressed air before it reaches control valves and instruments. Most are twin-tower desiccant dryers with a pre-filter, an after-filter, switching valves and a controller, and they dry the air to a pressure dew point of about -40 °C. It is often bought apart from the compressor, as modelled here. `flow` sizes the towers.

### How does a heatless desiccant dryer work?

Two towers filled with desiccant take turns. One tower dries the compressed air while the other is depressurised, and a small share of the dry air, often around 15 %, flows back through it to strip the moisture and leaves through a silencer. Pneumatic switching valves change over the towers every few minutes. `regen: heated` adds a purge heater, which cuts the purge air needed.

### What dew point does instrument air need?

Offshore instrument air is usually dried to a pressure dew point of -40 °C, which is ISO 8573-1 class 2 for water. ISA-7.0.01 asks for a dew point at least 10 °C below the lowest temperature the air lines will see. `dewPoint` sets the value shown on the controller and the analyser tag.

### Why are there filters before and after the dryer?

The pre-filter and coalescer remove liquid water, oil aerosol and particles that would foul the desiccant, and their auto drains are piped to a drain header. The after-filter catches desiccant dust before the air reaches valves and instruments. A dew-point transmitter at the outlet alarms if the dryer falls behind.

### Dryer skid or complete instrument air package?

Large plants often buy compressors, dryers and receivers as separate packages so each can be spared and placed on its own. Smaller units combine them on one skid: see the [instrument air package](https://decktwin.com/components/instrument-air-package). Suppliers of desiccant dryers include Atlas Copco, Parker (domnick hunter), Hankison, Pneumatech and Ingersoll Rand.

## Typical suppliers

Atlas Copco · Parker (domnick hunter) · Hankison · Pneumatech · Ingersoll Rand. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
