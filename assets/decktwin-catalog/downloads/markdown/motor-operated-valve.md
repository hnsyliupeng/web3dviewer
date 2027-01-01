# Motor-operated valve (MOV)

Flanged wedge-gate valve with bolted bonnet and yoke carrying a multi-turn electric actuator, with gearcase, motor housing, display window and local selector / control knobs, terminal box with cable glands, side handwheel with hand/auto lever, and stem cover tube with sight slot. `open` raises the stem through the gate stroke.

- **Standards:** API 600, ISO 5210, IEC 60034, ASME B16.34, ASME B16.10, ASME B16.5
- **Model size:** 0.81 × 0.55 × 1.78 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 8, Class 300
- **P&ID tag:** MOV, XV, HV, ZSO, ZSC
- **Page:** https://decktwin.com/components/motor-operated-valve

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "motor-operated-valve",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `open` | `number` | `1` | 0 to 1 |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.209, 0.000, 0.000 | -1, 0, 0 | 8" | 300 |
| `B` | End B | 0.210, 0.000, 0.000 | 1, 0, 0 | 8" | 300 |

## P&ID

Valve bow-tie with a stem to a circle containing M: the electric motor actuator. The tag bubble is usually MOV, XV or HV, and the valve fails in place (FL / FAI).

tag MOV · tag XV · ISA MOV · ISA XV · ISA HV · ISA ZSO · ISA ZSC · ISA 5.1 (electric motor actuator) on an ISO 10628-2 gate body

Circle with M = motor actuator; dome = diaphragm (control valve); rectangle = piston or spring-return (ESDV / BDV). A square with "M" is used by some legends for the same thing.

Valve datasheet (API 600) + electric actuator datasheet (ISO 5210 / IEC 60034) fields and the props they set:

| Field | Prop |
| --- | --- |
| Size | `nps` |
| Pressure class | `rating` |
| Tag number | `tag` |

## Questions

### What is a motor-operated valve (MOV)?

A motor-operated valve is a valve opened and closed by an electric actuator instead of a handwheel. The actuator holds an electric motor, a gearbox, torque and limit switches and local controls, so the valve can be run from the control room or from the actuator itself. This model is a wedge [gate valve](https://decktwin.com/components/gate-valve) with a multi-turn actuator on its yoke, and `open` sets the gate position.

### Where are MOVs used?

MOVs are used where a valve is large, far from the operator or moved often: tank farm and pipeline isolation, pump suction and discharge, meter run outlets on a [metering skid](https://decktwin.com/components/metering-skid) and water systems. Multi-turn actuators to ISO 5210 drive gate and globe valves. Part-turn actuators to ISO 5211 drive ball and butterfly valves.

### What happens to an MOV when power is lost?

A standard electric actuator stays where it is when power fails. The side handwheel lets an operator move it by hand. Shutdown duties that must close on loss of power or air usually use a spring-return pneumatic or hydraulic actuator instead, as on an [emergency shutdown valve](https://decktwin.com/components/esd-valve).

### How do I size the model?

Set `nps` and `rating` to the valve on the P&ID; face-to-face follows ASME B16.10 for a gate valve of that class. Rotork and Velan are typical suppliers of the actuator and the valve. The geometry is generic, not vendor CAD.

## Typical suppliers

Rotork · Velan. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
