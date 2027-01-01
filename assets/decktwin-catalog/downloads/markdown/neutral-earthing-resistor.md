# Neutral earthing resistor

Outdoor neutral earthing resistor with stacks of stainless grid elements on post insulators, in a ventilated 316 stainless enclosure on galvanised legs. The stacks have mica plates and series links, and the enclosure has louvred sides and a roof with overhang. Neutral entry is by a cable box with ring CT and gland, or by a roof bushing. An LV earth bushing runs to the earth bar, and the unit has two enclosure earth bosses, a rating plate with the resistance from kV and amps, an HV warning and a tag. Energy (kV, A, s) sets the number of stacks, and `open` removes a side panel.

- **Standards:** IEEE 32, IEC 60529 (IP23), ENA / utility NER specs
- **Model size:** 2.25 × 1.02 × 1.52 m (length × width × height) at the starting settings
- **P&ID tag:** NER
- **Page:** https://decktwin.com/components/neutral-earthing-resistor

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "neutral-earthing-resistor",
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
| `kv` | `3.3 \| 6.6 \| 11 \| 13.8 \| 33` | `11` |  |
| `amps` | `number (A)` | `400` | 50 to 2000 |
| `seconds` | `number (s)` | `10` | 5 to 30 |
| `entry` | `"cable" \| "bushing"` | `"cable"` |  |
| `open` | `boolean` | `false` |  |
| `tag` | `string` | `"NER-8201"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Rectangle (IEC resistor) in the line from the transformer or generator star point down to the earth symbol (three shortening horizontal lines), often with a CT on the neutral.

tag NER · IEC 60617 (single-line diagram)

IEC draws resistors as rectangles; ANSI drawings use a zig-zag. A rectangle in a neutral-to-earth connection is an NER; an earthing transformer is a zig-zag winding symbol instead.

Neutral earthing resistor datasheet (IEEE 32) fields and the props they set:

| Field | Prop |
| --- | --- |
| System voltage | `kv` |
| Rated current | `amps` |
| Rated time | `seconds` |
| Neutral entry | `entry` |
| Tag number | `tag` |

## Questions

### What does a neutral earthing resistor do?

A neutral earthing resistor (NER, also called a neutral grounding resistor or NGR) connects the star point of a transformer or generator to earth. It limits the current in an earth fault to a set value, typically tens to a few hundred amps for 10 to 30 seconds. That protects the windings while still giving protection relays enough current to detect the fault.

### How is an NER rated?

By system voltage (phase to neutral), rated current, and time on duty, for example 6.35 kV, 400 A, 10 s. These set the resistance and the energy the grid elements must absorb. The model computes the resistance from kV and amps, and adds element stacks as the energy grows. Testing and ratings follow IEEE 32.

### Where is it installed?

Outdoors next to the transformer or generator it serves, in a ventilated enclosure, with the neutral brought in by cable or bushing. A current transformer on the neutral feeds the earth-fault protection.

### What does NER stand for?

NER stands for neutral earthing resistor. Searches for a "naval earthing resistor" usually mean this device, which is used on ships and offshore platforms as well as onshore plants. In North America it is more often called a neutral grounding resistor (NGR).

### Is a neutral earthing resistor custom built?

Yes. Each NER is built to order for its system voltage, let-through current and time rating, with the enclosure and neutral entry to suit the site. Marine and offshore HV systems often use high-resistance earthing, with a fault current of a few amps up to about 25 A, so a first earth fault can be alarmed without a trip. The model covers low-resistance units from 50 to 2000 A, and its resistance is the phase-to-neutral voltage divided by the current, for example 11 kV / √3 / 400 A = 15.9 Ω.

## Typical suppliers

Vishay · Pestech. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
