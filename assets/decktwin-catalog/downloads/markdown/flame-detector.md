# IR3 flame detector

Triple-IR flame detector in a red Ex d housing on a stainless ball-swivel mount. The housing has three sensor windows, an optical-integrity/BIT lamp and a weather hood. The default aim is 20° down, as manufacturers advise 10 to 20° so that rain runs off the window. It has one cable gland, one stopping plug and an earth stud, and mounts on a free-standing stanchion or a wall bracket.

- **Standards:** EN 54-10, FM 3260, IEC 60079-1
- **Model size:** 0.37 × 0.42 × 2.67 m (length × width × height) at the starting settings
- **P&ID tag:** FD, IR3, UV/IR, BE, BT
- **Page:** https://decktwin.com/components/flame-detector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "flame-detector",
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
| `height` | `number (m)` | `2.5` | 0.8 to 5 |
| `tilt` | `number (°)` | `20` | -10 to 70 |
| `pan` | `number (°)` | `0` | -180 to 180 |
| `hood` | `boolean` | `true` |  |
| `tag` | `string` | `"FD-2105"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A detector symbol (circle with F or FD, or a small triangle) with a wedge or cone drawn from it showing the field of view, aimed into the area it covers; the tilt angle is often written beside it.

tag FD · tag IR3 · tag UV/IR · ISA BE · ISA BT · F&G layout convention (NFPA 170 / ISO 7240-style plan symbols; legends vary by company); cone of vision per NORSOK Z-001 / ISA TR84.00.07 mapping practice

The cone of vision identifies it. A pair of symbols joined by a beam line is an open-path gas detector. ISA uses B (burner / combustion) for flame: BE / BT / BSH on some P&IDs.

Flame detector datasheet (EN 54-10 / FM 3260) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Mounting height | `height` |
| Tilt (down) | `tilt` |
| Pan | `pan` |
| Weather hood | `hood` |
| Tag number | `tag` |

## Questions

### What is an IR3 flame detector?

An IR3 or triple-IR flame detector watches for fire with three infrared sensors, each tuned to a different wavelength in the 4 to 5 µm band. Hydrocarbon flames give off hot CO2, which emits strongly near 4.3 µm. The detector compares that band with the other two and checks the flicker, so it can tell a real flame from sunlight, hot surfaces and other IR sources.

### How far can an IR3 flame detector see?

Range is quoted for a standard test fire, a 0.1 m² (1 ft²) n-heptane pan. One current datasheet gives up to 80 m at the highest sensitivity setting, with a cone of vision of 90° horizontal by 80° vertical. Lower sensitivity settings give shorter range. Performance is tested to FM 3260 and EN 54-10.

### How should it be mounted and aimed?

Aim it down at the area it protects, usually 10 to 20° below horizontal so rain runs off the window. Water, ice or dirt on the window can blind it. In the model, `tilt` and `pan` aim the head, `height` sets the mounting height and `hood` adds the weather hood. Positions are normally checked with a flame detector coverage (fire mapping) study.

### Can an IR3 detector see hydrogen fires?

A standard hydrocarbon IR3 relies on the CO2 band, and hydrogen burns without making CO2, so it is not the right choice for hydrogen. Models rated for hydrogen look at water emission bands instead. To catch a hydrogen leak before it ignites, use a [hydrogen detector](https://decktwin.com/components/hydrogen-detector).

## Typical suppliers

Det-Tronics · Honeywell · Spectrex · MSA. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
