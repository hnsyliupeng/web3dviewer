# Small-bore forged fitting

ASME B16.11 forged steel small-bore fittings, Class 3000 or 6000, socket-weld or NPT threaded: 90° and 45° elbows, tee, coupling, half coupling, cap and hex-head plug. Also an MSS SP-83 ground-joint union with hex nut and an MSS SP-95 concentric swage nipple. Socket bore, depth, wall and centre-to-bottom-of-socket follow B16.11. Sockets have the pipe-stop shoulder and drilled bores meeting in a radiused passage (the tee branch is cut into the run bore). Female threads are tapered NPT. `stub` inserts pipe with the 1.6 mm socket gap and fillet weld, or makes it up into the thread.

- **Standards:** ASME B16.11, ASME B1.20.1, MSS SP-83, MSS SP-95, ASME B31.3
- **Model size:** 0.06 × 0.04 × 0.06 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 1
- **P&ID tag:** SW, THD
- **Page:** https://decktwin.com/components/small-bore-fitting

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "small-bore-fitting",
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
| `kind` | `"elbow90" \| "elbow45" \| "tee" \| "coupling" \| "half-coupling" \| "union" \| "cap" \| "plug" \| "swage"` | `"elbow90"` |  |
| `end` | `"socket" \| "thread"` | `"socket"` |  |
| `nps` | `number (NPS, in)` | `1` |  |
| `smallNps` | `number (NPS, in)` | `0.5` |  |
| `pressureClass` | `3000 \| 6000` | `3000` |  |
| `schedule` | `"40" \| "80" \| "160" \| "XXS"` | `"80"` |  |
| `stub` | `number (m)` | `0` | 0 to 0.3 |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | End A | -0.035, 0.000, 0.000 | -1, 0, 0 | 1" |  |
| `B` | End B | 0.000, 0.035, 0.000 | 0, 1, 0 | 1" |  |

## P&ID

Not drawn as a separate item on P&IDs: small-bore vents, drains and instrument connections appear as short ¾"–2" lines off the main line. On isometrics the forged fitting (elbow, tee, coupling, union, cap, plug, swage) is drawn with SW or THD weld / thread marks and called up in the bill of materials.

tag SW · tag THD · Isometric / piping class convention (ASME B16.11); P&IDs show only the connection

A short NPS ≤ 2 branch with a valve and cap or plug (vent / drain) on a P&ID is made of these fittings. Class 3000 / 6000 comes from the piping class.

Piping class / small-bore bill of materials (ASME B16.11, MSS SP-83 / SP-95) fields and the props they set:

| Field | Prop |
| --- | --- |
| Fitting type | `kind` |
| End connection | `end` |
| Nominal size | `nps` |
| Reduced size (swage) | `smallNps` |
| Pressure class | `pressureClass` |
| Pipe schedule | `schedule` |

## Questions

### What is a small-bore forged fitting?

A forged steel elbow, tee, coupling, cap, plug, union or swage for pipe of NPS 4 and below. Elbows, tees, couplings, caps and plugs follow ASME B16.11, unions MSS SP-83 and swage nipples MSS SP-95. Ends are socket-weld or NPT threaded, and Class 3000 or 6000 sets the wall. Pick the item with `kind`, the ends with `end` and the class with `pressureClass`.

### Is small-bore piping the same as tubing?

No. Small-bore pipe is sized by NPS and schedule and joined with B16.11 socket-weld or threaded fittings like these. Instrument tubing is sized by its actual outside diameter, for example 1/4, 3/8 or 1/2 in, or 6, 10 or 12 mm. It is bent rather than fitted at most turns and joined with compression fittings that grip the tube with ferrules. This library models the pipe fittings, not tubing or compression fittings.

### Socket-weld or threaded?

Socket-weld ends are common on small-bore process lines in hydrocarbon service. The pipe goes into the socket against a shoulder, is pulled back about 1.6 mm (1/16 in) to leave an expansion gap, and is fillet-welded. Threaded ends need no welding and suit utilities and instrument take-offs, within the ASME B31.3 limits on threaded joints. `stub` shows the pipe with its gap and weld, or made up into the thread.

### How does small-bore piping connect to the main line?

Branches leave the run from an [olet](https://decktwin.com/components/olet) such as a Sockolet or Thredolet. Small-bore lines meet flanged valves and equipment through a [socket-weld flange](https://decktwin.com/components/socket-weld-flange) or a [threaded flange](https://decktwin.com/components/threaded-flange). Instrument connections often end in a [needle valve](https://decktwin.com/components/needle-valve).

## Typical suppliers

Bonney Forge. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
