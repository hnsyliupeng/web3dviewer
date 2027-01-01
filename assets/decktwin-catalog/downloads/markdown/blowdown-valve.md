# Blowdown valve (BDV)

Normally closed, fail-open depressuring valve: a full-bore trunnion ball valve with a red spring-return scotch-yoke actuator. It carries the same accessories as the ESDV, namely a limit switch box, solenoid, quick exhaust, filter-regulator and tubing. `open` turns the ball and the indicator.

- **Standards:** API 6D, API 521, IEC 61508 / 61511, ASME B16.10, ASME B16.5, ISO 5211
- **Model size:** 1.35 × 0.34 × 0.73 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 4, Class 900
- **P&ID tag:** BDV, XV, ZSO, ZSC
- **Page:** https://decktwin.com/components/blowdown-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "blowdown-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `900` |  |
| `open` | `number` | `0` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.229, 0.000, 0.000 | -1, 0, 0 | 4" | 900 |
| `B` | End B | 0.229, 0.000, 0.000 | 1, 0, 0 | 4" | 900 |

## P&ID

Actuated ball valve like an ESDV (rectangular spring-return actuator, solenoid box) but marked FO, usually drawn black-filled or marked NC because it is normally closed. It sits on a line from the vessel or compressor to the flare header, often followed by a restriction orifice (RO).

tag BDV · ISA BDV · ISA XV · ISA ZSO · ISA ZSC · ISA 5.1 (actuator) on an ISO 10628-2 ball valve body; API 521 depressuring

Distinguish it from an ESDV by the FO mark, the flare (FL / BD) line it sits on and the BDV tag. The restriction orifice downstream is drawn as a pair of short bars across the line (like an orifice plate) tagged RO.

Blowdown valve datasheet (API 6D + actuator sheet, API 521 depressuring case) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Typical suppliers

Emerson Bettis · Cameron (SLB). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
