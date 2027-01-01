# Restriction orifice

Restriction orifice for fixed flow limiting or pressure breakdown. Single stage: a stainless paddle plate between two weld-neck flanges with gaskets and through studs. The handle carries the tag and bore, and there is a telltale hole. Multi-stage: a flanged Sch 80 spool with two to six internal welded plates, each bore larger than the last for the expanding gas, with weld bands and a tag plate. `beta` sets the first bore. Single-plate ports are the plate faces; multi-stage ports are the spool flange faces.

- **Standards:** ISO 5167-2 (plate geometry), ASME MFC-14M, ASME B16.36 / B16.5
- **Model size:** 0.37 × 0.17 × 0.24 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 2, Class 600
- **P&ID tag:** RO, FO
- **Page:** https://decktwin.com/components/restriction-orifice

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "restriction-orifice",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `2` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `stages` | `number` | `1` | 1 to 6 |
| `beta` | `number` | `0.3` | 0.05 to 0.75 |
| `flanges` | `boolean` | `true` |  |
| `tag` | `string` | `"RO-2001"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Upstream | -0.003, 0.000, 0.000 | -1, 0, 0 | 2" | 600 |
| `B` | Downstream | 0.003, 0.000, 0.000 | 1, 0, 0 | 2" | 600 |

## P&ID

A plate across the line (one bar, or a bar with the bore gap at the centre) between two flange bars, tagged RO or FO with the bore size, and no transmitter or taps; multi-stage ROs show several plates in a row.

tag RO · ISA FO · ISA RO · ISO 10628-2 / PIP PIC001 / ISA 5.1 (RO / FO)

With two taps to an FT bubble it is an orifice-flowmeter; without taps it is a restriction orifice. Common downstream of a BDV, in minimum-flow bypasses and on purge lines.

Restriction orifice datasheet (ASME MFC-14M / ISO 5167-2 plate geometry) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Number of stages | `stages` |
| Bore ratio (d/D) | `beta` |
| Supplied with flanges | `flanges` |
| Tag number | `tag` |

## Questions

### What is a restriction orifice?

A plate with a fixed bore that limits flow or takes a set pressure drop in a line. Unlike a metering [orifice flowmeter](https://decktwin.com/components/orifice-flowmeter), it has no pressure taps or transmitter: the bore is sized for the duty and left alone. Typical uses are minimum-flow bypasses, purge and bleed lines, and limiting flow to a flare or drain.

### What is a multi-stage restriction orifice?

A spool with several orifice plates in series, so the total pressure drop is shared between them. Each plate takes a smaller drop, which keeps velocity and noise down in gas service and reduces cavitation and flashing damage in liquid service. It is used where a single plate would choke or take too large a drop. In gas service each later bore is larger, because the gas expands as the pressure falls.

### Does the model support multiple stages?

Yes. `stages` = 1 draws a paddle plate between two flanges (`flanges` adds or removes them). `stages` = 2 to 6 draws a flanged Sch 80 spool with that many welded plates. `beta` sets the first bore as a fraction of the pipe bore, and the model enlarges each later bore by a fixed step. That step is for appearance only: real stage bores come from a sizing calculation.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
