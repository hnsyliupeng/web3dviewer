# Wellhead control panel (WHCP)

Skid-mounted hydraulic wellhead control panel. A stainless cabinet with louvres and a canopy holds one control module per well (SCSSV and SSV gauges, pilot relay block, selector valves, trip / reset buttons), supply / HP / LP header gauges, the hydraulic reservoir with sight glass, two air-driven pumps, an electric pump and filters, all tubed to a bulkhead plate. The side carries an ESD push-button, fusible-loop and hi/lo pilot connections and an air filter-regulator. An open rack beside it carries nitrogen-precharged bladder accumulators. The double doors swing open with `doorsOpen`. The component has no ports, because the outputs are 1/4" to 1/2" control tubing.

- **Standards:** API 6A, API 14D, API RP 14C, ISO 10418, IEC 60079
- **Model size:** 3.61 × 1.81 × 2.38 m (length × width × height) at the starting settings
- **P&ID tag:** X, WHCP
- **Page:** https://decktwin.com/components/wellhead-control-panel

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "wellhead-control-panel",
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
| `wells` | `number` | `6` | 1 to 12 |
| `accumulators` | `number` | `6` | 2 to 12 |
| `doorsOpen` | `boolean` | `true` |  |
| `tag` | `string` | `"X-N270"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A rectangle (local panel) labelled WHCP with hydraulic signal lines (marked with L) running to each well's SCSSV, SSV and wing valve actuators, and an ESD / fusible-loop input.

tag X · tag WHCP · ISA 5.1 (panel; hydraulic signal lines marked L) / API RP 14C

One hydraulic line per actuator per well. A box with only one hydraulic supply line is an HPU (hydraulic power unit), not the WHCP.

Wellhead control panel datasheet (API RP 14C / ISO 10418) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of wells | `wells` |
| Number of accumulators | `accumulators` |
| Tag number | `tag` |

## Questions

### What is a wellhead control panel (WHCP)?

A wellhead control panel (WHCP) is a hydraulic control unit that opens and closes the safety valves on one or more wells: the downhole safety valve (SCSSV), the surface safety valve (SSV) on the tree and often the wing valve. It supplies hydraulic pressure to hold the valves open and releases it to close them on a shutdown. `wells` sets the number of well control modules.

### What makes the panel shut a well in?

An ESD signal or push button, a melted fusible plug in the fire loop, or a high or low pressure pilot on the flowline, as [API RP 14C](https://decktwin.com/standards/api-14c) describes. The valves close in order: the wing valve first, then the master valve, then the SCSSV last. They are opened in the reverse order. This keeps the downhole valve from closing against flow.

### What is inside a wellhead control panel?

A hydraulic reservoir, air-driven and electric pumps, filters, and accumulators that store pressure. Separate headers supply the SSV actuators and the higher pressure that the SCSSV needs, and each well has its own module with gauges, selector valves and trip and reset buttons. `accumulators` sets the bottle rack and `doorsOpen` opens the cabinet doors.

### Who makes wellhead control panels?

Suppliers include SLB, NOV, Sysargus and Proserv. Panels are built to order for the number of wells, the valve pressures and the hazardous area. Deck Twin is not a supplier: this is a generic 3D model for layouts and digital twins. See also the [christmas tree](https://decktwin.com/components/christmas-tree) that it controls.

## Typical suppliers

SLB · NOV (Texas Oil Tools) · Sysargus · Proserv. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
