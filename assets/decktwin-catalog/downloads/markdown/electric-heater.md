# Electric process heater

Flanged immersion electric heater in a horizontal pressure shell on fixed and sliding saddles. It has a body flange with the element tubesheet flange and full studding, a finned standoff, an Ex d terminal enclosure with bolted cover, cable glands, element thermocouples and an auxiliary over-temperature sensor box. It also has a process inlet and outlet, vent, drain, PSV, thermowells and a local junction box. Rated power sets the shell size and length.

- **Standards:** ASME BPVC VIII-1, IEC 60079-1, IEC 60079-7, ASME B16.5
- **Model size:** 5.43 × 1.39 × 1.53 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 300
- **P&ID tag:** H, EH
- **Page:** https://decktwin.com/components/electric-heater

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "electric-heater",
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
| `kw` | `number (kW)` | `600` | 50 to 3000 |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `pressure` | `number (barg)` | `30` | 3 to 150 |
| `elevation` | `number (m)` | `0.7` | 0.4 to 2 |
| `insulated` | `boolean` | `false` |  |
| `tag` | `string` | `"EH-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Process inlet | -1.310, 1.469, 0.000 | 0, 1, 0 | 6" | 300 |
| `outlet` | Process outlet | 2.164, 1.469, 0.000 | 0, 1, 0 | 6" | 300 |

## P&ID

A horizontal shell with a resistance element (zig-zag) drawn inside it and a terminal box on the flange end; the power supply comes from a thyristor controller and the process inlet and outlet are on the shell.

tag H · tag EH · ISO 10628-2 / PIP PIC001 / IEC 60617 heating element

The zig-zag element plus a terminal box distinguishes it from a shell-and-tube exchanger. On P&IDs a TIC with a TY / thyristor box and a high-temperature trip (TSHH on the element) usually accompanies it.

Electric process heater datasheet (IEC 60079-7 / ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated power | `kw` |
| Nozzle size | `nps` |
| Flange rating | `rating` |
| Design pressure | `pressure` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Typical suppliers

Chromalox · Exheat. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
