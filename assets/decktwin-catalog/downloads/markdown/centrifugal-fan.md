# Centrifugal fan (belt driven)

Single-width single-inlet centrifugal fan for HVAC and process extract, with a spiral scroll, a backward-curved wheel behind a bellmouth, flanged side sheets, inspection door, drain, rotation arrow and nameplate. The shaft runs in two regreasable pillow-block bearings on a pedestal, with a V-belt drive under a mesh guard and an IEC motor on slide rails. The steel base frame stands on open spring isolators, and flexible duct connectors with companion flanges are optional. The outlet is up-blast or top-horizontal, and wheel diameter and kW scale the set. Ports are duct flanges (kind utility, NPS = equivalent round duct).

- **Standards:** AMCA 99 (arrangement 9), ISO 13349, IEC 60034 / 60072
- **Model size:** 1.65 × 2.14 × 2.05 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 16 to 23
- **P&ID tag:** EF, SF, FN
- **Page:** https://decktwin.com/components/centrifugal-fan

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "centrifugal-fan",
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
| `wheelDiameter` | `number (m)` | `0.8` | 0.3 to 2 |
| `kw` | `number (kW)` | `15` | 0.75 to 250 |
| `outlet` | `"up" \| "horizontal"` | `"up"` |  |
| `flexible` | `boolean` | `true` |  |
| `color` | `string` | `"#8f9a9e"` |  |
| `running` | `boolean` | `true` |  |
| `tag` | `string` | `null` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `inlet` | Inlet | 0.863, 1.092, -0.216 | 1, 0, 0 | 23" |  |
| `outlet` | Outlet | 0.185, 2.042, -0.784 | 0, 1, 0 | 16" |  |

## P&ID

Circle (scroll) with a wide rectangular outlet duct leaving tangentially and curved blades or a hub drawn inside; inlet through the centre. Axial fans are drawn as a propeller (bow-tie) inside a circle or duct.

tag EF · tag SF · tag FN · ISO 10628-2 / PIP PIC001

Looks like a pump but the outlet is a wide duct and it sits on HVAC ducting (often drawn double-line) rather than a pipe. Air cooler fans are part of air-cooled-exchanger.

Fan datasheet (AMCA 99 / ISO 13349) fields and the props they set:

| Field | Prop |
| --- | --- |
| Impeller diameter | `wheelDiameter` |
| Motor rated power | `kw` |
| Discharge orientation | `outlet` |
| Tag number | `tag` |

## Questions

### What is a centrifugal fan?

A centrifugal fan (often called a centrifugal blower) draws air into the eye of a rotating wheel and throws it outward into a spiral scroll, which turns the speed into pressure and leaves through an outlet at right angles to the inlet. It moves air or gas against more resistance than an axial fan of the same size, so it suits ducted HVAC, extract and process air systems.

### Fan or blower?

The words overlap. Blower usually means a machine that develops a higher pressure than a ventilation fan, and many makers sell the same centrifugal design under either name. There is no single agreed boundary, so check the pressure and flow on the datasheet rather than the name.

### How is it mounted on a deck?

The fan, bearings and motor sit on a common steel base frame on spring isolators, so vibration does not travel into the deck steel. Turn on `flexible` for flexible duct connectors, which stop the ductwork carrying vibration and take up small misalignment. In a plant, set it on a [deck module](https://decktwin.com/components/deck-module) or inside a [room](https://decktwin.com/components/room).

### Which settings matter most?

`wheelDiameter` and `kw` scale the scroll, bearings, belt drive and motor. `outlet` turns the discharge up (up-blast) or horizontal from the top. The wheel turns when `running`.

## Typical suppliers

Novenco · Hartzell. The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
