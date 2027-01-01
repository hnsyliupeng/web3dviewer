# Membrane nitrogen generator

Hollow-fibre membrane nitrogen package with air filtration, an electric air heater, a membrane rack and a buffer receiver. It has an inlet block valve, coalescing, fine-coalescing and activated-carbon filters with auto drains to a drip tray, and a flanged electric air heater with TT. A framed rack of membrane modules has feed, product and permeate headers and a permeate / off-spec vent riser. An O2 analyser cabinet with sample rotameter, a product pressure-control valve and a 3-way off-spec valve are included. The buffer receiver has a PSV, gauge, transmitter and drain. `modules` sets the rack size.

- **Standards:** ISO 8573-1, ASME BPVC VIII-1, ASME B16.5
- **Model size:** 6.75 × 1.79 × 3.07 m (length × width × height) at the starting settings
- **Connections:** 3 ports, NPS 1-1/2 to 2, Class 150
- **P&ID tag:** X, A, AT, PT, FT
- **Page:** https://decktwin.com/components/nitrogen-generator

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "nitrogen-generator",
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
| `modules` | `number` | `6` | 2 to 16 |
| `receiverDiameter` | `number (m)` | `0.8` | 0.5 to 1.6 |
| `receiverHeight` | `number (m)` | `1.8` | 1 to 3 |
| `pressure` | `number (barg)` | `13` | 8 to 20 |
| `airNps` | `number (NPS, in)` | `2` |  |
| `n2Nps` | `number (NPS, in)` | `1.5` |  |
| `tag` | `string` | `"X-8300"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `air-in` | Compressed air in | -3.358, 1.318, -0.420 | -1, 0, 0 | 2" | 150 |
| `n2-out` | Nitrogen out | 3.358, 2.126, 0.000 | 1, 0, 0 | 1-1/2" | 150 |
| `vent` | Permeate / off-spec vent | -0.708, 2.918, -0.150 | 0, 1, 0 | 2" | 150 |

## P&ID

Dash-dot package boundary with air filters (diamond with a dashed line), an air heater, membrane modules (rectangles with a diagonal dashed membrane line, permeate vented to atmosphere) and a nitrogen receiver before the N2 outlet.

tag X · tag A · ISA AT · ISA PT · ISA FT · ISO 10628-2 / PIP PIC001 (package boundary with contents)

Membrane modules with a vent line identify the generator; a nitrogen bottle rack is a gas-cylinder-quad. Often shown on the utilities P&ID as a single package box. ISA codes here: AT = O2.

Nitrogen generator package datasheet (ISO 8573-1 feed air; ASME VIII-1 receiver) fields and the props they set:

| Field | Prop |
| --- | --- |
| Membrane modules | `modules` |
| Receiver diameter | `receiverDiameter` |
| Receiver height | `receiverHeight` |
| Design pressure | `pressure` |
| Air inlet size | `airNps` |
| N2 outlet size | `n2Nps` |
| Tag number | `tag` |

## Questions

### What is a membrane nitrogen generator?

A membrane nitrogen generator makes nitrogen from compressed air. The air passes through membrane modules that let oxygen, water vapour and carbon dioxide through faster than nitrogen, so the gas leaving the modules is mostly nitrogen. Offshore, the nitrogen is used for purging, blanketing tanks, seal gas and inerting.

### What is a nitrogen membrane module?

A module is a pressure tube packed with thousands of hollow polymer fibres. Compressed air flows down the inside of the fibres. The faster gases pass through the fibre walls to the low-pressure permeate side and are vented. The nitrogen-rich product leaves at the far end. Adding modules in parallel raises the flow; `modules` sets the rack size.

### Why does the air need filtering and heating?

Oil, water droplets and dirt damage the fibres, so the feed air passes coalescing and activated-carbon filters first. The air heater keeps the feed at a steady temperature above its dew point, which keeps the product purity steady. An oxygen analyser checks the product and a 3-way valve vents off-spec gas.

### Where does the feed air come from?

Usually from the plant compressed air system, such as an [instrument air package](https://decktwin.com/components/instrument-air-package). Set `airNps` and `n2Nps` for the connections and `pressure` for the buffer receiver design pressure.

## Typical suppliers

Semco Maritime · Air Products (PRISM) · BERG Kompressoren · Atlas Copco. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
