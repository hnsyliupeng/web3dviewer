# Toxic gas detector (H2S, CO)

Electrochemical toxic gas transmitter: cast Ex d enclosure with screwed window cover, ppm display, status LED and magnetic-key calibration targets, sensor pointing down under a hollow weather cap with calibration nozzle and flared splash guard. gas sets the display range and the colour-coded sensor cap (H2S yellow, CO black, SO2 green, NH3 blue, Cl2 purple, O2 white; typical, not standardised). Black and yellow TOXIC GAS warning plate above. On a stanchion or wall plate with gland, cable and tag bracket.

- **Standards:** IEC 60079-29-1, EN 45544, IEC 60079-1
- **Model size:** 0.37 × 0.31 × 1.93 m (length × width × height) at the starting settings
- **P&ID tag:** GDT, GD, TGD, AT, AIT
- **Page:** https://decktwin.com/components/toxic-gas-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "toxic-gas-detector",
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
| `gas` | `"H2S" \| "CO" \| "SO2" \| "NH3" \| "Cl2" \| "O2"` | `"H2S"` |  |
| `mount` | `"pole" \| "wall"` | `"pole"` |  |
| `height` | `number (m)` | `1.5` | 0.5 to 3 |
| `splashGuard` | `boolean` | `true` |  |
| `tag` | `string` | `"GDT-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

F&G layout: a gas-detector symbol (circle, sometimes a triangle) with T, TOX or the gas (H2S, CO, SO2) and the ppm set points written beside it; on C&E charts an AT bubble.

tag GDT · tag GD · tag TGD · ISA AT · ISA AIT · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); ISA 5.1 AT tag

Same family as point-gas-detector: the gas name decides. Flammable detectors read % LEL; toxic detectors read ppm.

Toxic gas detector datasheet (IEC 60079-29-1 / EN 45544) fields and the props they set:

| Field | Prop |
| --- | --- |
| Target gas | `gas` |
| Mounting | `mount` |
| Mounting height | `height` |
| Splash guard | `splashGuard` |
| Tag number | `tag` |

## Questions

### Which gases does a toxic gas detector measure?

Electrochemical sensors are made for single gases, most often H2S offshore, plus CO, SO2, NH3, Cl2 and O2 depletion. `gas` sets the display range and the colour of the sensor cap in the model. Cap colours vary by maker and are not standardised.

### What are typical alarm levels for H2S?

Many operators set H2S alarms around 5 ppm (low) and 10 ppm (high), but the levels come from each site's toxic gas philosophy and local exposure limits. Detector performance for toxic gases is covered by IEC 60079-29-1 and EN 45544.

### Where should it be mounted?

Near likely leak sources and in the breathing zone where people work, with placement checked by gas dispersion studies. The sensor faces down under a weather cap, with a calibration nozzle for bump tests.

### Where does a toxic gas transmitter send its signal?

The transmitter sends a 4 to 20 mA signal, often with HART or a Modbus link, to the fire and gas system or, on smaller sites, to a standalone gas detection control panel such as the [toxic gas panel](https://decktwin.com/components/toxic-gas-panel). On larger plants the alarm shows on the [fire and gas panel](https://decktwin.com/components/fire-alarm-panel). The system raises alarms at the set levels, sounds [beacons](https://decktwin.com/components/alarm-beacon) and, through its cause and effect matrix, can trip ventilation, close shutdown valves or start an ESD. The detector itself only measures and reports.

## Typical suppliers

Dräger · Honeywell. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
