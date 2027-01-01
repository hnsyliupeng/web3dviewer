# Sight glass

Flanged double-window sight flow indicator with a clear flow bore, opposed borosilicate windows on gaskets in bolted square retainers, and a hinged stainless flapper that swings with flow. Flanges are integral raised-face, and face-to-face follows typical vendor tables for class 150 / 300.

- **Standards:** ASME B16.5, ASME B31.3
- **Model size:** 0.28 × 0.23 × 0.23 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 150
- **P&ID tag:** SG, FG
- **Page:** https://decktwin.com/components/sight-glass

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "sight-glass",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `indicator` | `"flapper" \| "none"` | `"flapper"` |  |
| `flow` | `number` | `0.5` | 0 to 1 |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.140, 0.000, 0.000 | -1, 0, 0 | 4" | 150 |
| `B` | Outlet | 0.140, 0.000, 0.000 | 1, 0, 0 | 4" | 150 |

## P&ID

A circle in the line between two flange bars, often with a small flapper or ball drawn inside, tagged FG (flow glass / sight flow indicator).

tag SG · ISA FG · ISO 10628-2 / ISA 5.1 (flow glass, FG)

A circle in the line tagged FG is a sight glass; an LG on a vessel is a level gauge; a circle with M is a mag meter or motor.

Sight flow indicator datasheet (ASME B16.5 / B31.3) fields and the props they set:

| Field | Prop |
| --- | --- |
| Nominal size | `nps` |
| Flange rating | `rating` |
| Indicator | `indicator` |

## Questions

### What is a sight glass?

In piping, a sight glass or sight flow indicator is an inline body with glass windows, so an operator can see that liquid is flowing and check its colour and clarity. This one has two opposed borosilicate windows, so light passes through the flow, and a hinged flapper that swings with flow. Set `indicator` to `none` for a plain see-through body, and `flow` to move the flapper.

### Sight window, sight port or sight glass?

The names overlap. A sight window or sight port usually means a glass disc in a bolted or welded frame on a vessel, tank or reactor wall, for looking inside. An inline sight glass, like this model, sits in the pipe and shows the fluid passing through. To read a liquid level on a vessel, use a level gauge such as the [magnetic level gauge](https://decktwin.com/components/magnetic-level-gauge).

### Where are inline sight glasses used?

On drain and return lines to show that liquid is moving, on pump recirculation lines, after [steam traps](https://decktwin.com/components/steam-trap) to check the condensate, and on chemical and lube oil lines. The glass is the weak point: the maker rates it for pressure and temperature, and it needs protection from impact and thermal shock. The model goes up to NPS 8 in Class 150 to 600.

## Typical suppliers

L.J. Star · Jacoby-Tarbox (Clark-Reliance). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
