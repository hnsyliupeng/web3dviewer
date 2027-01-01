# Oil-injected screw compressor package (API 619)

Packaged rotary screw compressor for instrument air or gas boost, with a twin-rotor block with inlet (unloader) valve, a TEFC two-pole motor and a guarded coupling. A horizontal oil separator on saddles has a safety valve and minimum-pressure valve, and the package includes a combined oil cooler / aftercooler with fan, duplex oil filters, a thermostatic valve and (air service) an intake filter housing. With `enclosure` it sits in an acoustic canopy with intake louvres, a cooling-air discharge grille, HMI and front doors that can be opened; without it, a free-standing control panel is fitted. Block, separator and cooler scale with `kw`.

- **Standards:** API 619, ISO 1217, ISO 8573-1, IEC 60034, ASME VIII (separator), ASME B16.5
- **Model size:** 4.70 × 3.79 × 2.53 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3 to 6, Class 300
- **P&ID tag:** K, C
- **Page:** https://decktwin.com/components/screw-compressor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "screw-compressor",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "doorsOpen": true
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kw` | `number (kW)` | `250` | 30 to 1500 |
| `service` | `"air" \| "gas"` | `"air"` |  |
| `enclosure` | `boolean` | `true` |  |
| `doorsOpen` | `boolean` | `false` |  |
| `inletNps` | `number (NPS, in)` | `6` |  |
| `outletNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `"K-4600"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Air intake | 0.300, 2.515, 0.564 | 0, 1, 0 | 6" | 300 |
| `outlet` | Compressed air outlet | 1.362, 0.658, -1.469 | 0, 0, -1 | 3" | 300 |

## P&ID

Casing outline with two meshing rotors (two overlapping circles or intermeshing helices) inside, driver on the shaft. Packaged instrument-air or gas-boost units are usually shown inside a dashed package boundary with the oil separator and cooler.

tag K · tag C · ISO 10628-2 / PIP PIC001

Two rotors = rotary screw (or lobe) compressor. A trapezoid is centrifugal; a piston in a cylinder is reciprocating. Oil-free air packages (instrument-air-package) use the same compressor symbol inside a larger package.

API 619 rotary-type positive displacement compressor datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Driver rated power | `kw` |
| Service | `service` |
| Acoustic enclosure | `enclosure` |
| Inlet nozzle size | `inletNps` |
| Outlet nozzle size | `outletNps` |
| Flange rating | `rating` |
| Tag number | `tag` |

## Questions

### What is a screw compressor package?

A screw compressor package is a rotary screw compressor with its motor, oil system, coolers and controls on one base, ready to connect. Two meshing helical rotors trap gas and squeeze it as they turn, which gives a steady flow with little pulsation. API 619 covers rotary positive displacement compressors for the petroleum, chemical and gas industries.

### What does oil-injected mean?

Oil is injected into the rotor chamber to seal the clearances, cool the gas and lubricate the rotors, so one stage can reach a high pressure ratio. The oil leaves with the gas, is removed in the separator vessel, cooled, filtered and injected again. An oil-free (dry) screw keeps oil out of the gas and uses timing gears to keep the rotors apart.

### Where are screw compressors used?

Fuel gas and flash gas boosting, vapour recovery, and utility or instrument air. Instrument air must be oil-free at the user, so an oil-injected machine needs good downstream filters, and many projects choose an oil-free compressor instead: see the [instrument air package](https://decktwin.com/components/instrument-air-package). Large flows usually go to a [centrifugal compressor](https://decktwin.com/components/centrifugal-compressor) and high pressures to a [reciprocating compressor](https://decktwin.com/components/reciprocating-compressor).

### How do I set up the model?

`service` switches between `air` and `gas`, `kw` scales the block, separator and cooler, and `enclosure` adds the acoustic canopy, whose doors open with `doorsOpen`. `inletNps`, `outletNps` and `rating` set the connections. Makers of screw compressor packages include Howden, Kirloskar Pneumatic and Atlas Copco.

## Typical suppliers

Howden · Kirloskar Pneumatic · Atlas Copco. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
