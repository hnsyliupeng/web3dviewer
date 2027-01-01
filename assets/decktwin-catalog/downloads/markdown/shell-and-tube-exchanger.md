# Shell-and-tube exchanger

TEMA shell-and-tube exchanger on fixed and sliding saddles, available as AES (removable channel, floating head with shell cover), AEU (U-tube), BEM (fixed tubesheet bonnets with expansion bellows) or AKT (kettle reboiler with eccentric cone). It has bolted girth flanges with full studding, a channel cover davit, shell and channel nozzles, vents, drains and nameplate. Shells can be stacked two high in series with bolted stacking saddles and nozzle-to-nozzle interconnects.

- **Standards:** TEMA 10th ed., ASME BPVC VIII-1, ASME B16.5, API 660
- **Model size:** 8.29 × 1.44 × 2.40 m (length × width × height) at the starting settings
- **Connections:** 4 ports, NPS 6 to 8, Class 300
- **P&ID tag:** E, HX
- **Page:** https://decktwin.com/components/shell-and-tube-exchanger

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "shell-and-tube-exchanger",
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
| `tema` | `"AES" \| "AEU" \| "BEM" \| "AKT"` | `"AES"` |  |
| `diameter` | `number (m)` | `0.9` | 0.3 to 2 |
| `length` | `number (m)` | `6` | 2 to 12 |
| `passes` | `1 \| 2 \| 4 \| 6` | `2` |  |
| `stacked` | `1 \| 2` | `1` |  |
| `elevation` | `number (m)` | `0.9` | 0.5 to 3 |
| `pressure` | `number (barg)` | `20` | 3 to 150 |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `shellNps` | `number (NPS, in)` | `8` |  |
| `tubeNps` | `number (NPS, in)` | `6` |  |
| `insulated` | `boolean` | `false` |  |
| `tag` | `string` | `"E-100"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `shell-in` | Shell inlet | -2.643, 2.031, 0.000 | 0, 1, 0 | 8" | 300 |
| `shell-out` | Shell outlet | 2.307, 0.689, 0.000 | 0, -1, 0 | 8" | 300 |
| `tube-in` | Tube inlet | -3.600, 0.701, 0.000 | 0, -1, 0 | 6" | 300 |
| `tube-out` | Tube outlet | -3.600, 2.019, 0.000 | 0, 1, 0 | 6" | 300 |

## P&ID

Horizontal shell (long rectangle or capsule) with the channel head at one end and the tube bundle drawn as a line or U inside; tube-side nozzles on the channel, shell-side nozzles on the shell. Many legends draw a circle with a zig-zag through it, or two interlocking circles, for any exchanger, with the TEMA type (AES, AEU, BEM, AKT) written beside it.

tag E · tag HX · ISO 10628-2 / PIP PIC001; TEMA type designation

The tag letter E and the TEMA type confirm it. A shell with an enlarged dome and a weir is a kettle (AKT). A box with a fan is an air cooler; a frame with many plates is a plate exchanger; two pipes with a return bend is a hairpin.

TEMA shell-and-tube heat exchanger specification sheet (API 660) fields and the props they set:

| Field | Prop |
| --- | --- |
| TEMA type | `tema` |
| Shell inside diameter | `diameter` |
| Tube length | `length` |
| Tube passes | `passes` |
| Shells (stacked) | `stacked` |
| Design pressure | `pressure` |
| Flange rating | `rating` |
| Shell-side nozzle size | `shellNps` |
| Tube-side nozzle size | `tubeNps` |
| Insulation | `insulated` |
| Tag number | `tag` |

## Typical suppliers

API Heat Transfer (Basco) · Shuangliang Eco-Energy. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
