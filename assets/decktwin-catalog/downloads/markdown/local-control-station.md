# Local control station

Ex e push-button station for a motor or valve, on a galvanised UPN post with base plate and anchors. It has a start button, a shrouded lock-off stop with padlock, an L-O-R selector, a moving-iron ammeter with run lamp and a latching E-stop, each with an engraved legend. A rain hood, a bottom cable gland with armoured cable cleated down the post, an earth stud and a tag plate are included. Rows appear only for the devices switched on.

- **Standards:** IEC 60079-0 / -7, IEC 60947-5-1, IEC 60204-1, ISO 13850
- **Model size:** 0.32 × 0.41 × 1.70 m (length × width × height) at the starting settings
- **P&ID tag:** LCS, HS, HMS
- **Page:** https://decktwin.com/components/local-control-station

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "local-control-station",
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
| `height` | `number (m)` | `1.3` | 0.9 to 1.7 |
| `enclosure` | `"stainless" \| "grp"` | `"stainless"` |  |
| `ammeter` | `boolean` | `true` |  |
| `selector` | `boolean` | `true` |  |
| `estop` | `boolean` | `true` |  |
| `amps` | `number (A)` | `100` | 5 to 600 |
| `tag` | `string` | `"HS-1501A"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Field bubble marked HS (hand switch) beside the motor it starts and stops, joined to it by a dashed electrical signal line; the bubble is often annotated START / STOP or L-O-R.

tag LCS · ISA HS · ISA HMS · ISA 5.1 (hand switch bubble) / IEC 60617

HS bubbles with a horizontal bar are on the console, not in the field. Some P&IDs omit local stations entirely; they then appear only on the electrical layout as a small rectangle at the motor.

Local control station datasheet (IEC 60079-7, IEC 60947-5-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Enclosure | `enclosure` |
| Ammeter | `ammeter` |
| Selector (L-O-R) | `selector` |
| Emergency stop | `estop` |
| Ammeter range | `amps` |
| Tag number | `tag` |

## Questions

### What is a local control station?

A local control station (LCS) is a push-button station in the field, next to a motor or valve, that lets an operator start and stop it on the spot. It is wired back to the motor starter in the switchroom or MCC. This one can carry a start button, a lockable stop, a Local-Off-Remote selector, an ammeter with run lamp and an emergency stop: `selector`, `ammeter` and `estop` switch those rows on.

### What does the Local-Off-Remote selector do?

In Local the motor is started and stopped from the station. In Remote the control system or MCC runs it. Off blocks starting from either place. Many designs keep the stop button working in every position.

### Why is it placed next to the motor?

So the operator can see the pump, fan or compressor while starting it and can stop it at once if something is wrong. The padlockable stop stops anyone starting the motor from the station during work, but electrical isolation is normally done at the starter or switchboard.

### Can it be used in a hazardous area?

Yes, when it is certified for the zone. This model is an Ex e (increased safety, IEC 60079-7) station, a type normally certified for Zone 1 and Zone 2, with its armoured cable entering through a bottom gland. `enclosure` picks stainless steel or GRP, and `amps` sets the ammeter scale from the motor full-load current. Field cables often pass through a [junction box](https://decktwin.com/components/junction-box) on the way.

## Typical suppliers

R. STAHL · Eaton (Crouse-Hinds CEAG) · Hubbell Killark · Abtech. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
