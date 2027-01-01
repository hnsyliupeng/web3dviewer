# Gasketed plate heat exchanger (plate and frame)

Gasketed plate-and-frame exchanger with a fixed frame plate on anchored feet carrying all four connections, as lined studded ports or as flanged nozzles, with hot and cold on opposite sides for counterflow. The pack of pressed plates and gaskets hangs in a recess on the top carrying beam and straddles the bottom guide bar. The movable pressure plate rides the beam on a roller, with free bar length behind it to roll back for opening, up to the end support column. Tightening bolts sit in open slots down both edges, with bearing boxes at the heads, long nuts and sleeved thread tails. The plate count sets the pack and frame length, and the connection size sets the plate size. A drip tray is optional.

- **Standards:** ASME BPVC VIII-1, EN 13445, ASME B16.5, API 662 / ISO 15547-1
- **Model size:** 1.62 × 1.09 × 2.16 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 6, Class 150
- **P&ID tag:** E, HX, PHE
- **Page:** https://decktwin.com/components/plate-heat-exchanger

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "plate-heat-exchanger",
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
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `plates` | `number` | `160` | 20 to 600 |
| `pitch` | `number (m)` | `0.0036` | 0.0025 to 0.006 |
| `connection` | `"studded" \| "flanged"` | `"studded"` |  |
| `dripTray` | `boolean` | `false` |  |
| `tag` | `string` | `"E-300"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `hot-in` | Hot side inlet | -0.711, 1.690, 0.176 | -1, 0, 0 | 6" | 150 |
| `hot-out` | Hot side outlet | -0.711, 0.358, 0.176 | -1, 0, 0 | 6" | 150 |
| `cold-in` | Cold side inlet | -0.711, 0.358, -0.176 | -1, 0, 0 | 6" | 150 |
| `cold-out` | Cold side outlet | -0.711, 1.690, -0.176 | -1, 0, 0 | 6" | 150 |

## P&ID

Rectangle (the plate pack) crossed by several parallel lines (the plates), between a fixed frame plate and a pressure plate, with all four connections on the fixed frame end; some legends draw a box with a diagonal zig-zag.

tag E · tag HX · tag PHE · ISO 10628-2 / PIP PIC001

Many parallel lines inside a compact box = plate exchanger. A solid block with channels is a PCHE.

Plate heat exchanger datasheet (API 662 / ISO 15547-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Connection size | `nps` |
| Flange rating | `rating` |
| Number of plates | `plates` |
| Plate pitch | `pitch` |
| Tag number | `tag` |

## Questions

### What is a gasketed plate heat exchanger?

A gasketed plate heat exchanger (PHE, or plate-and-frame exchanger) is a pack of thin pressed metal plates clamped between a fixed frame plate and a movable pressure plate by tightening bolts. A gasket in a groove around each plate seals the channel and sends the two fluids through alternate channels, usually in counterflow. The corrugated plates make the flow turbulent, so it transfers a lot of heat in a small footprint.

### Gasketed, brazed, welded or printed-circuit?

A gasketed PHE can be opened: loosen the bolts, slide the pressure plate back along the carrying bar, and clean, replace or add plates. The gaskets limit its pressure and temperature. A brazed plate exchanger has no frame or gaskets, so it is compact but cannot be opened. Welded and semi-welded plate exchangers replace some or all gaskets with welds for higher pressure, higher temperature or aggressive fluids. For very high pressure gas, a [printed-circuit heat exchanger](https://decktwin.com/components/printed-circuit-heat-exchanger) bonds etched plates into a solid block.

### Where are the connections on a plate heat exchanger?

On a single-pass unit all four connections (hot in and out, cold in and out) are on the fixed frame plate, so the pressure plate can be moved to open the pack without disconnecting any piping. Multi-pass arrangements put some connections on the pressure plate, which this model does not draw. Here `nps` sets the connection size and `rating` the flange class (150 or 300).

### How are the plates chosen and the exchanger sized?

Every PHE is configured for its duty: the vendor picks the plate size, corrugation pattern, number of plates, plate material and gasket material from the flows, temperatures and allowed pressure drop. Plates are usually stainless steel, or titanium for seawater, and common gasket materials are NBR and EPDM. In the model, `nps` sets the plate size, and `plates` times `pitch` sets the length of the pack and the frame. The 3D view on this page updates as you change them.

## Typical suppliers

Alfa Laval · Danfoss · API Heat Transfer (Schmidt). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
