# Flexible hose assembly

Flexible hose assembly between two flanged or union ends. Braided: annularly corrugated stainless hose under a stainless braid. Armoured: rubber hose with an interlocked galvanised armour. Both have crimped ferrules, weld collars and weld-neck RF flanges carrying half joint studs. The hose droops by `sag` but never tighter than `bendRadius` (default 5 x OD braided, 7 x OD armoured, typical). Rotary: a steel chiksan-style loop of long-radius elbows and ball-race swivel joints (race bands, ball plugs, grease fittings) with Fig 1502 hammer unions on the ends.

- **Standards:** ISO 10380, EN 14585-1, API 16C (rotary, typical), ASME B16.5
- **Model size:** 1.20 × 0.17 × 0.27 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 300
- **P&ID tag:** HOSE
- **Page:** https://decktwin.com/components/flexible-hose

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "flexible-hose",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kind` | `"braided" \| "armoured" \| "rotary"` | `"braided"` |  |
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `length` | `number (m)` | `1.2` | 0.3 to 6 |
| `sag` | `number (m)` | `0.15` | 0 to 1.5 |
| `bendRadius` | `number (m)` | `0` | 0 to 3 |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Flange A | -0.600, 0.000, 0.000 | -1, 0, 0 | 2" | 300 |
| `B` | Flange B | 0.600, 0.000, 0.000 | 1, 0, 0 | 2" | 300 |

## P&ID

A wavy (sinusoidal) line between two end connections, sometimes with "FH" or the hose type noted; drilling rotary hoses and loading hoses are drawn the same way.

tag HOSE · ISO 10628-2 / PIP PIC001 (flexible hose / connection)

Wavy line = flexible hose; a zig-zag outline = bellows expansion-joint. Some legends tag hoses FH, which clashes with fire hydrants.

Hose assembly datasheet (ISO 10380 / EN 14585-1; API 16C rotary) fields and the props they set:

| Field | Prop |
| --- | --- |
| Hose type | `kind` |
| Nominal size | `nps` |
| End rating | `rating` |
| Assembly length | `length` |
| Minimum bend radius | `bendRadius` |

## Questions

### What is a flexible hose assembly?

A length of hose with its end fittings already attached, tested and tagged as one unit, ready to bolt or screw into the line. The model has three types (`kind`): braided stainless corrugated metal hose (ISO 10380), rubber hose under interlocked armour, and a rotary steel loop with swivel joints. Set `nps`, `rating`, `length` and `sag`.

### Where are flexible hose assemblies used?

Where a connection has to take up vibration, small misalignment or movement, for example at rotating equipment, loading and transfer points, and temporary hook-ups. A hose should not be used to correct large misalignment, and it should be installed without twist, because torsion damages the corrugations and braid. For thermal growth in a fixed pipe run an [expansion joint](https://decktwin.com/components/expansion-joint) is usually the better choice.

### What bend radius does a hose need?

Every hose has a minimum bend radius from its maker, and bending it tighter shortens its life. The model droops the hose by `sag` but never bends it tighter than `bendRadius`. The defaults, 5 x OD braided and 7 x OD armoured, are typical figures, not a rating: use the maker's data for a real installation.

### What is the rotary type?

A steel loop of long-radius elbows and ball-race swivel joints, often called a chiksan after a trade name. It moves at its swivels instead of flexing, and ends in Fig 1502 [hammer unions](https://decktwin.com/components/hammer-union). It is used on well test, frac and other temporary high-pressure lines.

## Typical suppliers

Witzenmann. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
