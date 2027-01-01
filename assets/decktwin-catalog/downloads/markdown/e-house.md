# E-house / local equipment room

Prefabricated A60 steel equipment module on an HEB skid with a cable cellar. Cladding is profiled or flat. The module has a double equipment door and personnel doors with frames, canopies, lights and signage, and a front walkway with ISO 14122 stairs. Roof HVAC packages have condenser fans, and wall louvres have fire dampers and intake gas detectors. An overpressure relief damper and manual call points by the doors are included. The cable cellar has multi-cable transits with a ladder tray, and the module has a caged roof ladder, earthing bosses and lifting pad-eyes. Length, width, height and `cellar` drive the geometry. The optional `interior` holds a switchgear line-up (with a rear access aisle when the room is deep enough) and MCC under a lit ceiling with smoke detectors, visible with `doorOpen`.

- **Standards:** IEC 62271-202, IEC 61439, ISO 14122-3/4, SOLAS / IMO FTP Code (A60), NORSOK C-002
- **Model size:** 13.44 × 8.66 × 5.63 m (length × width × height) at the starting settings
- **P&ID tag:** B, LER
- **Page:** https://decktwin.com/components/e-house

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "e-house",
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
| `length` | `number (m)` | `12` | 5 to 24 |
| `width` | `number (m)` | `6` | 3.5 to 10 |
| `height` | `number (m)` | `4.4` | 3.8 to 7 |
| `cellar` | `number (m)` | `0.9` | 0.6 to 2.5 |
| `cladding` | `"corrugated" \| "flat"` | `"corrugated"` |  |
| `doorOpen` | `boolean` | `false` |  |
| `interior` | `boolean` | `true` |  |
| `kv` | `3.3 \| 6.6 \| 11 \| 13.8 \| 33` | `11` |  |
| `running` | `boolean` | `true` |  |
| `label` | `string` | `"LOCAL EQUIPMENT ROOM"` |  |
| `tag` | `string` | `"B-9100"` |  |
| `...group` | position, rotation, scale… |  |  |

## P&ID

Rectangle with door swings (quarter arcs at the openings) on the layout, labelled with the building tag (LER, E-house, MCC room). On a P&ID it appears only as a dashed boundary or an off-sheet reference.

tag B · tag LER · Layout plan convention (plot plan / equipment layout)

All buildings look alike on a plot plan: read the label. A rectangle with an AT bubble inside is an analyser-shelter; a small square with JB is a junction-box.

Modular building / E-house datasheet (IEC 62271-202; A60 fire rating) fields and the props they set:

| Field | Prop |
| --- | --- |
| Length | `length` |
| Width | `width` |
| Height | `height` |
| Cable cellar depth | `cellar` |
| Cladding | `cladding` |
| Main voltage | `kv` |
| Tag number | `tag` |

## Typical suppliers

ABB · Siemens · Schneider Electric · CTM. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
