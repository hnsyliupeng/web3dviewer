# Acoustic (ultrasonic) gas leak detector

Ultrasonic (acoustic) gas leak detector that hears the 25–100 kHz noise of a pressurised gas leak. 316 stainless Ex d housing with screwed cover, status window and side cable entries, on a swivel arm from a stanchion or wall plate. A single microphone points down in an open-cell foam windscreen under a hollow rain hood, with a self-test transducer; or array gives four sensors in slotted guard tubes. swivel turns the arm.

- **Standards:** IEC 60079-1, IEC 60079-11, ISA TR84.00.07
- **Model size:** 0.37 × 0.41 × 2.68 m (length × width × height) at the starting settings
- **P&ID tag:** UGLD, AGLD, GD
- **Page:** https://decktwin.com/components/acoustic-gas-leak-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "acoustic-gas-leak-detector",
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
| `height` | `number (m)` | `2.5` | 0.8 to 6 |
| `array` | `boolean` | `false` |  |
| `swivel` | `number (°)` | `0` | -90 to 90 |
| `tag` | `string` | `"GDU-2201"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

F&G layout: a detector symbol marked U, UGLD or AGLD with its detection radius (a dashed circle, typically 5–20 m) drawn around it; sound-wave arcs on some legends.

tag UGLD · tag AGLD · tag GD · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); ISA TR84.00.07 mapping practice

Large coverage circles centred on a detector are ultrasonic (acoustic); flame detectors show a cone; open-path detectors a beam line.

Ultrasonic gas leak detector datasheet (IEC 60079-1 / -11) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Mounting height | `height` |
| Array head | `array` |
| Tag number | `tag` |

## Questions

### How does an acoustic gas leak detector work?

An acoustic gas detector, also called an ultrasonic gas leak detector, listens for the ultrasonic noise, roughly 25 to 100 kHz, that gas makes as it escapes from a pressurised leak. It responds to the leak itself, so it does not need the gas cloud to reach the sensor. This makes it useful in open, windy or well-ventilated areas where gas disperses quickly.

### What area does one detector cover?

Coverage depends on the leak rate, the line pressure and the background ultrasonic noise from compressors, control valves and vents. It is set during a site noise survey and is typically several metres to about 20 metres. A detector does not tell you which gas is leaking or how much there is.

### How does it fit with other gas detectors?

Ultrasonic detectors complement concentration-based detection rather than replacing it. Fire and gas mapping usually combines them with [point gas detectors](https://decktwin.com/components/point-gas-detector) and [open-path gas detectors](https://decktwin.com/components/open-path-gas-detector). ISA TR84.00.07 describes this kind of performance-based mapping.

### Who makes ultrasonic gas leak detectors?

Products include the FlexSonic acoustic leak detectors from Det-Tronics and the Incus ultrasonic gas leak detector from Emerson. The model follows the common form of these devices, a stainless Ex d housing with a downward-facing microphone under a rain hood, but it is generic and not vendor CAD.

## Typical suppliers

Emerson (Incus) · Det-Tronics. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
