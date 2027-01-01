# Ultrasonic flowmeter

Multipath transit-time ultrasonic flowmeter with a forged 3D spoolpiece, weld-neck flanges and 2, 4 or 6 chordal paths at Gauss-Jacobi heights. Each path has a pair of transducer bosses crossing at 45 degrees, enclosed by a stainless transducer shroud or exposed with individual conduits. The meter also has a Pm pressure tap with needle valve, an electronics base enclosure and Ex d head on a pedestal, and lifting lugs.

- **Standards:** ISO 17089-1, AGA Report 9, API MPMS 5.8, ASME B16.5
- **Model size:** 0.94 × 0.43 × 0.73 m (length × width × height) at the starting settings
- **Connections:** 2 ports, NPS 8, Class 600
- **P&ID tag:** FE, FT, FIT, FQ
- **Page:** https://decktwin.com/components/ultrasonic-flowmeter

## Use it in a plant.json

Add this to a line's `inline` list, run `npx decktwin validate plant.json` and open the file at https://decktwin.com/playground. No source is needed.

```json
{
  "component": "ultrasonic-flowmeter",
  "at": 0.5
}
```

## Props

| Prop | Type | Default | Range |
| --- | --- | --- | --- |
| `nps` | `number (NPS, in)` | `8` |  |
| `rating` | `150 \| 300 \| 600 \| 900 \| 1500 \| 2500` | `600` |  |
| `paths` | `2 \| 4 \| 6` | `4` |  |
| `shroud` | `boolean` | `true` |  |
| `housing` | `"actuatorBlue" \| "stainless" \| "aluminium" \| "equipmentPaintDark"` | `"equipmentPaintDark"` |  |
| `tag` | `string` | `"FT-2501"` |  |
| `...group` | position, rotation, scale… |  |  |

## Ports

Flange faces in the component's local frame, metres. Origin: pipe centreline, flow along X.

| Id | Label | Position | Direction | Size | Class |
| --- | --- | --- | --- | --- | --- |
| `A` | Inlet | -0.468, 0.000, 0.000 | -1, 0, 0 | 8" | 600 |
| `B` | Outlet | 0.468, 0.000, 0.000 | 1, 0, 0 | 8" | 600 |

## P&ID

Inline spool box with transducer marks on opposite sides and a diagonal acoustic path between them, joined to an FT bubble. Many legends only write "USM" or "UFM" beside a generic FE box.

tag FE · ISA FE · ISA FT · ISA FIT · ISA FQ · ISA 5.1 (flow element + transmitter); ultrasonic element varies by legend

Fiscal gas metering runs (AGA 9) are usually multipath ultrasonic; a clamp-on meter is drawn on the outside of the pipe with no break in the line. Check the technology in the instrument index.

Ultrasonic flowmeter specification form (ISA-TR20.00.01; AGA 9 / ISO 17089-1) fields and the props they set:

| Field | Prop |
| --- | --- |
| Line size | `nps` |
| Flange rating | `rating` |
| Number of acoustic paths | `paths` |
| Transducer shroud | `shroud` |
| Housing material / finish | `housing` |
| Tag number | `tag` |

## Typical suppliers

Emerson (Rosemount / Daniel). The geometry is generic and sized from public standards. It is not vendor CAD.

## Source

The source is not shown here. It is only in the higher plans: https://decktwin.com/contact
