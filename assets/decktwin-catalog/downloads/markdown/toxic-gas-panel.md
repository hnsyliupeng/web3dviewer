# Toxic gas detection panel

Gas detection control panel for fixed toxic gas detectors. A painted steel enclosure carries one display module per detector channel (`channels`, up to 16), each with a reading, A1 and A2 alarm LEDs and a fault LED. Below are POWER, ALARM, FAULT and INHIBIT lamps, ACCEPT, RESET and LAMP TEST buttons and an access keyswitch. A beacon and sounder sit on top, and one armoured cable per channel plus the supply leave through glands and run down a tray riser. `gas` sets the range and unit on the displays, and `alarm` puts channel 1 into high alarm with the beacon lit. Mount it on a wall (wall plane at z = 0) or on a free-standing frame with a sunshade. The readings on the fascia are sample values.

- **Standards:** IEC 62990-1, EN 50402, EN 50271
- **Model size:** 0.70 × 0.26 × 2.09 m (length × width × height) at the starting settings
- **P&ID tag:** GDP, GCP
- **Page:** https://decktwin.com/components/toxic-gas-panel

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "toxic-gas-panel",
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
| `channels` | `number` | `8` | 1 to 16 |
| `gas` | `"H2S" \| "CO" \| "SO2" \| "NH3" \| "Cl2" \| "O2"` | `"H2S"` |  |
| `mount` | `"wall" \| "stand"` | `"wall"` |  |
| `height` | `number (m)` | `1.5` | 1 to 2 |
| `beacon` | `boolean` | `true` |  |
| `alarm` | `boolean` | `false` |  |
| `tag` | `string` | `"GDP-1101"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On F&G block diagrams and room layouts: a rectangle labelled GDP, GAS or the gas (H2S), with the detector loops it serves drawn to it and its beacon and sounder outputs beside it.

tag GDP · tag GCP · F&G / safety layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); IEC 62990-1 gas detection

A gas detection panel shows a reading per detector channel. A fire and gas panel (fire-alarm-panel) shows alarms by zone. The detectors themselves are toxic-gas-detector.

Gas detection control panel datasheet (IEC 62990-1 / EN 50402) fields and the props they set:

| Field | Prop |
| --- | --- |
| Channels | `channels` |
| Target gas | `gas` |
| Mounting | `mount` |
| Mounting height | `height` |
| Beacon and sounder | `beacon` |
| Tag number | `tag` |

## Questions

### What is a toxic gas panel?

A toxic gas panel is the controller for a fixed gas detection system. It powers the [toxic gas detectors](https://decktwin.com/components/toxic-gas-detector) in the field, reads the signal from each one and shows the readings by channel. When a reading passes an alarm level the panel lights the alarm for that channel and switches its relays, which can sound a [beacon](https://decktwin.com/components/alarm-beacon), start ventilation or pass the alarm to another system.

### How many detectors can one panel take?

This model shows one detector per channel and `channels` goes from 1 to 16, four modules to a row. Real controllers range from single-channel units to rack systems with many more inputs. The readings and channel tags on the fascia are sample content.

### What do A1, A2 and FLT mean?

A1 and A2 are the first and second alarm levels for a channel, a pre-alarm and a main alarm. Some makers label them alarm 1 and alarm 2, or low and high. FLT is the fault lamp for that channel, for example a broken cable or a failed sensor. The alarm levels come from each site and the exposure limits that apply to it.

### How is it different from a fire and gas panel?

A [fire and gas panel](https://decktwin.com/components/fire-alarm-panel) covers flame, heat, smoke and gas detection across the plant and shows alarms by zone. A gas detection panel handles gas detectors only and shows a live reading for every channel. On large plants the toxic gas detectors are often wired into the fire and gas system instead. Standalone gas controllers are used where there is no such system, or for a single room or package.

### Where is it installed?

Usually in a safe area such as a control room or equipment room, or outside the door of the space it monitors so the readings can be checked before anyone goes in. A panel inside a hazardous area must be certified for that zone. The enclosure in this model is a general-purpose one. Use `mount: stand` for an outdoor frame with a sunshade.

## Typical suppliers

Dräger · Honeywell · MSA. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
