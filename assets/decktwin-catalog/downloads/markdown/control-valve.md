# Control valve (globe)

Flanged globe control valve with a multi-spring diaphragm actuator on a two-leg cast yoke. Includes a digital valve positioner with gauges, an air filter-regulator with gauge and bowl, stainless tubing to the diaphragm casing, and a stem connector with travel pointer and scale. `open` lifts the stem through the rated travel. Face-to-face follows ISA 75.08.01.

- **Standards:** IEC 60534, ISA 75.08.01, ASME B16.34, ASME B16.5
- **Model size:** 0.46 × 0.46 × 1.00 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 300
- **P&ID tag:** CV, LV, PV, FV, TV, PCV, LCV, FCV, TCV, HCV, PDV
- **Page:** https://decktwin.com/components/control-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "control-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `open` | `number` | `0.6` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.184, 0.000, 0.000 | -1, 0, 0 | 4" | 300 |
| `B` | Outlet | 0.184, 0.000, 0.000 | 1, 0, 0 | 4" | 300 |

## P&ID

Bow-tie body with a stem up to a dome (half circle on a flat base): the spring-diaphragm actuator. A tag bubble such as LV, PV, FV, TV, PCV, LCV, FCV, TCV sits next to it, often with FC / FO / FL and a bypass globe valve drawn around it.

tag CV · ISA LV · ISA PV · ISA FV · ISA TV · ISA PCV · ISA LCV · ISA FCV · ISA TCV · ISA HCV · ISA PDV · ISA 5.1 / ISO 10628-2 (control valve with diaphragm actuator)

Dome = diaphragm actuator (control valve). A rectangle = piston actuator (usually on/off: ESDV / SDV / XV / BDV). A circle with M = MOV. A self-acting regulator (PCV with no signal line, impulse line to the pipe) uses the same body with a sensing line instead of a positioner signal.

Control valve specification sheet (IEC 60534-7 / ISA-75.25 / ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Body size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Questions

### What is a control valve?

A control valve changes the flow in a line to hold a pressure, flow, level or temperature at its set point. A controller sends a signal to the positioner, which sets the air pressure on the actuator and moves the plug to the position asked for. This model is a globe valve with a spring and diaphragm actuator, the most common type.

### What do fail closed and fail open mean?

When air or signal is lost, the spring drives the valve to its safe position. A fail closed (FC) valve needs air to open, and a fail open (FO) valve needs air to close. The choice comes from what is safe for the process, and it is written under the valve on the P&ID.

### How is a control valve shown on a P&ID, and what is a PCV?

It is a valve body with a diaphragm actuator on top and a signal line from its controller. The tag follows the loop: PV for pressure, FV for flow, LV for level and TV for temperature, as in [ISA 5.1](https://decktwin.com/standards/isa-5-1). PCV means a self-actuated pressure regulator, which senses the line pressure directly and has no controller. Many companies still write PCV for any pressure control valve. See the [diaphragm actuator symbol](https://decktwin.com/symbols/act-diaphragm) and the [pressure regulator (PCV) symbol](https://decktwin.com/symbols/regulator-pressure).

### How is a control valve sized?

By its flow coefficient, Cv or Kv, using the IEC 60534 equations, with the trim chosen to control noise and cavitation. Face-to-face dimensions of flanged globe control valves follow [ISA 75.08.01](https://decktwin.com/standards/isa-75-08-01), so valves from different makers fit the same gap. `nps` and `rating` set the body and `open` lifts the stem.

## Typical suppliers

Emerson Fisher. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
