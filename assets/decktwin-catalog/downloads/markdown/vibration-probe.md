# Vibration probes (API 670)

Machinery protection sensors on a bearing, selected with `kind`. Proximity gives an X-Y pair of eddy-current probes at 45° either side of vertical, each in an externally mounted API 670 probe housing (stainless boss and hex, PPS body, cap and 3/4" conduit fitting) reading shaft vibration. Accelerometer gives stud-mounted top-exit case sensors, vertical and horizontal, with 2-pin MIL-C-5015 connectors and booted armoured cable. Flexible conduit or cable loops run to a stainless proximitor junction box with brass glands on a 2" pipe stand, and an outgoing multicore drops to the deck. The origin is at the shaft centreline in the bearing plane, with the shaft along X, and an optional pedestal bearing and shaft stub show the mounting. These are the VE / VT elements behind VI, VA and VSHH trip loops and condition-monitoring (CMS) systems. Sizes are typical.

- **Standards:** API 670, ISO 20816-1, IEC 60079-11
- **Model size:** 0.70 × 1.51 × 0.77 m (length × width × height) at the starting settings
- **P&ID tag:** VE, VT, VXE, VYE, VI, VSHH
- **Page:** https://decktwin.com/components/vibration-probe

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "vibration-probe",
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
| `kind` | `"proximity" \| "accelerometer"` | `"proximity"` |  |
| `pair` | `boolean` | `true` |  |
| `housingRadius` | `number (m)` | `0.16` | 0.08 to 0.4 |
| `shaftHeight` | `number (m)` | `0.45` | 0.25 to 1.5 |
| `jbOffset` | `number (m)` | `0.5` | 0.3 to 1.2 |
| `pedestal` | `boolean` | `true` |  |
| `tag` | `string` | `"VE-1001"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

A VE or VT bubble joined to a small square or dot on a motor, pump, compressor or bearing outline, often in A / B or X / Y pairs, feeding VI / VA / VSHH functions in the DCS, SIS or CMS.

tag VE · tag VT · ISA VE · ISA VT · ISA VXE · ISA VYE · ISA VI · ISA VSHH · ISA 5.1 (field-mounted instrument bubble) / API 670

V as the first letter is vibration (ISA 5.1). Use one vibration-probe per monitored bearing; set pair for X-Y proximity probes and kind accelerometer for casing sensors. ZE on a machine is an axial position probe and maps to this component too. Voting such as 1oo2 between A and B means two sensors exist.

Machinery protection system datasheet (API 670) fields and the props they set:

| Field | Prop |
| --- | --- |
| Transducer type | `kind` |
| X-Y pair | `pair` |
| Shaft centreline height | `shaftHeight` |
| Tag number | `tag` |

## Typical suppliers

Baker Hughes (Bently Nevada) · Amphenol (Wilcoxon). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
