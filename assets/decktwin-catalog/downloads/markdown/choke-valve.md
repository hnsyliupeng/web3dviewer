# Wellhead choke (API 6A)

Angle-body wellhead choke with a forged block body, side inlet and bottom outlet, and a hammer-nut bonnet with three lugs. `operator` selects a stem position indicator and handwheel, an electro-hydraulic stepping actuator, or a positive (fixed bean) blanking cap. API 6B/6BX end flanges are sized from bore and working pressure. The 5,000 psi 6B bolt pattern matches ASME Class 1500, which is the class the ports report; 10,000 psi reports Class 2500, the closest.

- **Standards:** API 6A, API 6B / 6BX
- **Model size:** 0.72 × 0.27 × 0.42 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3, Class 1500
- **P&ID tag:** CK, HCV, FCV, PCV, HV, FV, PV
- **Page:** https://decktwin.com/components/choke-valve

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "choke-valve",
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
| `bore` | `2.0625 \| 2.5625 \| 3.125 \| 4.0625` | `3.125` |  |
| `outletBore` | `2.0625 \| 2.5625 \| 3.125 \| 4.0625` | `3.125` |  |
| `pressureRating` | `5000 \| 10000` | `5000` |  |
| `operator` | `"handwheel" \| "actuator" \| "positive"` | `"handwheel"` |  |
| `opening` | `number` | `0.5` | 0 to 1 |
| `tag` | `string` | `"HCV-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -0.213, 0.000, 0.000 | -1, 0, 0 | 3" | 1500 |
| `outlet` | Outlet | 0.000, -0.253, 0.000 | 0, -1, 0 | 3" | 1500 |

## P&ID

An angle-body valve (side inlet, bottom outlet) or an in-line bow-tie with a diagonal arrow through it meaning adjustable restriction; a fixed (positive) choke has no arrow and a bean size note. Tagged HCV, PCV, FCV or CK.

tag CK · tag HCV · tag FCV · tag PCV · ISA HCV · ISA HV · ISA FV · ISA PV · ISO 10628-2 / PIP PIC001 valves; API 6A / API RP 14C wellhead conventions (adjustable choke: valve body with a diagonal arrow)

The diagonal arrow = variable choke. An angle body with a spring is a PSV, not a choke. A globe control valve with a dome actuator can also do choking duty; then it maps to the control-valve component.

Choke valve datasheet (API 6A) fields and the props they set:

| Field | Prop |
| --- | --- |
| Inlet bore | `bore` |
| Outlet bore | `outletBore` |
| Rated working pressure | `pressureRating` |
| Operator | `operator` |
| Tag number | `tag` |

## Typical suppliers

SLB (Cameron) · WOM (Worldwide Oilfield Machine) · Weatherford. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
