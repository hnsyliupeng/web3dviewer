# HV circuit breaker (live tank SF6)

Outdoor live-tank SF6 circuit breaker with three poles on a common base frame carried by two tubular columns on piers. Each pole has a support insulator, a cast mechanism head with the lower terminal pad, an interrupter insulator and a top flange with the upper terminal. At 420 kV the head is a T with two horizontal interrupters, grading capacitors and corona rings. SF6 density monitors, gas piping, interphase linkage and a spring operating-mechanism cubicle under the frame are included. Insulator heights and phase spacing follow the rated voltage.

- **Standards:** IEC 62271-100, IEC 62271-1, IEC 60071-1, IEC 61936-1, IEC 60273
- **Model size:** 5.72 × 1.11 × 6.33 m (length × width × height) at the starting settings
- **P&ID tag:** CB, QA
- **Page:** https://decktwin.com/components/hv-circuit-breaker

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "hv-circuit-breaker",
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
| `kv` | `72.5 \| 145 \| 245 \| 420` | `145` |  |
| `insulation` | `"porcelain" \| "composite"` | `"porcelain"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Single-line: a switch blade (a line at an angle) with a small × on the fixed contact, in the feeder between busbar and line or transformer; often drawn inside a bay with disconnectors on either side.

tag CB · tag QA · IEC 60617 (single-line diagram); IEC 62271-100

IEC symbols: × on the contact = circuit breaker; a bar across the contact = disconnector; a blade to the earth symbol = earthing switch. ANSI drawings use a square box with device number 52. QA / QB / QC are IEC 81346-2 class letters for breaker, disconnector and earthing switch.

HV circuit breaker datasheet (IEC 62271-100) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated voltage | `kv` |
| External insulation | `insulation` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
