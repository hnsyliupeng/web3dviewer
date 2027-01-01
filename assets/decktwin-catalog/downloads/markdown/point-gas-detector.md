# Point gas detector (flammable gas)

Point gas detector for fire and gas systems, available as an infrared or catalytic type. With `sensor: ir`, an optical detector is screwed horizontally into the side wall of an Ex d junction box with a bolted lid, earth stud, gland and stopping plug, and has perforated weather protection, a sunshade/deluge hood and a remote gassing line to a capped calibration port. With `sensor: catalytic`, an Ex d transmitter with a %LEL/ppm display carries a down-pointing sinter head under a weather cap with a calibration nozzle, and is paired with an Ex d junction box. The detector mounts on a free-standing stanchion or a wall bracket, and `height` sets the sensor elevation.

- **Standards:** IEC 60079-29-1, IEC 60079-29-2, IEC 60079-1, IEC 60079-14
- **Model size:** 0.54 × 0.28 × 1.38 m (length × width × height) at the starting settings
- **P&ID tag:** GD, GDH, GDT, AT, AE
- **Page:** https://decktwin.com/components/point-gas-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "point-gas-detector",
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
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `1.2` | 0.5 to 4 |
| `sensor` | `"ir" \| "catalytic"` | `"ir"` |  |
| `gas` | `"CH4" \| "C3H8" \| "H2" \| "H2S" \| "CO"` | `"CH4"` |  |
| `sunshade` | `boolean` | `true` |  |
| `gassing` | `boolean` | `true` |  |
| `junction` | `boolean` | `true` |  |
| `tag` | `string` | `"GD-2101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On F&G layouts: a circle (or hexagon / triangle on some legends) with G, GD or the gas (HC, H2S, H2) inside or beside it, placed at the detector position with its tag. On cause & effect and some P&IDs it is an AT / GD bubble with the gas and LEL set points written beside it.

tag GD · tag GDH · tag GDT · ISA AT · ISA AE · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); ISA 5.1 AT / GD tag

Point detectors are single symbols; open-path detectors are a pair joined by a beam line. Toxic (H2S, CO) detectors use the same symbol with the gas name; a separate toxic-gas-detector component covers electrochemical cells.

Gas detector datasheet (IEC 60079-29-1 / -29-2) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Mounting height | `height` |
| Sensor type | `sensor` |
| Target gas | `gas` |
| Sunshade / deluge hood | `sunshade` |
| Integral junction box | `junction` |
| Tag number | `tag` |

## Questions

### What is a point gas detector?

A point gas detector measures the concentration of flammable gas at the place where it is mounted and reports it as a percentage of the lower explosive limit (% LEL). It is the basic gas detector of a fire and gas system. `sensor` selects an infrared (`ir`) or a `catalytic` type.

### Infrared or catalytic?

An infrared detector measures how much infrared light the hydrocarbon gas absorbs. It needs no oxygen, cannot be poisoned and reports its own faults, so it is the usual choice for hydrocarbons, but it cannot see hydrogen. A catalytic bead detector burns the gas on a heated bead and responds to almost any flammable gas, including hydrogen. Silicones and sulphur compounds can poison it, and it needs regular calibration. See also the [hydrogen detector](https://decktwin.com/components/hydrogen-detector).

### What are typical alarm levels?

Typical settings are a low alarm at about 20 % LEL and a high alarm at about 60 % LEL, but each site sets them in its fire and gas philosophy. One detector in alarm usually only warns the operators. Two or more in the same zone (2ooN voting) confirm the gas and start actions such as a shutdown and the isolation of ignition sources.

### What is the gas detector symbol on a P&ID?

On fire and gas layouts it is a small circle, hexagon or triangle marked GD, often with the gas and the voting group written beside it. On a P&ID it may be an ISA 5.1 bubble tagged AT or AE with LEL next to it. See the [gas detector P&ID symbol](https://decktwin.com/symbols/fg-gas-detector).

### Where are point detectors placed, and what else is used?

Near likely leak sources, at air intakes, and low or high depending on whether the gas is heavier or lighter than air. They are combined with [open-path gas detectors](https://decktwin.com/components/open-path-gas-detector) across open areas and [acoustic leak detectors](https://decktwin.com/components/acoustic-gas-leak-detector) on high-pressure gas. For H2S and CO, use the [toxic gas detector](https://decktwin.com/components/toxic-gas-detector). `mount` and `height` place the model.

## Typical suppliers

Honeywell · Dräger · MSA · Det-Tronics. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
