# Emergency shutdown valve (ESDV)

Fail-close emergency shutdown valve: a full-bore trunnion ball valve with a spring-return scotch-yoke actuator (pneumatic cylinder, spring cartridge, jackscrew override) in safety yellow. It carries a limit switch box with a turning open/closed indicator, solenoid valve, quick-exhaust valve, air filter-regulator with gauge and stainless tubing. `open` turns the ball and the indicator.

- **Standards:** API 6D, ISO 14313, IEC 61508 / 61511, ASME B16.10, ASME B16.5, ISO 5211
- **Model size:** 1.54 × 0.42 × 0.89 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 600
- **P&ID tag:** ESDV, SDV, XV, SSV, ZSO, ZSC
- **Page:** https://decktwin.com/components/esd-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "esd-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.279, 0.000, 0.000 | -1, 0, 0 | 6" | 600 |
| `B` | End B | 0.279, 0.000, 0.000 | 1, 0, 0 | 6" | 600 |

## P&ID

Ball-valve bow-tie (circle at the centre) under a rectangular spring-return piston actuator, usually with a small box marked S (solenoid) on the actuator and "FC" beside the body. The tag bubble reads ESDV, SDV or XV.

tag ESDV · tag SDV · tag XV · tag SSV · ISA ESDV · ISA SDV · ISA XV · ISA ZSO · ISA ZSC · ISA 5.1 (actuator) on an ISO 10628-2 ball valve body; IEC 61511 SIS final element

Same symbol with FO and tag BDV is a blowdown valve. A dome actuator means a control valve; a circle with M means an MOV. Limit switches (ZSO / ZSC) and the SOV are accessories of this valve, not separate items. Some legends draw a gate body instead of a ball; the ESDV tag decides.

Actuated on/off valve datasheet (API 6D / ISO 14313 + actuator sheet, IEC 61508 SIL data) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Questions

### What is an ESD valve (ESDV)?

ESDV stands for emergency shutdown valve. It is an actuated on/off valve that closes by itself to isolate a section of plant when the shutdown system trips, or when its air or signal is lost. It is normally a full-bore ball valve with a spring-return actuator, as modelled here, and it is the final element of a safety instrumented function under IEC 61511. On an offshore production facility, [API RP 14C](https://decktwin.com/standards/api-14c) recommends which shutdown valves the safety analysis calls for.

### How does an ESD valve fail closed?

Instrument air holds the actuator against a spring. To trip, the solenoid valve vents the air and the spring closes the valve, with a quick-exhaust valve to speed it up. Loss of air, power or signal has the same result, so the valve goes to its safe position. A limit switch box reports open and closed to the control room.

### ESDV, SDV or BDV?

Names vary by company. Many use ESDV for valves at the plant boundary, such as risers and pipelines, and SDV for shutdown valves between process sections. A [blowdown valve](https://decktwin.com/components/blowdown-valve) (BDV) does the opposite job: it fails open to send gas to the flare. A [motor-operated valve](https://decktwin.com/components/motor-operated-valve) stays where it is when power is lost, so it is not normally used for emergency shutdown.

### What is specified for an ESD valve?

ESD valves are usually built to [API 6D](https://decktwin.com/standards/api-6d), fire tested to API 6FA or API 607, and given a seat leakage class and a closing time on the datasheet. Partial stroke testing moves the valve a little while the plant runs, to show that it is not stuck. In the model `nps` and `rating` size the valve, and `open` turns the ball and the indicator.

## Typical suppliers

Emerson Bettis · Cameron (SLB). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
