# Multistage pump (BB3)

Axially split multistage between-bearings pump with stage bulges on the casing, a back-to-back crossover and a heavy single row of studs with nuts on top of the horizontal split. Side-side nozzles in the lower half let the rotor lift out without disturbing piping. It has casing vent and drain valves, seal chambers with API 682 Plan 23 seal coolers at both ends, and bearing housings with X-Y probes, RTDs and ring-oil constant-level oilers (or pressure lube from the optional console). A guarded spacer coupling connects a 2-pole motor (HV with top air-to-air cooler from 1 MW) on a drain-rim baseplate. Stages, kW and nozzle sizes drive the length and frame.

- **Standards:** API 610 (BB3), API 614, API 682, IEC 60034 / 60072, ASME B16.5
- **Model size:** 7.60 × 1.97 × 1.74 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6 to 8, Class 900
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/between-bearings-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "between-bearings-pump",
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
| `suctionNps` | `number (NPS, in)` | `8` |  |
| `dischargeNps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `900` |  |
| `kw` | `number (kW)` | `1500` | 75 to 8000 |
| `stages` | `number` | `6` | 2 to 14 |
| `lubeConsole` | `boolean` | `true` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 1.342, 0.835, 0.854 | 0, 0, 1 | 8" | 900 |
| `discharge` | Discharge | 0.107, 0.835, 0.816 | 0, 0, 1 | 6" | 900 |

## P&ID

Same centrifugal pump circle (tangential discharge, side suction), here with the driver drawn as a circle with M on the shaft. High-head water injection or export duty, often noted "multistage" or "BB3".

tag P · ISO 10628-2 / PIP PIC001

The symbol does not show between-bearings or multistage construction; pick this component when the title, datasheet or duty says multistage / BB3 / high head (e.g. water injection, pipeline booster). Otherwise use centrifugal-pump.

API 610 centrifugal pump datasheet (BB3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Driver rated power | `kw` |
| Number of stages | `stages` |
| Lube oil console (API 614) | `lubeConsole` |
| Tag number | `tag` |

## Questions

### What is a BB3 multistage pump?

A BB3 is a between-bearings, axially split, multistage centrifugal pump specified to [API 610](https://decktwin.com/standards/api-610). The rotor runs in bearings at both ends, and the casing is split horizontally on the shaft centreline. The suction and discharge nozzles are in the lower half, so the upper half lifts off for access to the rotor without disturbing the piping.

### Is this a seawater injection pump?

Yes, this is a typical choice. Water injection pumps raise filtered, deaerated seawater to the pressure needed to inject it into the reservoir. That takes a high head at a large flow, so they are usually multistage between-bearings pumps: BB3 axially split like this one, or BB5 barrel pumps (a radially split double casing) for the highest pressures. This component draws the BB3 only. Set `stages`, `kw` and `rating` (up to class 2500) for the duty.

### What else is in a seawater injection package?

Lift pumps such as a [vertical turbine pump](https://decktwin.com/components/vertical-turbine-pump) or [submersible pump](https://decktwin.com/components/submersible-pump) draw seawater, a [filter package](https://decktwin.com/components/water-filter-package) removes solids, a deaerator removes oxygen, and chemicals are dosed. [Booster pumps](https://decktwin.com/components/centrifugal-pump) then feed the injection pumps. The [offshore water injection](https://decktwin.com/examples/offshore-water-injection) example builds the whole train with two of these pumps as duty and standby.

### What auxiliaries does the model include?

API 682 Plan 23 seal coolers at both seals, bearing housings with vibration probes and RTDs, casing vents and drains, and a guarded spacer coupling to a 2-pole motor. The motor gets a top air-to-air cooler from 1 MW. Turn on `lubeConsole` for an API 614 pressure lube oil console instead of ring-oil lubrication.

## Typical suppliers

ITT Goulds · Flowserve. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
