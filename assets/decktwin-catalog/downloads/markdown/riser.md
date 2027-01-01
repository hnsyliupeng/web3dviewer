# Riser top section

Export or import riser where it reaches the topsides. Below the deck (y < 0, down to `length`) the coated riser runs through split jacket clamps on brackets and splash-zone sheathing placed from `airGap`. At the deck a forged hang-off collar sits on beams; above it come a monolithic insulating joint, the riser ESDV (full-bore ball valve with a fail-close spring-return actuator) and a riser pressure gauge and transmitter, and a 5D piggable bend to a horizontal B16.5 topside flange.

- **Standards:** API RP 2RD, API 6D, ASME B31.4 / B31.8, ASME B16.5, ISO 13623
- **Model size:** 4.42 × 1.51 × 9.65 m (length × width × height) at the starting settings
- **Connections:** 1 port, NPS 12, Class 600
- **P&ID tag:** ESDV, PT, TT
- **Page:** https://decktwin.com/components/riser

## Use it in a plant.json

Add this to the `items` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "tag": "TAG-1",
  "component": "riser",
  "position": [
    0,
    0,
    0
  ],
  "props": {
    "length": 5
  }
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `12` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `length` | `number (m)` | `20` | 2 to 80 |
| `airGap` | `number (m)` | `18` | 8 to 40 |
| `esdv` | `boolean` | `true` |  |
| `insulatingJoint` | `boolean` | `true` |  |
| `run` | `number (m)` | `1.2` | 0.5 to 4 |
| `tag` | `string` | `"ESDV-R101"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: centre of the footprint at deck level (y = 0).

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `topside` | Topside flange | 2.981, 4.373, 0.000 | 1, 0, 0 | 12" | 600 |

## P&ID

The topsides line turning down through the deck to sea level and below, with the riser ESDV (actuated valve with an S box) above the deck, an insulating joint (two close bars with a gap) and an off-page note "to / from subsea pipeline"; the sea level is often drawn as a wave line.

ISA ESDV · ISA PT · ISA TT · ISO 10628-2 / PIP PIC001 / pipeline P&ID convention

An open-ended pipe hanging into the sea (pump or sump) is a caisson. Pipeline pig traps sit just upstream on the topsides.

Riser design basis / line list (API RP 2RD, ISO 13623) fields and the props they set:

| Field | Prop |
| --- | --- |
| Riser size | `nps` |
| Flange rating | `rating` |
| Length below deck | `length` |
| Air gap | `airGap` |
| Topsides ESDV | `esdv` |
| Insulating joint | `insulatingJoint` |
| Tag number | `tag` |

## Questions

### Which code covers the riser piping?

Where a project uses the ASME pipeline codes, the riser follows [ASME B31.4 / B31.8](https://decktwin.com/standards/asme-b31-4-b31-8): B31.4 for liquids and B31.8 for gas. The ESD valve on it is the kind of shutdown valve [API RP 14C](https://decktwin.com/standards/api-14c) calls for on an offshore facility.

## Typical suppliers

Subsea Energy Solutions (hang-off clamps). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
