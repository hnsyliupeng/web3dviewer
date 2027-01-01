# Steam trap

Steam trap for condensate drainage. Thermodynamic: a compact stainless disc trap with its disc chamber under a screwed, hex-topped insulating cap. Float: a ball-float and thermostatic trap with a cast chamber below the line, a bolted cover, an air-vent boss on top and a drain plug. Both have an integral Y-type strainer with a blowdown valve, a downstream test valve with T-handle, a cast flow arrow and a tag plate. Ends are screwed (female NPT in hex bosses) or ASME B16.5 flanged; proportions are typical.

- **Standards:** ISO 6704 / EN 26704 (trap types), ISO 6554 / EN 26554 (face-to-face, flanged), ASME B16.5, ASME B1.20.1
- **Model size:** 0.23 × 0.12 × 0.12 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 3/4, Class 300
- **P&ID tag:** ST
- **Page:** https://decktwin.com/components/steam-trap

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "steam-trap",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `kind` | `"thermodynamic" \| "float"` | `"thermodynamic"` |  |
| `nps` | `number (NPS, in)` | `0.75` |  |
| `ends` | `"flanged" \| "screwed"` | `"flanged"` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `300` |  |
| `strainer` | `boolean` | `true` |  |
| `testValve` | `boolean` | `true` |  |
| `tag` | `string` | `"ST-101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet (steam / condensate) | -0.114, 0.000, 0.000 | -1, 0, 0 | 3/4" | 300 |
| `B` | Outlet (condensate) | 0.114, 0.000, 0.000 | 1, 0, 0 | 3/4" | 300 |

## P&ID

A small square (or circle) in the condensate line marked T or ST, often preceded by a strainer and followed by a check valve and a test valve, at the low point of a steam line.

tag ST · ISO 10628-2 / PIP PIC001

Box with T on a steam or condensate line = steam trap. Some legends tag traps TR, which clashes with transformer tags.

Steam trap datasheet (ISO 6704 / ISO 6554) fields and the props they set:

| Field | Prop |
| --- | --- |
| Trap type | `kind` |
| Nominal size | `nps` |
| End connection | `ends` |
| Pressure class | `rating` |
| Integral strainer | `strainer` |
| Test valve | `testValve` |
| Tag number | `tag` |

## Questions

### What is a steam trap?

An automatic valve that lets condensate, and air at start-up, out of a steam system while holding the steam back. The model has two types (`kind`): a thermodynamic disc trap, and a ball-float trap with a thermostatic air vent. Ends are screwed or flanged (`ends`).

### Where does a condensate trap go on a steam line?

At low points and at intervals along a steam main, draining a drip leg (a collecting pocket welded under the line), and ahead of control valves, at risers and at the ends of mains. Condensate left in a steam line can be swept along by the steam and cause water hammer. The trap usually has a strainer ahead of it and isolation valves on both sides.

### Thermodynamic or float trap?

A thermodynamic trap is small and robust, copes with superheat and water hammer, and is common on steam main drip legs and tracing. A float and thermostatic trap discharges condensate as soon as it forms, and its air vent clears air at start-up, so it suits process equipment such as heat exchangers where the load varies. Size and select with the maker's data.

### Why does it have a strainer and a test valve?

Dirt is a common cause of trap failure, so the model has an integral Y-type strainer with a blowdown valve (`strainer`). The test valve downstream (`testValve`) lets an operator check whether the trap is passing condensate, live steam or nothing. For a separate strainer see the [Y-strainer](https://decktwin.com/components/y-strainer).

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
