# HV disconnector with earthing switch

Outdoor three-pole disconnector with earthing switches on four tubular columns and cross beams. `style: centre-break` has two rotating post insulators per phase on bearings, carrying contact arms that meet in the middle (male and finger contacts) and swing 90° to the same side as `open` goes to 1. `style: pantograph` has a support insulator and a rotating operating insulator, with scissor arms folding as it opens. Each phase has a hinged earthing blade that rises to the terminal when `earthed` and the main contacts are open. A motor operating mechanism with drive shaft and interphase coupling rods, and a manual earthing-switch mechanism, are included.

- **Standards:** IEC 62271-102, IEC 62271-1, IEC 60273, IEC 61936-1
- **Model size:** 6.72 × 4.95 × 4.59 m (length × width × height) at the starting settings
- **P&ID tag:** QB, QC
- **Page:** https://decktwin.com/components/disconnector

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "disconnector",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "open": 0.4
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kv` | `72.5 \| 145 \| 245 \| 420` | `145` |  |
| `style` | `"centre-break" \| "pantograph"` | `"centre-break"` |  |
| `open` | `number` | `0` | 0 to 1 |
| `earthed` | `boolean` | `false` |  |
| `insulation` | `"porcelain" \| "composite"` | `"porcelain"` |  |
| `tag` | `string` | `""` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Single-line: a switch blade with a short bar across the fixed contact (disconnector), usually next to an earthing switch drawn as a second blade going to the earth symbol (three shortening lines).

tag QB · tag QC · IEC 60617 (single-line diagram); IEC 62271-102

Bar on the contact = disconnector (isolator, no load breaking); × = circuit breaker. Some drawings tag disconnectors DS. ANSI device numbers are 89 for the disconnector and 57 for the earthing switch.

HV disconnector datasheet (IEC 62271-102) fields and the props they set:

| Field | Prop |
| --- | --- |
| Rated voltage | `kv` |
| Style | `style` |
| External insulation | `insulation` |
| Tag number | `tag` |

## Typical suppliers

Hitachi Energy. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
