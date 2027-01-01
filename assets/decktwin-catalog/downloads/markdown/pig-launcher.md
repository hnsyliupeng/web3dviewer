# Pig launcher / receiver

Pig trap for launching or receiving pigs, with an oversized major barrel, a reducer (eccentric flat-bottom on launchers, concentric on receivers) and a minor barrel with pig signaller and full-bore trap valve. A clamp-ring quick-opening closure has a pressure-warning screw and key interlock. It also has a kicker (launcher) or bypass (receiver) nozzle with valve, vent, drain, thermal-relief PSV, a balance line with valve to pressurise both sides of the pig, and adjustable saddle supports. The barrel is one to two sizes over the line. `closureOpen` swings the door on its hinge, and the `service` prop selects launcher or receiver.

- **Standards:** API 6D, ASME VIII-1, ASME B31.4 / B31.8, ASME B16.5, API 526
- **Model size:** 5.18 × 1.61 × 2.06 m (length × width × height) at the starting settings
- **Connections:** 5 ports, NPS 2 to 10, Class 150 to 600
- **P&ID tag:** L, PL, SCR, XI, ZS, PI
- **Page:** https://decktwin.com/components/pig-launcher

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pig-launcher",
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
| `service` | `"launcher" \| "receiver"` | `"launcher"` |  |
| `nps` | `number (NPS, in)` | `10` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `length` | `number (m)` | `3.2` | 1.2 to 8 |
| `elevation` | `number (m)` | `1.1` | 0.7 to 2 |
| `kickerNps` | `number (NPS, in)` | `4` |  |
| `closureOpen` | `boolean` | `false` |  |
| `tag` | `string` | `"L-110"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `mainline` | Mainline | -2.530, 1.075, 0.000 | -1, 0, 0 | 10" | 600 |
| `kicker` | Kicker inlet | 1.796, 1.902, 0.000 | 0, 1, 0 | 4" | 600 |
| `vent` | Vent | 2.081, 1.734, 0.000 | 0, 1, 0 | 2" | 600 |
| `drain` | Drain | 1.900, 0.467, 0.000 | 0, -1, 0 | 2" | 600 |
| `psv` | PSV outlet | 0.501, 1.535, -0.121 | 0, 0, -1 | 2" | 150 |

## P&ID

An oversized barrel with a quick-opening closure (thick bar) at one end, a reducer to the pipeline size, the trap (isolation) valve on the pipeline, and a kicker (or bypass) line from the barrel around the trap valve; a pig signaller (XI / ZS) on the line. Receivers are drawn the same way, mirrored.

tag L · tag PL · tag SCR · ISA XI · ISA ZS · ISA PI · ISO 10628-2 / PIP PIC001 / API 6D pig trap convention

The closure, reducer and kicker line together identify it unambiguously. A plain horizontal capsule is a vessel. Launcher or receiver is decided by flow direction.

Pig trap datasheet (ASME VIII-1 / ASME B31.4 / B31.8) fields and the props they set:

| Field | Prop |
| --- | --- |
| Service | `service` |
| Pipeline size | `nps` |
| Flange rating | `rating` |
| Barrel length | `length` |
| Centreline elevation | `elevation` |
| Kicker size | `kickerNps` |
| Tag number | `tag` |

## Questions

### What are a pig launcher and a pig receiver?

A pig launcher and a pig receiver are the pig traps at the two ends of a pipeline. The launcher loads a pig into the line and the receiver catches it, without stopping the flow. Each is a barrel wider than the pipe with a quick-opening closure, a full-bore trap valve, and kicker or bypass, vent and drain connections. `service` selects `launcher` or `receiver`.

### How is a pig launched and received?

The pig is pushed into the reducer, the closure is shut and the barrel is pressurised. Opening the kicker valve and the trap valve, then throttling the main line valve, sends flow behind the pig and carries it into the pipeline. A pig signaller shows that it has left. At the receiver the pig arrives in the barrel, which is then isolated, drained and vented before the closure is opened.

### How does a receiver differ from a launcher?

A launcher usually has an eccentric reducer with a flat bottom, so the pig lines up with the pipe when it is pushed in. A receiver often has a concentric reducer and a longer barrel, to hold the pig and the debris it brings. The model follows this when `service` changes.

### What standards apply, and is it supplied as a skid?

The barrel is designed to the pipeline code, [ASME B31.4 or B31.8](https://decktwin.com/standards/asme-b31-4-b31-8), or to ASME VIII. The trap valve is a full-bore [API 6D](https://decktwin.com/standards/api-6d) valve so the pig can pass, and the closure has a pressure warning device and an interlock so it cannot be opened under pressure. Traps are often delivered as a skid with their valves and supports. `nps`, `rating`, `length` and `kickerNps` size the model, and `closureOpen` swings the door.

## Typical suppliers

GD Engineering (Celeros FT) · T.D. Williamson · EMT · Sweco Fab. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
