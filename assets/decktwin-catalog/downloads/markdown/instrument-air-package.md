# Instrument air package (compressor, dryer and receiver)

Instrument air package with an oil-free screw compressor in an acoustic enclosure, a twin-tower heatless desiccant dryer and a vertical dry-air receiver. The enclosure has louvres, a roof fan and a controller. The air treatment train has a pre-filter and coalescer with auto drains, the dryer with switching valves, purge silencers and controller, and an after-filter with dew-point transmitter. The receiver has a PSV, gauge, transmitter, inspection opening and auto drain. The enclosure scales with `kw`, and the receiver wall comes from UG-27 for `pressure`.

- **Standards:** ISO 8573-1, ISO 1217, ASME BPVC VIII-1, ASME B16.5
- **Model size:** 6.66 × 2.08 × 3.69 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 2, Class 150
- **P&ID tag:** X, A, PT, PSLL, AT
- **Page:** https://decktwin.com/components/instrument-air-package

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "instrument-air-package",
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
| `kw` | `number (kW)` | `55` | 11 to 250 |
| `receiverDiameter` | `number (m)` | `1` | 0.5 to 2 |
| `receiverHeight` | `number (m)` | `2.2` | 1 to 4 |
| `pressure` | `number (barg)` | `13` | 8 to 20 |
| `outletNps` | `number (NPS, in)` | `2` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"K-4600"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `outlet` | Dry instrument air | 3.322, 2.592, 0.000 | 1, 0, 0 | 2" | 150 |

## P&ID

Dash-dot package boundary containing an air compressor (screw symbol or generic compressor), a twin-tower desiccant dryer (two tall capsules side by side), filters, and the air receiver (vertical vessel) before the instrument-air (IA) header.

tag X · tag A · ISA PT · ISA PSLL · ISA AT · ISO 10628-2 / PIP PIC001 (package boundary with contents)

Two identical tall capsules side by side = dryer towers. Often only the package box with IA outlet and the receiver are shown on the utilities P&ID. ISA codes here: AT = dew point.

Instrument air package datasheet (ISO 8573-1 class, ISO 1217 capacity) fields and the props they set:

| Field | Prop |
| --- | --- |
| Compressor motor power | `kw` |
| Receiver diameter | `receiverDiameter` |
| Receiver height | `receiverHeight` |
| Design pressure | `pressure` |
| Outlet size | `outletNps` |
| Tag number | `tag` |

## Questions

### What is an instrument air package?

An instrument air package is a skid that makes clean, dry, oil-free compressed air for control valves, actuators, ESD valves and instruments. It combines an air compressor, filters, a dryer and an air receiver. This model has an oil-free screw compressor, a twin-tower desiccant dryer and a vertical receiver on one skid. For a dryer on its own skid, see the [instrument air dryer](https://decktwin.com/components/instrument-air-dryer).

### What air quality does instrument air need?

Quality is stated as an [ISO 8573-1](https://decktwin.com/standards/iso-8573-1) class for particles, water and oil. Instrument air usually needs a pressure dew point of about -40 °C (class 2) offshore, or at least 10 °C below the lowest ambient temperature. It must also be oil-free and filtered to remove particles. The header normally runs at about 7 to 9 barg.

### How is the receiver sized?

The receiver holds enough air to keep valves and instruments working for a set time after the compressors stop, often 5 to 30 minutes depending on the project's philosophy. Change `receiverDiameter`, `receiverHeight` and `pressure` to match a datasheet. The wall thickness follows ASME VIII UG-27.

### Are instrument air packages custom built?

Yes. A real package is engineered to order. The buyer states the air demand, pressure, dew point, hazardous area and sparing, for example two 100 % compressors and two dryers, and the packager builds the skid to suit. Packagers and compressor makers include Atlas Copco, FIRSCOMP, BLUTEK and Roeslein. Deck Twin does not supply equipment: this is a generic 3D model for layouts, studies and digital twins. In it `kw` scales the compressor enclosure, `receiverDiameter`, `receiverHeight` and `pressure` set the receiver, and `outletNps` sets the outlet.

## Typical suppliers

Atlas Copco · FIRSCOMP · BLUTEK · Roeslein. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
