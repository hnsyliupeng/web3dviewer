# Progressive cavity pump

Horizontal progressive cavity pump in the bearing-housing layout, with a helical gear motor and guarded coupling on a drain-rim baseplate and a finned bearing housing with seal. It has a suction housing with top inlet flange, bolted inspection cover and drain, an elastomer-lined stator clamped by four tie rods with a mid support, and a discharge housing with an axial outlet flange. Stages set the stator length, and nozzle sizes set the housings.

- **Standards:** API 676, IEC 60034 / 60072, ASME B16.5
- **Model size:** 3.58 × 0.83 × 0.99 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3 to 4, Class 150
- **P&ID tag:** P
- **Page:** https://decktwin.com/components/progressive-cavity-pump

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "progressive-cavity-pump",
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
| `suctionNps` | `number (NPS, in)` | `4` |  |
| `dischargeNps` | `number (NPS, in)` | `3` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `150` |  |
| `kw` | `number (kW)` | `11` | 0.75 to 160 |
| `stages` | `number` | `2` | 1 to 6 |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `suction` | Suction | 0.266, 0.953, 0.000 | 0, 1, 0 | 4" | 150 |
| `discharge` | Discharge | 1.780, 0.518, 0.000 | 1, 0, 0 | 3" | 150 |

## P&ID

Rotary pump outline (a long rounded casing or circle) with a helical rotor drawn as a wavy line inside, suction into the top of the suction housing and discharge out of the end; driver on the shaft.

tag P · ISO 10628-2 / PIP PIC001

Many legends use the general rotary PD pump symbol with "PC" or "progressive cavity" beside it. Used for viscous, sandy or shear-sensitive liquids (drains, sludge, crude transfer).

API 676 rotary pump datasheet fields and the props they set:

| Field | Prop |
| --- | --- |
| Suction nozzle size | `suctionNps` |
| Discharge nozzle size | `dischargeNps` |
| Flange rating | `rating` |
| Driver rated power | `kw` |
| Number of stages | `stages` |
| Tag number | `tag` |

## Questions

### What is a progressive cavity pump?

A progressive cavity (PC) pump, also called an eccentric screw pump, is a rotary positive displacement pump. A single-helix metal rotor turns eccentrically inside a double-helix elastomer stator, and the two form sealed cavities that move steadily from suction to discharge. The flow is smooth, nearly free of pulsation and roughly proportional to speed, so it handles viscous, shear-sensitive and solids-laden fluids such as sludge, crude with sand and polymer.

### What materials are used?

The stator is an elastomer chosen for the fluid and temperature, for example NBR, EPDM or FKM, bonded inside a steel tube. The rotor is usually hardened or chrome-plated steel, or stainless steel. A stainless steel PC pump has stainless wetted parts (housings, rotor and connecting rod) for corrosive, chemical or hygienic duties, but the stator is still an elastomer.

### What is a 3-stage progressive cavity pump, and how is one sized?

A stage is one full pitch of the stator, and each stage adds pressure. Makers commonly quote up to about 6 bar per stage, so a 3-stage pump is good for roughly 18 bar, less for abrasive fluids. Higher discharge pressure needs more stages and so a longer rotor and stator. Higher flow needs a larger rotor and stator or a higher speed, and abrasive or very viscous fluids are run slower to limit stator wear. In the model `stages` sets the stator length (1 to 6), `suctionNps` and `dischargeNps` set the housings, and `kw` sizes the gear motor.

### Is there a CAD or DWG drawing?

No. This is a parametric three.js / React Three Fiber model with generic geometry sized from public data. It is not vendor CAD, and there is no DWG or STEP download. You can view and adjust it in 3D on this page and add it to a plant.json. The source is in the higher plans. The page also shows its P&ID symbol. For certified drawings, ask the pump maker.

## Typical suppliers

NETZSCH. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
