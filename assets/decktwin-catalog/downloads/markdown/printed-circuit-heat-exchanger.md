# Printed-circuit heat exchanger (PCHE)

Compact diffusion-bonded heat exchanger with chemically etched plates bonded into solid stainless core blocks, each with thick end plates, welded one on another into a single stack. Half-pipe headers run the full stack height over the channel openings: full-width headers on both ends for the hot side, and narrower headers on one face near each end for the cold side, so the two streams run in counterflow. Each header carries a flanged nozzle, and the end headers have blinded vent and drain connections. The core has lifting lugs and a nameplate bracket, and sits on two ribbed plate pedestals with anchor bolts. `blocks` and `height` set the stack height. Typical uses are high-pressure gas cooling, dew-pointing and compression offshore.

- **Standards:** ASME BPVC VIII-1, ASME B16.5
- **Model size:** 2.68 × 1.10 × 1.94 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 4 to 6, Class 900
- **P&ID tag:** E, HX
- **Page:** https://decktwin.com/components/printed-circuit-heat-exchanger

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "printed-circuit-heat-exchanger",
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
| `blocks` | `number` | `2` | 1 to 4 |
| `length` | `number (m)` | `1.6` | 0.5 to 3 |
| `width` | `number (m)` | `0.6` | 0.3 to 1.2 |
| `height` | `number (m)` | `0.6` | 0.3 to 1.5 |
| `hotNps` | `number (NPS, in)` | `6` |  |
| `coldNps` | `number (NPS, in)` | `4` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `900` |  |
| `tag` | `string` | `"E-500"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `hot-in` | Hot side inlet | -1.306, 1.200, 0.000 | -1, 0, 0 | 6" | 900 |
| `hot-out` | Hot side outlet | 1.306, 1.200, 0.000 | 1, 0, 0 | 6" | 900 |
| `cold-in` | Cold side inlet | 0.639, 1.200, 0.632 | 0, 0, 1 | 4" | 900 |
| `cold-out` | Cold side outlet | -0.639, 1.200, 0.632 | 0, 0, 1 | 4" | 900 |

## P&ID

Usually a generic heat-exchanger box or rectangle with crossing flow lines and four nozzles (hot side on the ends, cold side on the faces), tagged E- and noted "PCHE" or "compact / diffusion-bonded".

tag E · tag HX · ISO 10628-2 / PIP PIC001 (generic exchanger box); no specific PCHE symbol

There is no standard PCHE symbol: rely on the note or the datasheet. Common in gas dehydration, compression aftercooling and dew-point control where space is tight.

Compact heat exchanger datasheet (ASME VIII-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Number of core blocks | `blocks` |
| Block length | `length` |
| Block width | `width` |
| Block height | `height` |
| Hot-side nozzle size | `hotNps` |
| Cold-side nozzle size | `coldNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What is a printed circuit heat exchanger?

A PCHE is a compact exchanger made by chemically etching flow channels into flat metal plates, then diffusion bonding the stack into a solid block. The bond is as strong as the parent metal, so the core has no gaskets or brazing and can take very high pressures and temperatures.

### Where are PCHEs used?

Mostly where weight and space matter or where pressure is very high: offshore gas cooling and compression, dew-point control, gas dehydration trains and LNG. They are much smaller and lighter than a shell-and-tube exchanger for the same duty.

### What are the limits?

The channels are only a millimetre or two across, so the fluids must be clean and upstream filtration is normal. The core cannot be opened for mechanical cleaning, so fouling services usually suit a [shell-and-tube exchanger](https://decktwin.com/components/shell-and-tube-exchanger) better.

### Who makes printed circuit heat exchangers?

Heatric (part of Parker) is the best-known maker. Other suppliers include Alfa Laval. The model is generic and sized to public practice. It is not any maker's CAD.

## Typical suppliers

Heatric (Parker) · Alfa Laval. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
