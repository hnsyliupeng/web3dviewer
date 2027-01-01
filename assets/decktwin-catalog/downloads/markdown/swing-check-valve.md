# Swing check valve

Flanged raised-face swing check valve with a long body, disc chamber, oval bolted cover with lifting eye, hinge-pin bosses with plugs on both sides, cast flow arrow, drain plug and nameplate. An optional external lever and counterweight sit on the hinge shaft and swing with `open`. Face-to-face follows ASME B16.10.

- **Standards:** API 6D, BS 1868, API 594, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.44 × 0.32 × 0.41 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** CHV, NRV
- **Page:** https://decktwin.com/components/swing-check-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "swing-check-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `counterweight` | `boolean` | `false` |  |
| `open` | `number` | `0` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.222, 0.000, 0.000 | -1, 0, 0 | 6" | 300 |
| `B` | Outlet | 0.222, 0.000, 0.000 | 1, 0, 0 | 6" | 300 |

## P&ID

Bow-tie with one triangle filled black (the downstream half) and often a small arrow showing the free-flow direction. Some legends draw a single triangle pointing at a bar instead.

tag CHV · tag NRV · ISO 10628-2 / ISO 14617-8 / PIP PIC001

P&IDs rarely distinguish swing, dual-plate and piston checks: read the valve code in the line class or the valve datasheet. Flow is allowed in the direction the arrow (or the open triangle) points.

Check valve datasheet (API 6D / BS 1868 / ASME B16.34) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Lever and counterweight | `counterweight` |
| Tag number | `tag` |

## Questions

### What is a swing check valve?

A swing check valve lets flow pass in one direction only. A disc hangs on a hinge at the top of the body. Forward flow pushes it open, and when the flow stops or reverses, gravity and back pressure swing it shut against the seat. It has a low pressure drop and is the common check valve on pump discharges and general process lines.

### How should a swing check valve be installed?

In a horizontal line, or in a vertical line with upward flow only. It needs steady flow strong enough to hold the disc fully open. In pulsing flow, or where flow reverses quickly, the disc can chatter or slam, and a [dual-plate check valve](https://decktwin.com/components/dual-plate-check-valve) or a [piston lift check valve](https://decktwin.com/components/check-valve-piston) is a better choice. `counterweight` adds an external lever and weight on the hinge shaft.

### What is the check valve symbol on a P&ID?

A valve symbol with the downstream half filled, or a triangle against a bar, with an arrow for the flow direction. It is often labelled NRV. See the [check valve P&ID symbol](https://decktwin.com/symbols/check-general).

### Which standards apply, and is this a maker's model?

Flanged steel swing check valves are made to API 6D, BS 1868 or [API 594](https://decktwin.com/standards/api-594), with face-to-face lengths from [ASME B16.10](https://decktwin.com/standards/asme-b16-10). This is a generic 3D model, not a maker's CAD file, and Deck Twin does not sell valves. Makers include Fluitek and Delta Pacific Valve.

## Typical suppliers

Fluitek · Delta Pacific Valve. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
