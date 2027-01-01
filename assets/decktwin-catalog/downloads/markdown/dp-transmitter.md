# Differential pressure transmitter

DP transmitter with coplanar flange (H / L marked) and Ex d head on a 5-valve manifold: two block, two equalise, two vent valves. Pipe-stand mounted with an optional stainless sunshade; separate HP and LP 1/2" impulse lines with compression fittings and tube clamps fall at 1:10 to two 1/2" flanged process connections (gas service, transmitter above the taps).

- **Standards:** IEC 60079-1, IEC 61518, ASME B16.5, ISO 5167 impulse lines
- **Model size:** 0.46 × 0.40 × 1.45 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 1/2, Class 600
- **P&ID tag:** PDT, PDIT, FT, LT
- **Page:** https://decktwin.com/components/dp-transmitter

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "dp-transmitter",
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
| `height` | `number (m)` | `1.35` | 0.9 to 1.8 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `sunshade` | `boolean` | `true` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"PDT-1001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `hp` | High-pressure side | -0.240, 0.688, 0.121 | -1, 0, 0 | 1/2" | 600 |
| `lp` | Low-pressure side | -0.240, 0.538, 0.121 | -1, 0, 0 | 1/2" | 600 |

## P&ID

Field bubble with PDT (or PDIT, FT, LT) joined by two process connection lines, the high side and the low side, to two points on the pipe or vessel, e.g. either side of a filter, strainer or exchanger.

ISA PDT · ISA PDIT · ISA FT · ISA LT · ISA 5.1 (field-mounted instrument bubble)

Two impulse lines from one bubble = differential pressure. If the two taps straddle an orifice plate the loop is a flow measurement (orifice-flowmeter); if they are on the top and bottom of a vessel it is a DP level transmitter. ISA codes here: FT = with orifice; LT = DP level.

Differential pressure transmitter specification form (ISA-TR20.00.01) fields and the props they set:

| Field | Prop |
| --- | --- |
| Process connection rating | `rating` |
| Housing material / finish | `housing` |
| Sunshade | `sunshade` |
| Tag number | `tag` |

## Questions

### What is a differential pressure transmitter?

A differential pressure (DP) transmitter measures the difference between two pressures and sends it as a 4 to 20 mA or digital signal. Its high (H) and low (L) sides connect through impulse lines to two points on the process. `rating` sets the flange class of the two process connections.

### What is a DP transmitter used for?

Flow, from the pressure drop across an [orifice plate](https://decktwin.com/components/orifice-flowmeter) or a venturi. Level, from the head of liquid in a vessel. And plain differential pressure across a filter, strainer, exchanger or column, to show fouling or flooding.

### What is the differential pressure symbol on a P&ID?

ISA 5.1 uses the letters PD for pressure differential. A transmitter is a circle tagged PDT, or PDIT with a local display. A gauge is PDI and a high alarm is PDAH. The bubble has two lines to the process, one to each side of the equipment. A DP cell used for flow is tagged FT, and one used for level is tagged LT. See the [differential pressure transmitter symbol](https://decktwin.com/symbols/pdt-dp-transmitter) and [ISA 5.1](https://decktwin.com/standards/isa-5-1).

### What does the valve manifold do?

The block valves isolate the transmitter from the process. The equalising valves join the high and low sides so the zero can be checked, and the vent valves release trapped pressure. Working them in the right order keeps full line pressure off one side of the cell.

## Typical suppliers

Emerson (Rosemount) · Yokogawa. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
