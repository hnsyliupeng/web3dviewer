# Fiscal metering skid

Liquid or gas fiscal metering skid with parallel ultrasonic or turbine meter runs between inlet and outlet headers with blind-flanged ends. Each run has an inlet block valve, a basket strainer with DP gauge, a plate flow conditioner, 10D / 5D straight lengths, a P transmitter, duplicate TTs plus a test thermowell, a thermal relief valve and a motor-operated DBB outlet valve with body bleed. The skid also has a prover header with MOV diverters, a prover return with check valve, a sampler, a densitometer loop, a local JB and an overhead cable tray. `runs` sets the run count and skid width.

- **Standards:** API MPMS Ch. 4 / 5, ISO 17089-1, AGA 9, ASME B16.5, ASME B16.10
- **Model size:** 9.54 × 4.88 × 2.67 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 6 to 10, Class 600
- **P&ID tag:** X, A, FE, FT, FQI, FQ, PT, TT, AT
- **Page:** https://decktwin.com/components/metering-skid

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "metering-skid",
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
| `runs` | `number` | `3` | 1 to 6 |
| `meterType` | `"ultrasonic" \| "turbine"` | `"ultrasonic"` |  |
| `headerNps` | `number (NPS, in)` | `10` |  |
| `runNps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `tag` | `string` | `"X-R150"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -4.733, 1.713, -1.756 | -1, 0, 0 | 10" | 600 |
| `outlet` | Outlet | 4.733, 1.713, -1.756 | 1, 0, 0 | 10" | 600 |
| `prover-out` | To prover | 4.733, 0.548, -1.756 | 1, 0, 0 | 6" | 600 |
| `prover-return` | From prover | 4.733, 0.548, 1.506 | 1, 0, 0 | 6" | 600 |

## P&ID

Dash-dot boundary with an inlet header and outlet header joined by parallel meter runs; each run has an inlet block valve, strainer, flow element (FE / FQ, ultrasonic or turbine) with PT and TT, and an outlet valve; a prover connection and sampler may be shown.

tag X · tag A · ISA FE · ISA FT · ISA FQI · ISA FQ · ISA PT · ISA TT · ISA AT · ISO 10628-2 / PIP PIC001 (package boundary with contents); ISA 5.1 FE / FQ

Parallel identical runs between two headers identify it. A single flowmeter in a line is an instrument, not a metering skid; a compact prover (X-R155 type) is a separate box connected by the prover loop. ISA codes here: AT = sampler / densitometer.

Fiscal metering system datasheet (API MPMS Ch. 4 / 5, AGA 9 / ISO 17089-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of meter runs | `runs` |
| Meter type | `meterType` |
| Header size | `headerNps` |
| Meter run size | `runNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What is a metering skid?

A metering skid is a packaged flow measurement station that measures oil or gas accurately enough for sale or tax, called fiscal or custody transfer metering. It has parallel meter runs between inlet and outlet headers, with strainers, flow conditioners, pressure and temperature transmitters and a sampler. The meters report to a flow computer in the control room or a nearby panel.

### Why are there several meter runs?

Parallel runs share the flow so each meter works in its best range, and a spare run lets one meter be taken out for service or proving without stopping flow. The straight lengths before and after each meter (10D and 5D here) and the flow conditioner give the meter a settled flow profile. `runs` sets the run count.

### How are the meters checked?

Liquid meters are proved in service against a known volume. The prover header and MOV diverters on this skid send flow to a [compact prover](https://decktwin.com/components/compact-prover) or a pipe prover and back. Gas ultrasonic meters are usually calibrated at a flow lab and checked with diagnostics instead. API MPMS Chapters 4 and 5 cover proving and metering.

### Which meter type should I pick?

Set `meterType` to `ultrasonic` or `turbine`. [Ultrasonic flowmeters](https://decktwin.com/components/ultrasonic-flowmeter) suit gas and large liquid lines, with no moving parts and low pressure drop. Turbine meters are common for light liquids. Set `headerNps`, `runNps` and `rating` to the design.

## Typical suppliers

Emerson (Daniel) · KROHNE · Sensia / SLB (Caldon). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
