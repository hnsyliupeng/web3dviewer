# Lifeboat (TEMPSC) and gravity davit

Totally enclosed motor-propelled survival craft in orange, sized from its certified capacity (about 6 to 11 m). The boat has a lofted hull and canopy, gunwale fender, coxswain cupola, windows, boarding doors, hatches, grab rails, keel, rudder and propeller nozzle, and on-load release hooks with the fall rings seated in upturned tongues. It hangs stowed in two gravity davits (deck frame, inclined track, cradle arm with head sheave, falls and fall blocks), with a winch and brake lever and a cantilevered embarkation platform. The boat lies along X, outboard at +Z. The deck edge is at z ≈ 0.25 and the hull hangs below deck level, as installed offshore.

- **Standards:** SOLAS III, IMO LSA Code IV/4.6 and VI/6.1, IMO MSC.81(70), NORSOK R-002
- **Model size:** 7.87 × 6.45 × 4.35 m (length × width × height) at the starting settings
- **P&ID tag:** TEMPSC
- **Page:** https://decktwin.com/components/lifeboat-davit

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "lifeboat-davit",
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
| `capacity` | `number (persons)` | `50` | 20 to 120 |
| `tag` | `string` | `"LB-1"` |  |
| `color` | `string` | `"#f26a1b"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On escape and lifesaving plans: a boat outline (pointed or rounded ends) at the muster station, under davit arms, with its capacity (e.g. 50 P) written inside; often marked TEMPSC.

tag TEMPSC · Layout plan convention (lifting / materials-handling study) (lifesaving appliance plan); SOLAS LSA Code

Liferafts are drawn as small circles or canisters. Never on P&IDs.

Lifeboat and davit certificate / schedule (SOLAS LSA Code IV/4.6, VI/6.1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Certified capacity (persons) | `capacity` |
| Tag number | `tag` |

## Typical suppliers

PALFINGER · VIKING (Norsafe). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
