# Orifice flowmeter

Orifice meter run with an ASME B16.36 weld-neck orifice flange pair (class 300 minimum, 1.5 in minimum thickness), a paddle plate with a bored orifice set by `beta` and a stamped tab, spiral-wound gaskets, studs and jack screws. Flange taps 1 in from each face (the opposite pair plugged) feed root valves and close-coupled tubing to a 5-valve manifold and DP transmitter. Upstream and downstream straight lengths are set in pipe diameters.

- **Standards:** ISO 5167-2, ASME B16.36, ASME B16.5, AGA 3 / API MPMS 14.3
- **Model size:** 1.35 × 0.42 × 0.90 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 6, Class 600
- **P&ID tag:** FE, FT, FIT, FO
- **Page:** https://decktwin.com/components/orifice-flowmeter

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "orifice-flowmeter",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `6` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `beta` | `number` | `0.6` | 0.2 to 0.75 |
| `upstream` | `number (D)` | `5` | 2 to 20 |
| `downstream` | `number (D)` | `3` | 2 to 10 |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"actuatorBlue"` |  |
| `tag` | `string` | `"FT-1001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet (upstream) | -0.842, 0.000, 0.000 | -1, 0, 0 | 6" | 600 |
| `B` | Outlet (downstream) | 0.505, 0.000, 0.000 | 1, 0, 0 | 6" | 600 |

## P&ID

Two short parallel bars across the line (the orifice flanges with the plate between them), tagged FE, with two taps to an FT or FIT bubble. Some legends draw a single bar, or a box around the line with a diagonal.

tag FE · ISA FE · ISA FT · ISA FIT · ISA FO · ISA 5.1 (orifice plate in flanges, FE + FT)

With no transmitter and tag RO or FO it is a restriction orifice, not a meter. Venturi and flow nozzle are drawn as a converging / diverging outline instead. A flanged meter run with 10D / 5D straight lengths and a flow conditioner is still this element. ISA codes here: FO = restriction orifice.

Orifice plate / flow element specification form (ISA-TR20.00.01; ISO 5167-2 calculation) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Beta ratio (d/D) | `beta` |
| Upstream straight length | `upstream` |
| Downstream straight length | `downstream` |
| Tag number | `tag` |

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
