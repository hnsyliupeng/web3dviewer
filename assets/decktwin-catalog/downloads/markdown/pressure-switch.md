# Pressure switch

Explosion-proof pressure switch on a 1/2" weld-neck flange (port `process`, facing down) through a bar-stock block valve with bleed plug. A bolted diaphragm-sealed sensing element sits under a cast Ex d enclosure with a threaded round cover, set-point access cap and a gland on the conduit entry.

- **Standards:** IEC 60079-1, IEC 60947-5-1, ASME B16.5
- **Model size:** 0.16 × 0.11 × 0.39 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 1/2, Class 600
- **P&ID tag:** PSH, PSHH, PSL, PSLL, PS
- **Page:** https://decktwin.com/components/pressure-switch

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "pressure-switch",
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
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"equipmentPaintDark"` |  |
| `tag` | `string` | `"PSHH-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `process` | Process connection | 0.000, 0.000, 0.000 | 0, -1, 0 | 1/2" | 600 |

## P&ID

Field bubble with PS plus H / HH / L / LL (PSH, PSHH, PSL, PSLL) on a short process connection, usually feeding a trip.

ISA PSH · ISA PSHH · ISA PSL · ISA PSLL · ISA PS · ISA 5.1 (field-mounted instrument bubble)

Switches have S as the function letter and no T. A PSV is a relief valve, not a switch: PSV has V for valve. PDSH across a filter is a differential pressure switch.

Pressure switch specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Flange rating | `rating` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Questions

### Pressure switch or pressure transmitter?

A pressure switch changes a contact when the pressure crosses a set point, so it gives only an on / off signal. A [pressure transmitter](https://decktwin.com/components/pressure-transmitter) gives a continuous 4 to 20 mA or digital signal, and the trip is set in the control or safety system. Many projects now prefer transmitters for trips because the value can be seen and checked, but switches are still common on packages and simple skids.

### What does a pressure switch do on an injection skid?

On a [chemical injection skid](https://decktwin.com/components/chemical-injection-skid), a high-pressure switch (PSH or PSHH) on each pump discharge stops the pump if the outlet is blocked, before the relief valve lifts. A low-pressure switch (PSL) can alarm on loss of injection, such as a failed pump or a broken line. The switch is fitted through a block valve so it can be isolated and tested.

### Can the model be customised?

Yes. `rating` sets the flange class, `housing` the enclosure finish and `tag` the tag plate. The process connection is the `process` port, facing down. The set point is not modelled, and the geometry is generic, not a vendor drawing.

## Typical suppliers

Ashcroft. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
