# Lifebuoy station

SOLAS lifebuoy (730 mm OD, 440 mm ID, 2.5 to 4 kg class) in orange, with four retro-reflective bands, a festooned grab line and a stencilled name. It hangs on stainless hooks with a quick-release strap, with a buoyant lifeline coiled below, an optional self-activating light and smoke signal on its own bracket, a lifebuoy sign and a tag. It mounts on a stanchion or a rail/wall bracket.

- **Standards:** SOLAS LSA Code 2.1, IMO Res. A.1116(30), ISO 7010
- **Model size:** 0.97 × 0.36 × 2.01 m (length × width × height) at the starting settings
- **Page:** https://decktwin.com/components/life-ring

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "life-ring",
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
| `height` | `number (m)` | `1.3` | 0.9 to 2 |
| `signal` | `boolean` | `true` |  |
| `name` | `string` | `"ALPHA PDQ"` |  |
| `tag` | `string` | `"LB-01"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

On escape and lifesaving appliance plans: a ring (two concentric circles) with four bands, at each lifebuoy station; a light or smoke signal is marked L / S beside it.

Layout plan convention (lifesaving appliance plan); SOLAS LSA Code, ISO 7010 sign

Only on escape / lifesaving plans, never on P&IDs.

Lifesaving appliance schedule (SOLAS LSA Code 2.1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Mounting | `mount` |
| Mounting height | `height` |
| Light / smoke signal | `signal` |
| Station name | `name` |
| Tag number | `tag` |

## Typical suppliers

LALIZAS · Dräger · Viking Life-Saving Equipment. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
