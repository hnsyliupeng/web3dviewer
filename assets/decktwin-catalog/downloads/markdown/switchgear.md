# Switchgear / MCC line-up

Line-up of MV metal-clad switchgear, LV switchboard or motor control centre panels. MV panels carry a protection relay, ammeter, indicator lamps, breaker viewing window, racking point, earthing-switch socket and bolted cable compartment under an arc-gas duct, with bolted rear covers for rear access; LV / MCC sections have withdrawable tiers with rotary isolators. Panel size follows the type and voltage; the plinth adds a rear cable trench, rubber operator mat and main earth bar.

- **Standards:** IEC 62271-200, IEC 61439-1/2, IEC 60073, IEC 61111
- **Model size:** 5.90 × 3.14 × 2.99 m (length × width × height) at the starting settings
- **P&ID tag:** SWG, MCC
- **Page:** https://decktwin.com/components/switchgear

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "switchgear",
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
| `kind` | `"mv" \| "lv" \| "mcc"` | `"mv"` |  |
| `panels` | `number` | `8` | 1 to 20 |
| `kv` | `0.69 \| 3.3 \| 6.6 \| 11 \| 13.8 \| 33` | `11` |  |
| `plinth` | `boolean` | `true` |  |
| `tag` | `string` | `"SWBD-8801"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Thick horizontal busbar with an incoming feeder and several outgoing feeders, each through a circuit breaker (a switch blade with a small × on the fixed contact) or contactor, often inside a dashed boundary with the board tag and voltage.

tag SWG · tag MCC · IEC 60617 (single-line diagram)

Breaker: × on the contact. Disconnector: a bar across the contact. Contactor (MCC starter): a half-circle on the contact. On layouts a switchgear line-up is a long rectangle divided into panels inside an E-house.

Switchgear / switchboard datasheet (IEC 62271-200 / IEC 61439) fields and the props they set:

| Field | Prop |
| --- | --- |
| Type (MV / LV / MCC) | `kind` |
| Number of panels | `panels` |
| Rated voltage | `kv` |
| Tag number | `tag` |

## Typical suppliers

Siemens · Eaton · Schneider Electric · alfanar. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
