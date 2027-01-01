# Reciprocating compressor

Balanced-opposed process gas compressor on a skid with walkways, with a crankcase frame of 2, 4 or 6 throws, crosshead guides, two-compartment distance pieces and jacketed cylinders with suction and discharge valve covers and a clearance pocket. It has suction and discharge pulsation bottles with headers, a discharge PSV, orifice plates at the bottle flanges and a temporary suction strainer. It also has distance-piece vent and drain headers with an atmospheric vent and flame arrester, jacket cooling-water headers, a crankcase breather, a frame-mounted lube system and a cylinder lubricator. It is driven through a guarded flywheel and coupling by a TEFC motor (up to 1 MW) or a large box-frame motor. Cylinder, bottle and frame sizes follow `bore`.

- **Standards:** API 618, API 11P, IEC 60034, ASME VIII (bottles), ASME B16.5
- **Model size:** 9.55 × 8.44 × 4.38 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6 to 8, Class 600
- **P&ID tag:** K, C
- **Page:** https://decktwin.com/components/reciprocating-compressor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "reciprocating-compressor",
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
| `throws` | `2 \| 4 \| 6` | `4` |  |
| `bore` | `number (m)` | `0.32` | 0.12 to 0.7 |
| `kw` | `number (kW)` | `1500` | 200 to 8000 |
| `suctionNps` | `number (NPS, in)` | `8` |  |
| `dischargeNps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"K-3100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 1.340, 4.354, 0.000 | 0, 1, 0 | 8" | 600 |
| `discharge` | Discharge | 4.580, 0.906, 0.000 | 1, 0, 0 | 6" | 600 |

## P&ID

Cylinder (rectangle) with a piston and rod inside, the rod running to a crank; suction usually into the top and discharge out of the bottom, with suction and discharge pulsation bottles drawn as small horizontal vessels on each nozzle.

tag K · tag C · ISO 10628-2 / PIP PIC001

Multi-stage machines show one cylinder per stage with interstage coolers and scrubbers between them. A trapezoid is a centrifugal compressor.

API 618 reciprocating compressor datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of throws | `throws` |
| Cylinder bore | `bore` |
| Driver rated power | `kw` |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What is this reciprocating compressor?

It is a balanced-opposed process gas compressor specified to [API 618](https://decktwin.com/standards/api-618), the standard for reciprocating compressors in petroleum, chemical and gas industry service. That page covers the frame, cylinders, distance pieces and pulsation control. This model shows that layout.

### API 618 or API 11P?

API 11P covers packaged high-speed separable reciprocating compressors, the skid-mounted machines common in oil and gas production. API 618 covers the heavier, slower process compressors used in refineries, gas plants and critical offshore duties. Purchasers choose between them by duty, criticality and specification. This model takes its layout from API 618 and lists both.

### Why does it have pulsation bottles?

Each stroke sends gas out in pulses, which cause pressure pulsations and vibration in the piping. API 618 describes design approaches for controlling them, from simple sizing rules to a full acoustic and mechanical study. The usual result is suction and discharge pulsation bottles at each cylinder, sometimes with orifice plates at the bottle flanges, as in the model.

### What is the distance piece for?

The distance piece separates the crankcase from the cylinder, so process gas leaking past the rod packing does not reach the crankcase oil. The model has two-compartment distance pieces with vent and drain headers to a safe location. Set `throws` (2, 4 or 6), `bore` and `kw` to size the frame, cylinders and bottles.

## Typical suppliers

Ariel · Burckhardt Compression. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
