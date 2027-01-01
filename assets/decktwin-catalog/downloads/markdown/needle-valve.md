# Needle valve (instrument)

Small-bore instrument needle valve with a forged stainless bar-stock body, integral raised-face flanges, union bonnet, panel nut, packing nut, rising stem and T-bar handle with colour cap, bleed plug and stamped tag. Sizes are NPS 1/2 to 1. `open` lifts the needle stem.

- **Standards:** ASME B16.34, MSS SP-99, ASME B16.5
- **Model size:** 0.12 × 0.10 × 0.14 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 1/2, Class 600
- **P&ID tag:** HV
- **Page:** https://decktwin.com/components/needle-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "needle-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `0.5 \| 0.75 \| 1` | `0.5` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.060, 0.000, 0.000 | -1, 0, 0 | 1/2" | 600 |
| `B` | Outlet | 0.060, 0.000, 0.000 | 1, 0, 0 | 1/2" | 600 |

## P&ID

Small bow-tie on an instrument, sample, vent or drain line (NPS 1 and below) with a stem ending in a pointed needle at the seat; often unlabelled, next to a gauge or transmitter.

tag HV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

Usually drawn smaller than line valves and attached to instrument tubing. Many P&IDs show instrument root and manifold valves only as a generic small gate symbol, or not at all; treat them as detail unless asked.

Instrument valve datasheet (MSS SP-99 / ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Questions

### What is an instrument needle valve?

An instrument needle valve is a small valve with a long tapered stem tip (the needle) that closes into a small seat. Many turns of the handle move the needle a short way, so it gives fine flow control and tight shut-off on small-bore lines.

### Where are needle valves used?

They are used as root and isolation valves for instruments such as a [pressure gauge](https://decktwin.com/components/pressure-gauge), a [pressure transmitter](https://decktwin.com/components/pressure-transmitter) or a [DP transmitter](https://decktwin.com/components/dp-transmitter), and on sample, vent and drain points. They are not meant for main process flow.

### What sizes does the model cover?

Set `nps` to 1/2, 3/4 or 1 inch and `rating` to the line class. `open` lifts the needle stem. Parker Hannifin and Hoke are typical suppliers; the geometry is generic, not vendor CAD.

## Typical suppliers

Parker Hannifin · Hoke. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
