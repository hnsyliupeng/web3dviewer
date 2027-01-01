# Vertical separator / scrubber

Vertical two-phase separator or gas scrubber on a skirt (access opening, pipe sleeves, base ring, anchor chairs) or pipe legs, with 2:1 heads and a UG-27 shell wall. It has conforming nozzle pads, a mist-eliminator manway with davit, a level bridle with magnetic gauge and GWR transmitter, a bottom outlet routed out through the skirt, ring platforms with caged ladders and a top davit. Internals comprise a vane-type inlet distributor, a mesh pad on a support ring and a vortex breaker.

- **Standards:** ASME BPVC VIII-1, API 12J, ASME B16.5, ISO 14122
- **Model size:** 4.53 × 3.92 × 9.54 m (length × width × height) at the starting settings
- **Connections:** 6 ports, NPS 2 to 10, Class 600
- **P&ID tag:** V, D, VG, VD
- **Page:** https://decktwin.com/components/vertical-separator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vertical-separator",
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
| `support` | `"skirt" \| "legs"` | `"skirt"` |  |
| `diameter` | `number (m)` | `1.8` | 0.6 to 4 |
| `height` | `number (m)` | `5.5` | 2 to 14 |
| `pressure` | `number (barg)` | `40` | 3 to 150 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `inletNps` | `number (NPS, in)` | `10` |  |
| `gasNps` | `number (NPS, in)` | `8` |  |
| `liquidNps` | `number (NPS, in)` | `4` |  |
| `insulated` | `boolean` | `false` |  |
| `platform` | `boolean` | `true` |  |
| `tag` | `string` | `"V-200"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | -1.189, 4.850, 0.000 | -1, 0, 0 | 10" | 600 |
| `gas` | Gas outlet | 0.000, 8.320, 0.000 | 0, 1, 0 | 8" | 600 |
| `liquid` | Liquid outlet | 1.138, 1.348, 0.000 | 1, 0, 0 | 4" | 600 |
| `psv` | PSV | 0.000, 8.205, -0.465 | 0, 1, 0 | 3" | 600 |
| `vent` | Vent | -0.403, 8.195, 0.233 | 0, 1, 0 | 2" | 600 |
| `drain` | Drain | 0.555, 1.348, -0.961 | 0.5, 0, -0.87 | 2" | 600 |

## P&ID

Vertical capsule (tall rectangle with elliptical heads) with a mesh pad or vane pack drawn as a hatched band near the top, gas outlet at the top, inlet on the side and liquid outlet at the bottom; scrubbers are tall and slim.

tag V · tag D · tag VG · tag VD · ISO 10628-2 / PIP PIC001

A taller capsule with trays or packing is a column; one with cartridges and a tube sheet is a cartridge filter. Scrubbers, KO drums and inlet separators all use this symbol: the internals and service decide.

Pressure vessel datasheet (ASME VIII-1; API 12J) fields and the props they set:

| Field | Prop |
| --- | --- |
| Support | `support` |
| Inside diameter | `diameter` |
| Height T/T | `height` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Inlet nozzle size | `inletNps` |
| Gas outlet size | `gasNps` |
| Liquid outlet size | `liquidNps` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Typical suppliers

Sulzer · NOV. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
